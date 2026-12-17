import React, { useEffect, useState } from 'react';
import { areaNames, projects, type Project } from '../data/projects';
import { scrollToSection } from '../router';
import { FaceArchitecture } from './figures/FaceArchitecture';
import { Figure } from './figures/Figure';
import { ProjectCover } from './figures/ProjectCover';
import { projectResults } from './figures/results';
import { ContactBand } from './ContactBand';
import { FaceSeam } from './figures/FaceScene';
import { StageLabel } from './StageMark';
import { Workflow } from './Workflow';

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'objectives', label: 'Objectives' },
  { id: 'method', label: 'Method' },
  { id: 'results', label: 'Results' },
  { id: 'limits', label: 'Limits and next steps' },
  { id: 'data', label: 'Data' },
];

function useActiveSection() {
  const [active, setActive] = useState(sections[0].id);
  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = sections.filter((s) => {
        const el = document.getElementById(s.id);
        return el && el.getBoundingClientRect().top < window.innerHeight * 0.35;
      });
      setActive(atEnd ? sections[sections.length - 1].id : (passed[passed.length - 1]?.id ?? sections[0].id));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return active;
}

const List: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 marker:text-slate">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const Section: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-14 first:border-t-0 first:pt-0">
    <h2 id={`${id}-title`} className="title-lg mb-5">
      {title}
    </h2>
    {children}
  </section>
);

export const ProjectPage: React.FC<{ project: Project }> = ({ project: p }) => {
  const active = useActiveSection();
  const Results = projectResults[p.id];
  const index = projects.indexOf(p);
  const next = projects[(index + 1) % projects.length];
  // Publications are only mentioned when the project has some.
  const hasPublications = p.publications.length > 0;
  const dataTitle = hasPublications ? 'Data and publications' : 'Data';

  return (
    <article>
      <header className="on-night bg-night text-white">
        <div className="page pt-6 sm:pt-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-4 text-[0.9375rem]">
            <a href="#/projects" className="link inline-flex min-h-[2.75rem] items-center">
              All projects
            </a>
            <span className="text-fog">{areaNames(p)}</span>
          </nav>
          <div className="mt-6 grid gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.05fr] lg:items-end">
            <div className="lg:pb-8">
              <h1 tabIndex={-1} className="title-xl">
                {p.title}
              </h1>
              <p className="mt-6 max-w-prose text-lg leading-relaxed text-fog sm:text-xl sm:leading-relaxed">{p.summary}</p>
              <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="flex items-center gap-x-3 font-semibold">
                  <StageLabel stage={p.stage} />
                </span>
                <span className="text-fog">{p.stageNote}</span>
              </p>
              {p.link && (
                <a href={p.link.url} target="_blank" rel="noreferrer" className="btn btn-light mt-8">
                  {p.link.label}
                </a>
              )}
            </div>
            <div>
              {p.id === 'face-recognition' ? (
                <div className="overflow-hidden rounded">
                  <FaceSeam alt="Illustration of a group of people walking into a room. Dragging the seam leaves only their faces, each in a blue box." />
                </div>
              ) : (
                <ProjectCover id={p.id} className="aspect-[4/3]" />
              )}
              {p.imageCredit && <p className="mt-3 text-sm text-fog">{p.imageCredit}</p>}
            </div>
          </div>
          <dl className="mt-14 grid gap-x-10 gap-y-6 border-t border-white/20 py-8 font-machine sm:grid-cols-2 lg:grid-cols-4">
            {p.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[0.9375rem] text-machine-light">{f.label}</dt>
                <dd className="mt-1 font-medium leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="page grid gap-x-14 py-16 sm:py-20 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <nav aria-label="On this page" className="no-print hidden lg:block">
          <ul className="sticky top-24 space-y-1 text-[0.9375rem]">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#/projects/${p.id}/${s.id}`}
                  onClick={() => scrollToSection(s.id)}
                  aria-current={active === s.id ? 'location' : undefined}
                  className={`block border-l-2 py-1.5 pl-4 ${
                    active === s.id ? 'border-ink font-semibold text-ink' : 'border-line text-slate hover:text-ink'
                  }`}
                >
                  {s.id === 'data' ? dataTitle : s.id === 'limits' && !p.next.length ? 'Limits' : s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <Section id="overview" title="Overview">
            <dl className="max-w-prose space-y-5">
              {[
                ['The problem', p.problem],
                ['Our approach', p.approach],
                ['What we have found', p.finding],
              ].map(([label, text]) => (
                <div key={label}>
                  <dt className="font-semibold">{label}</dt>
                  <dd className="mt-0.5">{text}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="objectives" title="Objectives">
            <List items={p.objectives} />
            <h3 className="title-md mt-10">What this work contributes</h3>
            <List items={p.contributions} />
          </Section>

          <Section id="method" title="Method">
            <p className="max-w-prose">{p.methodIntro}</p>
            <Figure n={1} caption="The process step by step. Blue steps are done by a machine and amber steps by a person.">
              <Workflow steps={p.method} />
            </Figure>
            {p.id === 'face-recognition' && <FaceArchitecture />}
          </Section>

          <Section id="results" title="Results">
            <Results />
          </Section>

          <Section id="limits" title={p.next.length > 0 ? 'Limits and next steps' : 'Limits'}>
            <h3 className="title-md">What this doesn’t show</h3>
            <List items={p.limits} />
            {p.next.length > 0 && (
              <>
                <h3 className="title-md mt-10">What comes next</h3>
                <List items={p.next} />
              </>
            )}
          </Section>

          <Section id="data" title={dataTitle}>
            <div className="max-w-prose space-y-3">
              {p.data.map((d) => (
                <p key={d}>{d}</p>
              ))}
            </div>
            {hasPublications && (
              <>
                <h3 className="title-md mt-10">Publications</h3>
                <ul className="mt-4 max-w-prose space-y-3">
                  {p.publications.map((pub) => (
                    <li key={pub.title}>
                      {pub.url ? (
                        <a href={pub.url} className="link">
                          {pub.title}
                        </a>
                      ) : (
                        <span className="font-medium">{pub.title}</span>
                      )}
                      <span className="block text-slate">
                        {pub.venue}, {pub.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Section>
        </div>
      </div>

      <a
        href={`#/projects/${next.id}`}
        className="on-night no-print group block bg-night py-14 text-white outline-offset-[-6px] sm:py-16"
      >
        <span className="page grid items-center gap-x-14 gap-y-7 md:grid-cols-[1fr_18rem]">
          <span>
            <span className="block text-fog">Next project</span>
            <span className="title-lg mt-2 block decoration-2 underline-offset-8 group-hover:underline">{next.title}</span>
            <span className="mt-3 block text-fog">{areaNames(next)}</span>
          </span>
          <ProjectCover id={next.id} className="aspect-[16/10]" />
        </span>
      </a>
      <ContactBand title="Questions about this project?" href={`#/contact/${p.id}`} action="Ask about this project" />
    </article>
  );
};
