import React from 'react';
import { projects } from '../data/projects';
import { ProjectCover } from './figures/ProjectCover';
import { StageMark } from './StageMark';

const featured = ['face-recognition', 'garura-ai'];

// Wide and narrow pictures swap sides from one row to the next, at a shared height.
const spans = ['md:col-span-5', 'md:col-span-7', 'md:col-span-7', 'md:col-span-5'];

export const MoreProjects: React.FC = () => (
  <section aria-labelledby="more-title" className="section">
    <div className="page">
      <h2 id="more-title" className="title-lg">
        More projects
      </h2>
      <ul className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-12">
        {projects
          .filter((p) => !featured.includes(p.id))
          .map((p, i) => (
            <li key={p.id} className={spans[i % spans.length]}>
              <a href={`#/projects/${p.id}`} className="group block">
                <ProjectCover id={p.id} className="aspect-[4/3] md:aspect-auto md:h-[clamp(17rem,32vw,27rem)]" />
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="title-md decoration-2 underline-offset-[6px] group-hover:underline">{p.title}</h3>
                  <p className="flex items-center gap-2.5 text-[0.9375rem] font-medium">
                    <StageMark stage={p.stage} />
                    {p.stage}
                  </p>
                </div>
                <p className="mt-2 max-w-[34rem] text-slate">{p.summary}</p>
              </a>
            </li>
          ))}
      </ul>
      <p className="mt-14">
        <a href="#/projects" className="link text-lg">
          Compare all projects and their results
        </a>
      </p>
    </div>
  </section>
);
