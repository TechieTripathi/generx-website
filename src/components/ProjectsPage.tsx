import React from 'react';
import { areaNames, briefs, projects, stages } from '../data/projects';
import { ContactBand } from './ContactBand';
import { ProjectCover } from './figures/ProjectCover';
import { StageLabel, StageMark } from './StageMark';

export const ProjectsPage: React.FC = () => (
  <>
    <div className="page grid gap-x-16 gap-y-10 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
      <div>
        <h1 tabIndex={-1} className="title-xl">
          Projects
        </h1>
        <p className="lead mt-6">
          What each project does, how far along it is and what we have found so far. Open a project for its method,
          results and limits.
        </p>
      </div>
      <dl className="space-y-4">
        {stages.map((s) => (
          <div key={s.name} className="grid grid-cols-[4rem_1fr] gap-x-2">
            <dt className="col-start-2 font-semibold">{s.name}</dt>
            <dd className="col-start-2 text-[0.9375rem] text-slate">{s.meaning}</dd>
            <dd aria-hidden className="col-start-1 row-span-2 row-start-1">
              <StageMark stage={s.name} />
            </dd>
          </div>
        ))}
      </dl>
    </div>

    <ul className="page pb-20">
      {projects.map((p) => (
        <li key={p.id} className="border-t border-line">
          <a
            href={`#/projects/${p.id}`}
            className="group grid gap-x-12 gap-y-7 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:py-12"
          >
            <ProjectCover id={p.id} className="aspect-[4/3] self-start md:aspect-[3/2]" />
            <div className="flex flex-col">
              <h2 className="text-[1.75rem] leading-tight tracking-[-0.02em] decoration-2 underline-offset-[6px] [font-stretch:112%] group-hover:underline sm:text-[2.125rem]">
                {p.title}
              </h2>
              <p className="mt-2 text-[0.9375rem] font-medium text-slate">{areaNames(p)}</p>
              <p className="mt-5 max-w-prose text-lg leading-relaxed">{p.summary}</p>
              <dl className="mt-7 grid gap-x-8 gap-y-5 text-[0.9375rem] md:mt-auto md:pt-8 lg:grid-cols-2">
                <div>
                  <dt className="flex items-center gap-2.5 font-semibold">
                    <StageLabel stage={p.stage} />
                  </dt>
                  <dd className="mt-1 text-slate">{p.stageNote}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Result so far</dt>
                  <dd className="mt-1 text-slate">{p.finding}</dd>
                </div>
              </dl>
            </div>
          </a>
        </li>
      ))}
    </ul>

    <section aria-labelledby="language-title" className="section bg-white">
      <div className="page">
        <h2 id="language-title" className="title-lg">
          More language AI projects
        </h2>
        <p className="lead mt-5">
          These systems take on slow, repetitive work with text. All four are ongoing research, and we have no test
          results to report yet.
        </p>
        <ul className="mt-12 grid gap-x-14 gap-y-12 md:grid-cols-2">
          {briefs.map((b) => (
            <li key={b.id} className="border-t-2 border-ink pt-5">
              <h3 className="title-md !text-2xl">{b.title}</h3>
              <p className="mt-1 text-[0.9375rem] font-medium text-slate">{b.field}</p>
              <p className="mt-4 max-w-prose text-lg leading-relaxed">{b.summary}</p>
              <p className="mt-3 max-w-prose text-slate">{b.problem}</p>
              <p className="mt-3 text-[0.9375rem] text-slate">
                <span className="font-semibold text-ink">For:</span> {b.users}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <ContactBand title="Want to test or study one of these?">
      We work with partners to adapt our prototypes and test them properly.
    </ContactBand>
  </>
);
