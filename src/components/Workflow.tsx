import React from 'react';
import type { MethodStep } from '../data/projects';

const actor = {
  machine: { label: 'Machine', bar: 'bg-machine', text: 'text-machine font-machine', line: '#125C98', lane: 16 },
  person: { label: 'Person', bar: 'bg-person', text: 'text-person-dark', line: '#B96A00', lane: 64 },
};

const HEIGHT = 80;

/**
 * One strand running through the whole process. It takes the upper lane while a
 * machine is working and drops to the lower lane when a person takes over.
 */
const Strand: React.FC<{ steps: MethodStep[] }> = ({ steps }) => (
  <div aria-hidden className="relative mb-5 hidden h-20 md:block">
    <svg viewBox={`0 0 ${steps.length * 100} ${HEIGHT}`} preserveAspectRatio="none" className="h-full w-full overflow-visible" fill="none">
      {Object.values(actor).map((a) => (
        <path key={a.label} d={`M0 ${a.lane}H${steps.length * 100}`} stroke="#C3CAD0" strokeDasharray="2 6" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      ))}
      {steps.map((step, i) => {
        const from = actor[step.by];
        const to = steps[i + 1] ? actor[steps[i + 1].by] : from;
        const x = i * 100;
        return (
          <path
            key={step.title}
            d={`M${x} ${from.lane}H${x + 45}C${x + 75} ${from.lane} ${x + 70} ${to.lane} ${x + 100} ${to.lane}`}
            stroke={from.line}
            strokeWidth={5}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
    {steps.map((step, i) => (
      <span
        key={step.title}
        className={`absolute size-[1.125rem] -translate-y-1/2 rounded-full border-4 border-silver ring-2 ${
          step.by === 'machine' ? 'bg-machine ring-machine' : 'bg-person ring-person'
        }`}
        style={{ left: `${(i / steps.length) * 100}%`, top: `${(actor[step.by].lane / HEIGHT) * 100}%` }}
      />
    ))}
  </div>
);

const columns: Record<number, string> = {
  4: 'md:grid-cols-4',
  5: 'md:grid-cols-5',
};

/** A numbered process. Lane, colour and label all show whether a machine or a person does each step. */
export const Workflow: React.FC<{ steps: MethodStep[] }> = ({ steps }) => (
  <div>
    <Strand steps={steps} />
    <ol className={`grid ${columns[steps.length] ?? 'md:grid-cols-3'}`}>
      {steps.map((step, i) => {
        const a = actor[step.by];
        return (
          <li key={step.title} className="relative pb-8 pl-6 last:pb-0 md:pb-0 md:pl-0 md:pr-5">
            <span className={`absolute inset-y-0 left-0 w-1.5 md:hidden ${a.bar}`} />
            <p className={`text-sm font-semibold ${a.text}`}>{a.label}</p>
            <h3 className="title-md mt-1">
              {i + 1}. {step.title}
            </h3>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-slate">{step.detail}</p>
          </li>
        );
      })}
    </ol>
  </div>
);
