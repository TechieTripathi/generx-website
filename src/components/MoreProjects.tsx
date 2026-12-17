import React from 'react';
import { briefs, getProject, projects } from '../data/projects';
import { ProjectCover } from './figures/ProjectCover';
import { StageLabel } from './StageMark';

const featured = ['face-recognition', 'garura-ai'];
/** Shown in the language AI part below the pairs. */
const story = 'story-similarity';
/** Fills a whole row after the first pair, so the pairs stay even. */
const wide = 'waste-identification';

// Wide and narrow pictures swap sides from one row to the next, at a shared height.
const spans = ['md:col-span-5', 'md:col-span-7', 'md:col-span-7', 'md:col-span-5'];

const LanguageRow: React.FC = () => {
  const project = getProject(story);
  return (
    <div className="mt-16 border-t border-line pt-12">
      <h3 className="title-md !text-2xl">Language AI</h3>
      {project && (
        <a href={`#/projects/${project.id}`} className="group mt-7 grid items-center gap-x-12 gap-y-6 md:grid-cols-12">
          <ProjectCover id={project.id} className="aspect-[2/1] md:col-span-5" />
          <span className="md:col-span-7">
            <span className="title-lg block decoration-2 underline-offset-8 group-hover:underline">
              Third of 47 in an international language AI challenge
            </span>
            <span className="mt-4 block max-w-prose text-lg leading-relaxed text-slate">
              In SemEval 2026, our system decided which of two stories is closer to a third. It was right 75% of the
              time. People reach about 78%.
            </span>
          </span>
        </a>
      )}
      <ul className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {briefs.map((b) => (
          <li key={b.id}>
            <h4 className="title-md">{b.title}</h4>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-slate">{b.summary}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-[0.9375rem] text-slate">These four are ongoing research, with no test results to report yet.</p>
    </div>
  );
};

const pairs = projects.filter((p) => ![...featured, story, wide].includes(p.id));
const cards = [...pairs.slice(0, 2), ...projects.filter((p) => p.id === wide), ...pairs.slice(2)];

export const MoreProjects: React.FC = () => (
  <section aria-labelledby="more-title" className="section">
    <div className="page">
      <h2 id="more-title" className="title-lg">
        More projects
      </h2>
      <ul className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-12">
        {cards.map((p) => (
            <li key={p.id} className={p.id === wide ? 'md:col-span-12' : spans[pairs.indexOf(p) % spans.length]}>
              <a href={`#/projects/${p.id}`} className="group block">
                <ProjectCover id={p.id} className={p.id === wide ? 'aspect-[4/3] md:aspect-[2.3/1]' : 'aspect-[4/3] md:aspect-auto md:h-[clamp(17rem,32vw,27rem)]'} />
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="title-md decoration-2 underline-offset-[6px] group-hover:underline">{p.title}</h3>
                  <p className="flex items-center gap-2.5 text-[0.9375rem] font-medium">
                    <StageLabel stage={p.stage} />
                  </p>
                </div>
                <p className="mt-2 max-w-[34rem] text-slate">{p.summary}</p>
              </a>
            </li>
        ))}
      </ul>
      <LanguageRow />
      <p className="mt-14">
        <a href="#/projects" className="link text-lg">
          Compare all projects and their results
        </a>
      </p>
    </div>
  </section>
);
