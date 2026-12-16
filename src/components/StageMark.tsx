import React from 'react';
import { stageNames, type Stage } from '../data/projects';

/** How far along a project is: three stops on a line, filled up to the current one. The stage name always sits beside it. */
export const StageMark: React.FC<{ stage: Stage; className?: string }> = ({ stage, className = '' }) => {
  const at = stageNames.indexOf(stage);
  return (
    <svg aria-hidden viewBox="0 0 52 12" width={52} height={12} className={`inline-block shrink-0 ${className}`}>
      <path d="M6 6H46" stroke="currentColor" strokeWidth={2} opacity={0.35} />
      <path d={`M6 6H${6 + at * 20}`} stroke="currentColor" strokeWidth={2} />
      {stageNames.map((name, i) => (
        <circle key={name} cx={6 + i * 20} cy={6} r={i === at ? 5 : 3.5} fill="currentColor" opacity={i <= at ? 1 : 0.35} />
      ))}
    </svg>
  );
};
