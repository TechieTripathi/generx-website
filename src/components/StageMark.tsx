import React from 'react';
import { stageNames, type Stage } from '../data/projects';

/** How far along a project is: one stop for each stage on a line, filled up to the current one. The stage name always sits beside it. */
export const StageMark: React.FC<{ stage: Stage; className?: string }> = ({ stage, className = '' }) => {
  const at = stageNames.indexOf(stage);
  const x = (i: number) => 6 + (i * 48) / (stageNames.length - 1);
  return (
    <svg aria-hidden viewBox="0 0 60 12" className={`inline-block h-3 w-[3.75rem] shrink-0 ${className}`}>
      <path d={`M6 6H${x(stageNames.length - 1)}`} stroke="currentColor" strokeWidth={2} opacity={0.35} />
      <path d={`M6 6H${x(at)}`} stroke="currentColor" strokeWidth={2} />
      {stageNames.map((name, i) => (
        <circle key={name} cx={x(i)} cy={6} r={i === at ? 5 : 3.5} fill="currentColor" opacity={i <= at ? 1 : 0.35} />
      ))}
    </svg>
  );
};

/** The mark and its name. Work that is too early to place on the scale is named without a mark. */
export const StageLabel: React.FC<{ stage?: Stage }> = ({ stage }) =>
  stage ? (
    <>
      <StageMark stage={stage} />
      {stage}
    </>
  ) : (
    <>Ongoing research</>
  );
