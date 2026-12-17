import React, { useEffect, useRef, useState } from 'react';

/*
 * Draws a photo as a 3D scan. Each dot is placed by an estimated depth map:
 * near dots are pale and move more as the pointer moves, far dots are dim.
 * It only redraws when something changes, so it costs nothing at rest.
 */
const VERTEX = `
attribute vec2 uv;
uniform sampler2D depthMap, photo;
uniform vec2 canvas, image, tilt;
uniform float dpr;
varying vec4 colour;
void main() {
  float d = texture2D(depthMap, uv).r;
  vec3 rgb = texture2D(photo, uv).rgb;
  float light = pow(dot(rgb, vec3(.3, .59, .11)), .55);
  float near = smoothstep(.3, .95, d);
  float solid = step(.34, d);
  vec2 p = (uv - .5) * image + canvas * .5 + tilt * (d - .45) * 46.;
  vec2 clip = p / canvas * 2. - 1.;
  gl_Position = vec4(clip.x, -clip.y, 0., 1.);
  gl_PointSize = dpr * mix(1., mix(1.35, 2.9, light), solid);
  vec3 ink = mix(vec3(.13, .50, .84), vec3(.86, .95, 1.), clamp(light * 1.1 + near * .12, 0., 1.));
  colour = vec4(ink, mix(.22, mix(.72, 1., light), solid));
}`;
const FRAGMENT = `
precision mediump float;
varying vec4 colour;
void main() {
  if (length(gl_PointCoord - .5) > .5) discard;
  gl_FragColor = vec4(colour.rgb * colour.a, colour.a);
}`;

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

function createScene(canvas: HTMLCanvasElement, photo: HTMLImageElement, depth: HTMLImageElement) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false });
  if (!gl || gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS) < 2) return null;

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  [depth, photo].forEach((image, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    for (const [key, value] of [
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    ]) gl.texParameteri(gl.TEXTURE_2D, key, value);
  });
  gl.uniform1i(uniform('depthMap'), 0);
  gl.uniform1i(uniform('photo'), 1);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  const uv = gl.getAttribLocation(program, 'uv');
  gl.enableVertexAttribArray(uv);
  gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
  let count = 0;

  return {
    resize(width: number, height: number) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      // Dots scale with the page, so a large screen gets bigger dots rather than many more of them
      const unit = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      // The same arithmetic as object-fit: cover, so the dots line up with the photo
      const scale = Math.max(width / photo.naturalWidth, height / photo.naturalHeight);
      const [w, h] = [photo.naturalWidth * scale, photo.naturalHeight * scale];
      const points: number[] = [];
      // Rows further apart than columns, like the lines of a scanner,
      // and a little past the edges, so tilting never uncovers a gap
      const spare = 30 * unit;
      for (let y = (h - height) / 2 - spare; y < (h + height) / 2 + spare; y += 4.25 * unit)
        for (let x = (w - width) / 2 - spare; x < (w + width) / 2 + spare; x += 2.75 * unit) points.push(x / w, y / h);
      count = points.length / 2;
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
      gl.uniform2f(uniform('canvas'), width, height);
      gl.uniform2f(uniform('image'), w, h);
      gl.uniform1f(uniform('dpr'), dpr * unit);
    },
    draw(x: number, y: number) {
      gl.uniform2f(uniform('tilt'), x, y);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
    },
    dispose: () => gl.getExtension('WEBGL_lose_context')?.loseContext(),
  };
}

export const PointCloud: React.FC<{ photo: string; depth: string }> = ({ photo, depth }) => {
  const holder = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const box = holder.current!;
    // A fresh canvas each time: a WebGL context can't be reused once it has been released
    const canvas = document.createElement('canvas');
    canvas.className = 'absolute inset-0 h-full w-full';
    box.append(canvas);
    let stop = () => {};
    let cancelled = false;

    Promise.all([load(photo), load(depth)])
      .then(([photoImage, depthImage]) => {
        if (cancelled) return;
        const scene = createScene(canvas, photoImage, depthImage);
        if (!scene) return setFailed(true);

        let frame = 0;
        // Safari doesn't show the first frame after a canvas is created or resized, so draw a few
        let extra = 0;
        const at = { x: 0, y: 0 };
        const to = { x: 0, y: 0 };
        const tick = () => {
          at.x += (to.x - at.x) * 0.1;
          at.y += (to.y - at.y) * 0.1;
          scene.draw(at.x, at.y);
          const settled = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) < 0.002;
          frame = settled && extra-- <= 0 ? 0 : requestAnimationFrame(tick);
        };
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return;
          to.x = (e.clientX / window.innerWidth) * 2 - 1;
          to.y = (e.clientY / window.innerHeight) * 2 - 1;
          frame ||= requestAnimationFrame(tick);
        };
        const observer = new ResizeObserver(() => {
          if (!box.clientWidth || !box.clientHeight) return;
          scene.resize(box.clientWidth, box.clientHeight);
          extra = 4;
          frame ||= requestAnimationFrame(tick);
        });
        observer.observe(box);
        // Phones can drop the drawing while the page is in the background: start over with a new canvas
        const onLost = () => setAttempt((n) => n + 1);
        canvas.addEventListener('webglcontextlost', onLost);
        const area = box.closest('section') ?? box;
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!still) area.addEventListener('pointermove', onMove as EventListener);
        stop = () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
          canvas.removeEventListener('webglcontextlost', onLost);
          area.removeEventListener('pointermove', onMove as EventListener);
          scene.dispose();
        };
      })
      .catch(() => !cancelled && setFailed(true));

    return () => {
      cancelled = true;
      stop();
      canvas.remove();
    };
  }, [photo, depth, attempt]);

  return (
    <div ref={holder} className="absolute inset-0 bg-[#030507]">
      {/* Without WebGL, show the depth map itself */}
      {failed && <img src={depth} alt="" className="h-full w-full object-cover" />}
    </div>
  );
};
