import React from 'react';

/*
 * One line drawn across a 1200 x 430 canvas. Each of the first four steps takes 200 units, the person takes the last 400.
 *   0-200 a tangled problem | 200-400 every case | 400-600 scenarios, some ruled out | 600-730 tests | the leap | person
 */
const BASE = 380;

const toPath = (pts: [number, number][]) =>
  pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');

// The problem as we first meet it. The line runs in from the edge of the screen, knots up, and comes out straight.
const tangle =
  `M-1200 ${BASE}H10` +
  toPath(
    Array.from({ length: 481 }, (_, i) => {
      const t = i / 480;
      const turn = t * Math.PI * 15;
      const knot = Math.sin(t * Math.PI) ** 0.8;
      return [
        10 + t * 190 + knot * (30 * Math.cos(turn) + 16 * Math.sin(turn * 0.37)),
        BASE + knot * (31 * Math.sin(turn) + 13 * Math.cos(turn * 1.62)),
      ];
    }),
  ).replace('M', 'L');

// Each case is followed through its scenarios. `end` marks where one is ruled out; the rest lead on to the build.
const CASE_X = 350;
const cases: { y: number; end?: number }[] = [
  { y: -45, end: 462 },
  { y: -30 },
  { y: -15, end: 520 },
  { y: 0 },
  { y: 15, end: 430 },
  { y: 30 },
  { y: 45, end: 492 },
];
const toCase = (y: number) => `M200 ${BASE}C262 ${BASE} 268 ${BASE + y} ${CASE_X} ${BASE + y}`;
const onward = (y: number, end?: number) =>
  `M${CASE_X} ${BASE + y}` + (end ? `H${end}` : `H470C540 ${BASE + y} 540 ${BASE} 600 ${BASE}`);

const tests = [628, 662, 696];

const leap = `M730 ${BASE}C752 214 838 196 864 292C880 350 888 ${BASE} 922 ${BASE}`;

// A person in profile, looking back at the work. The outline is one stroke, continuing from the leap.
const outline = [
  `M922 ${BASE}`,
  `C966 ${BASE} 1004 374 1020 350C1030 334 1027 308 1022 288`, // chest and throat
  'C1008 280 992 284 974 283C957 282 946 274 946 260', // under the jaw, chin
  'C946 251 953 247 949 240C943 235 945 230 951 227C944 225 939 220 941 214C942 210 947 207 947 201', // lips
  'C938 202 925 200 923 192C922 184 938 168 946 152', // nose
  'C950 143 944 136 945 126C945 110 950 96 957 84', // brow and forehead
  'C966 48 1010 30 1056 32C1120 34 1162 76 1162 132C1162 170 1150 196 1140 222', // crown to nape
  `C1131 248 1130 284 1142 306C1154 330 1184 342 1216 350C1256 360 1290 ${BASE} 1340 ${BASE}`, // neck and shoulder
  'H2400', // and on, off the edge of the screen
].join('');

const features = [
  'M957 84C984 100 1014 92 1034 104C1052 116 1044 144 1056 166', // hairline
  'M1094 188C1106 200 1112 216 1140 222', // hair behind the ear
  'M958 132C970 124 986 124 1000 131', // eyebrow
  'M964 154C972 146 984 145 994 151M967 156C974 161 984 161 992 157M975 148C972 152 973 158 977 160', // eye
  'M1068 168C1062 148 1074 138 1088 142C1104 147 1102 170 1092 184C1086 194 1082 206 1072 202C1066 199 1068 190 1070 184', // ear
  'M1022 288C1044 276 1060 252 1067 224', // jaw
];

const WorkLine: React.FC<{ width: number }> = ({ width }) => {
  const r = width * 1.6;
  return (
    <g className="text-white" fill="none" stroke="currentColor" strokeWidth={width} strokeLinejoin="round">
      <path d={tangle} />
      {cases.map(({ y, end }) => (
        <g key={y}>
          <path d={toCase(y)} strokeWidth={width * 0.7} />
          <path d={onward(y, end)} strokeWidth={width * 0.7} opacity={end ? 0.55 : 1} />
          <circle cx={CASE_X} cy={BASE + y} r={r} fill="currentColor" stroke="none" />
          {end && (
            <path d={`M${end - r} ${BASE + y - r}l${r * 2} ${r * 2}m0 ${-r * 2}l${-r * 2} ${r * 2}`} strokeLinecap="round" />
          )}
        </g>
      ))}
      <path d={`M600 ${BASE}H730`} />
      {tests.map((x) => (
        <circle key={x} cx={x} cy={BASE} r={width * 3.4} className="fill-night" />
      ))}
      <circle cx={730} cy={BASE} r={width * 2.4} fill="currentColor" stroke="none" />
    </g>
  );
};

const PersonLine: React.FC<{ width: number }> = ({ width }) => (
  <g className="text-ink" fill="none" stroke="currentColor" strokeWidth={width} strokeLinejoin="round">
    <path d={outline} pathLength={1} className="leap-outline" />
    <g className="leap-features" strokeLinecap="round">
      {features.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
  </g>
);

/** The whole drawing, for wide screens. It deliberately overflows its box on both sides. */
export const ProblemToPerson: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative ${className}`} aria-hidden>
    <svg viewBox="0 0 1200 430" className="leap-work block w-full overflow-visible">
      <WorkLine width={2.25} />
    </svg>
    <svg viewBox="0 0 1200 430" className="absolute inset-0 block w-full overflow-visible">
      <defs>
        {/* The line changes hands exactly where the background does */}
        <linearGradient id="leap-colour" gradientUnits="userSpaceOnUse" x1="799" x2="801" y1="0" y2="0">
          <stop offset="0.5" className="text-white" stopColor="currentColor" />
          <stop offset="0.5" className="text-ink" stopColor="currentColor" />
        </linearGradient>
      </defs>
      <path d={leap} pathLength={1} className="leap-arc" fill="none" stroke="url(#leap-colour)" strokeWidth={2.25} />
      <PersonLine width={2.25} />
    </svg>
  </div>
);

/** One step's slice of the same drawing, for narrow screens where the steps stack. */
export const StepSlice: React.FC<{ step: number; className?: string }> = ({ step, className = '' }) =>
  step < 4 ? (
    <svg viewBox={`${step * 200} 322 200 116`} className={className} aria-hidden>
      <WorkLine width={3.5} />
    </svg>
  ) : (
    <svg viewBox="800 20 400 375" className={className} aria-hidden>
      <path d={leap} className="text-ink" fill="none" stroke="currentColor" strokeWidth={2.5} />
      <PersonLine width={2.5} />
    </svg>
  );
