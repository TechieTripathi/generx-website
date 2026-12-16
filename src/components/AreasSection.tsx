import React, { useState } from 'react';
import { areas, projects, type AreaId } from '../data/projects';

/** Strands joining each area (left) to its projects (right). Rows on both sides are equal, so centres can be worked out. */
const Strands: React.FC<{ active: AreaId | null; activeProject: string | null }> = ({ active, activeProject }) => {
  const from = (i: number) => ((i + 0.5) / areas.length) * 100;
  const to = (i: number) => ((i + 0.5) / projects.length) * 100;
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full" fill="none">
      {areas.flatMap((area, a) =>
        projects.map((p, i) => {
          if (!p.areas.includes(area.id)) return null;
          const lit = active === area.id || activeProject === p.id;
          const dim = (active || activeProject) && !lit;
          return (
            <path
              key={`${area.id}-${p.id}`}
              d={`M0 ${from(a)}C55 ${from(a)} 45 ${to(i)} 100 ${to(i)}`}
              vectorEffect="non-scaling-stroke"
              strokeWidth={lit ? 5 : 3}
              className={`transition-[stroke,opacity,stroke-width] duration-200 ${lit ? 'stroke-machine' : 'stroke-ink'} ${dim ? 'opacity-15' : ''}`}
            />
          );
        }),
      )}
    </svg>
  );
};

export const AreasSection: React.FC = () => {
  const [active, setActive] = useState<AreaId | null>(null);
  const [activeProject, setActiveProject] = useState<string | null>(null);

  return (
    <section id="research" className="section bg-white">
      {/* Keeps older links to #solutions working */}
      <span id="solutions" />
      <div className="page">
        <h2 className="title-lg">Research areas</h2>
        <p className="lead mt-5">All our work draws on one set of skills: sensors, embedded hardware, software and AI.</p>

        {/* Wide screens: areas and projects joined by strands */}
        <div className="mt-12 hidden h-[34rem] grid-cols-[1fr_minmax(8rem,0.8fr)_auto] gap-x-6 lg:grid">
          <ul className="grid auto-rows-fr">
            {areas.map((area) => (
              <li
                key={area.id}
                className="flex flex-col justify-center"
                onPointerEnter={() => setActive(area.id)}
                onPointerLeave={() => setActive(null)}
              >
                <h3 className="title-md !text-2xl">{area.name}</h3>
                <p className="mt-2 max-w-[26rem] text-slate">{area.description}</p>
                <p className="sr-only">
                  Projects: {projects.filter((p) => p.areas.includes(area.id)).map((p) => p.title).join(', ')}
                </p>
              </li>
            ))}
          </ul>
          <Strands active={active} activeProject={activeProject} />
          <ul className="grid auto-rows-fr">
            {projects.map((p) => {
              const lit = activeProject === p.id || (active && p.areas.includes(active));
              return (
                <li key={p.id} className="flex items-center">
                  <a
                    href={`#/projects/${p.id}`}
                    onPointerEnter={() => setActiveProject(p.id)}
                    onPointerLeave={() => setActiveProject(null)}
                    onFocus={() => setActiveProject(p.id)}
                    onBlur={() => setActiveProject(null)}
                    className={`py-3 text-lg font-medium underline decoration-2 underline-offset-[6px] transition-colors duration-200 ${
                      lit ? 'text-machine decoration-machine' : 'decoration-line'
                    }`}
                  >
                    {p.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Narrow screens: each area with its own strand of projects */}
        <div className="mt-10 space-y-12 lg:hidden">
          {areas.map((area) => (
            <div key={area.id}>
              <h3 className="title-md">{area.name}</h3>
              <p className="mt-1.5 max-w-prose text-slate">{area.description}</p>
              <ul className="mt-4 border-l-[3px] border-ink pl-5">
                {projects
                  .filter((p) => p.areas.includes(area.id))
                  .map((p) => (
                    <li key={p.id}>
                      <a href={`#/projects/${p.id}`} className="link inline-flex min-h-[2.75rem] items-center">
                        {p.title}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
