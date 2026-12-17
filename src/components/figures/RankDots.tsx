import React from 'react';

const SYSTEMS = 47;
const OURS = 3;

/** One circle for each ranked system, best first, with ours filled. Decorative: the text beside it says the same. */
export const RankDots: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div aria-hidden className={`flex h-full w-full items-center justify-center bg-night p-[8%] ${className}`}>
    <svg viewBox="0 0 288 94" className="h-full max-h-[11rem] w-full">
      {Array.from({ length: SYSTEMS }, (_, i) => (
        <circle
          key={i}
          cx={12 + (i % 12) * 24}
          cy={11 + Math.floor(i / 12) * 24}
          r={i + 1 === OURS ? 9.5 : 8}
          fill={i + 1 === OURS ? '#fff' : 'none'}
          stroke={i + 1 === OURS ? 'none' : '#6b747e'}
          strokeWidth={1.5}
        />
      ))}
    </svg>
  </div>
);
