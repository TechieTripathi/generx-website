import React, { useState } from 'react';

/**
 * Computed from the stored similarity scores of 4,976 matches (run of 11 June 2026).
 * "Right" = the name most often given to a track; "wrong" = any other name on that track.
 * Columns: threshold, % right matches kept, % wrong matches kept, people still named (of 24).
 */
const data: [number, number, number, number][] = [
  [0.65, 100, 100, 24], [0.66, 96.1, 78.1, 24], [0.67, 92.2, 56.1, 24], [0.68, 88.4, 38.7, 24],
  [0.69, 84, 30.3, 24], [0.7, 80.1, 26.5, 24], [0.71, 76.6, 20.6, 24], [0.72, 72.5, 17.4, 24],
  [0.73, 68.8, 12.9, 24], [0.74, 64.6, 11, 24], [0.75, 60.3, 7.7, 24], [0.76, 55.4, 4.5, 24],
  [0.77, 51.5, 3.9, 24], [0.78, 46.8, 3.2, 23], [0.79, 42.1, 2.6, 23], [0.8, 38.3, 1.3, 23],
];

const W = 640;
const H = 300;
const L = 44;
const R = 112;
const T = 14;
const B = 46;
const x = (i: number) => L + (i / (data.length - 1)) * (W - L - R);
const y = (v: number) => T + (1 - v / 100) * (H - T - B);
const line = (col: 1 | 2) => data.map((d, i) => `${i ? 'L' : 'M'}${x(i)} ${y(d[col])}`).join('');

const RIGHT = '#125C98';
const WRONG = '#C23B2E';

export const ThresholdChart: React.FC = () => {
  const [i, setI] = useState(7);
  const [threshold, right, wrong, named] = data[i];
  const last = data.length - 1;

  const pick = (e: React.PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * W;
    setI(Math.max(0, Math.min(last, Math.round(((px - L) / (W - L - R)) * last))));
  };

  return (
    <div>
      <div className="rounded bg-white p-4 sm:p-6">
        <label htmlFor="threshold" className="font-medium">
          Match threshold: <span className="font-medium">{threshold.toFixed(2)}</span>
        </label>
        <input
          id="threshold"
          type="range"
          min={0}
          max={last}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          aria-valuetext={`${threshold.toFixed(2)}: ${right}% of right matches and ${wrong}% of wrong matches kept, ${named} of 24 people named`}
          className="mt-2 block h-8 w-full max-w-md cursor-pointer accent-machine"
        />
        <dl className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-3">
          {[
            ['Right matches kept', `${right}%`, RIGHT],
            ['Wrong matches kept', `${wrong}%`, WRONG],
            ['People still named', `${named} of 24`, undefined],
          ].map(([label, value, colour]) => (
            <div key={label}>
              <dt className="flex items-center gap-2 text-[0.9375rem] text-slate">
                {colour && <span className="h-0.5 w-4" style={{ background: colour }} aria-hidden />}
                {label}
              </dt>
              <dd className="text-2xl font-semibold">{value}</dd>
            </div>
          ))}
        </dl>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="mt-5 hidden w-full touch-pan-y sm:block"
          onPointerMove={pick}
          onPointerDown={pick}
          role="img"
          aria-label="Line chart. As the threshold rises from 0.65 to 0.80, wrong matches fall faster than right ones."
        >
          {[0, 25, 50, 75, 100].map((v) => (
            <g key={v}>
              <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke={v ? '#D2DDE4' : '#7C8E9B'} />
              <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize={13} fill="#465766">
                {v}%
              </text>
            </g>
          ))}
          {data.map((d, k) =>
            k % 5 === 0 ? (
              <text key={d[0]} x={x(k)} y={H - B + 20} textAnchor="middle" fontSize={13} fill="#465766">
                {d[0].toFixed(2)}
              </text>
            ) : null,
          )}
          <text x={(L + W - R) / 2} y={H - 4} textAnchor="middle" fontSize={13} fill="#465766">
            Match threshold
          </text>
          <line x1={x(i)} x2={x(i)} y1={T} y2={H - B} stroke="#465766" />
          {([1, 2] as const).map((col) => (
            <g key={col}>
              <path d={line(col)} fill="none" stroke={col === 1 ? RIGHT : WRONG} strokeWidth={2} strokeLinejoin="round" />
              <circle cx={x(i)} cy={y(data[i][col])} r={5} fill={col === 1 ? RIGHT : WRONG} stroke="#FFFFFF" strokeWidth={2} />
              <text x={W - R + 10} y={y(data[last][col]) + 4} fontSize={13} fontWeight={500} fill="#0E1A24">
                {col === 1 ? 'Right matches' : 'Wrong matches'}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <details className="mt-3">
        <summary className="cursor-pointer py-2 font-medium text-machine">Show the data as a table</summary>
        <div className="overflow-x-auto">
          <table className="data-table mt-2">
            <thead>
              <tr>
                <th scope="col">Threshold</th>
                <th scope="col">Right kept</th>
                <th scope="col">Wrong kept</th>
                <th scope="col">People named</th>
              </tr>
            </thead>
            <tbody>
              {data.map((d) => (
                <tr key={d[0]}>
                  <th scope="row">{d[0].toFixed(2)}</th>
                  <td>{d[1]}%</td>
                  <td>{d[2]}%</td>
                  <td>{d[3]} of 24</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
};
