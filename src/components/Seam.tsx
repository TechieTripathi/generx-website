import React, { useEffect, useRef } from 'react';

interface SeamProps {
  /** What a person sees. Sets the size of the whole picture. */
  person: React.ReactNode;
  /** What the machine makes of the same picture. Must fill its box. */
  machine: React.ReactNode;
  /** Names the slider for screen readers. */
  label: string;
  /** Where the seam rests, in percent from the left. */
  start?: number;
  /** Sweeps once from the right edge to `start` when the page opens. */
  sweep?: boolean;
  /** Vertical position of the handle, as a CSS length. */
  handleTop?: string;
  className?: string;
  /** Labels at the top of each side. */
  captions?: boolean;
}

/** One picture seen two ways, with a seam the visitor can drag (or move with the arrow keys). */
export const Seam: React.FC<SeamProps> = ({
  person,
  machine,
  label,
  start = 50,
  sweep = false,
  handleTop = '50%',
  className = '',
  captions = false,
}) => {
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const frame = useRef(0);

  const move = (value: number) => {
    box.current?.style.setProperty('--seam', `${value}%`);
    if (input.current) {
      input.current.value = String(value);
      input.current.setAttribute('aria-valuetext', `${Math.round(value)}% person’s view, ${Math.round(100 - value)}% machine’s view`);
    }
  };

  useEffect(() => {
    if (!sweep || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      move(start);
      return;
    }
    const duration = 1700;
    let began = 0;
    move(100);
    const step = (now: number) => {
      began ||= now + 350;
      const t = Math.min(1, Math.max(0, (now - began) / duration));
      const eased = 1 - (1 - t) ** 4;
      move(100 + (start - 100) * eased);
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, [start, sweep]);

  const onInput = (e: React.FormEvent<HTMLInputElement>) => {
    cancelAnimationFrame(frame.current); // the visitor takes over from the opening sweep
    move(Number(e.currentTarget.value));
  };

  return (
    <div ref={box} className={`seam ${className}`} style={{ '--seam': `${start}%` } as React.CSSProperties}>
      {person}
      <div className="seam-machine">{machine}</div>
      {captions && (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-5 text-[0.9375rem] font-medium sm:top-7">
          <span className="absolute right-[calc(100%-var(--seam)+1rem)] whitespace-nowrap text-person-light">Person’s view</span>
          <span className="absolute left-[calc(var(--seam)+1rem)] whitespace-nowrap font-machine text-machine-light">Machine’s view</span>
        </div>
      )}
      <input
        ref={input}
        type="range"
        min={0}
        max={100}
        step={0.5}
        defaultValue={start}
        onInput={onInput}
        aria-label={label}
        className="seam-input"
      />
      <div className="seam-line" aria-hidden>
        <span className="seam-handle" style={{ top: handleTop }}>
          <svg viewBox="0 0 24 24" className="size-[1.375rem]" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round">
            <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
          </svg>
        </span>
      </div>
    </div>
  );
};
