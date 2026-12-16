import React from 'react';
import { getProject } from '../data/projects';
import symbol from '../images/symbol.webp';
import { ContactBand } from './ContactBand';
import { FaceScene } from './figures/FaceScene';

const gaps = [
  { title: 'Roll call is slow', body: 'Calling names or signing sheets takes time, and one person can answer for another.' },
  { title: 'Cards prove the card', body: 'An access card shows that the card is present, not the person it belongs to.' },
  { title: 'Touch doesn’t scale', body: 'A fingerprint scanner makes everyone queue and touch the same surface.' },
];

const fields = [
  {
    name: 'Public safety',
    body: 'Knowing who is present, where crowds are building and who needs help.',
    projectIds: ['face-recognition', 'garura-ai'],
  },
  {
    name: 'Healthcare and emergency response',
    body: 'Faster first aid, and records that staff can search and trust.',
    projectIds: ['first-aid-box', 'hospital-ocr'],
  },
  {
    name: 'Environment',
    body: 'Making satellite data on greenhouse gases usable for any region.',
    projectIds: ['methane-monitoring'],
  },
  {
    name: 'Logistics',
    body: 'Testing whether an ordinary phone can replace a dedicated measuring device.',
    projectIds: ['package-dimensions'],
  },
];

const roadmap = [
  {
    phase: 'Phase 1',
    title: 'Face recognition, live',
    body: 'Move from recorded video to real-time use at a working entrance.',
  },
  {
    phase: 'Phase 2',
    title: 'Connected foot health',
    body: 'Build and pilot a system of connected sensors for monitoring foot health.',
  },
  {
    phase: 'Phase 3',
    title: 'AI First Aid Box',
    body: 'Develop the box further and validate it with the people who would use it.',
  },
  {
    phase: 'Beyond',
    title: 'Research across fields',
    body: 'Make applied research in many fields the core of the company.',
  },
];

const values = [
  { title: 'Research-led', body: 'Every product starts as a question worth investigating.' },
  { title: 'Built end to end', body: 'Hardware, firmware, software and AI come from a single team.' },
  { title: 'Made to deploy', body: 'Systems are designed for real sites and real users, not only for demos.' },
];

export const AboutPage: React.FC = () => (
  <>
    <div className="on-night relative overflow-hidden bg-night text-white">
      {/* The symbol is cropped by the page edge, larger than the space it is given */}
      <img
        src={symbol}
        alt=""
        width={670}
        height={865}
        className="pointer-events-none absolute -right-24 -top-10 h-auto w-64 opacity-30 sm:w-80 md:-right-10 md:-top-16 md:w-[min(44vw,40rem)] md:opacity-100"
      />
      <div className="page relative flex min-h-[min(78svh,44rem)] flex-col justify-end pb-16 pt-40 sm:pb-20">
        <h1 tabIndex={-1} className="title-xl md:max-w-[55%]">
          A technology leap for humanity
        </h1>
        <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-fog">
          Generx Solutions is an applied research company. We build intelligent systems for problems that affect
          people’s safety, health and surroundings, and we stay with each one from the first question to a working
          system.
        </p>
      </div>
    </div>

    <section aria-label="Vision and mission" className="section">
      <div className="page grid gap-x-16 gap-y-12 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h2 className="title-md">Our vision</h2>
          <p className="title-lg mt-4">
            A future where intelligent sensing, data, automation, AI and quantum science help solve humanity’s most
            complex problems.
          </p>
        </div>
        <div>
          <h2 className="title-md">Our mission</h2>
          <p className="mt-4 text-xl leading-relaxed text-slate">
            To build solutions for real-world challenges, from recognising people in a crowd to better care at the point
            of need and faster emergency response.
          </p>
        </div>
      </div>
    </section>

    <section aria-labelledby="start-title" className="section bg-white">
      <div className="page">
        <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <h2 id="start-title" className="title-lg">
              We started with one question
            </h2>
            <p className="mt-5 title-md !text-2xl">
              How do you confirm who is present in a large group, without queues, cards or touch?
            </p>
            <p className="mt-4 text-slate">
              The usual answers each fall short, so we built a system that recognises people as they walk past a camera.
              It became our first working prototype, and it set the way we work: study the problem, test the idea and
              report what we find.
            </p>
            <a href="#/projects/face-recognition" className="btn btn-primary mt-8">
              See the face recognition project
            </a>
          </div>
          <figure>
            <div className="overflow-hidden rounded">
              <FaceScene split alt="Illustration of a group walking into a room. On the right half only their faces remain, each in a blue box." />
            </div>
            <figcaption className="mt-3 text-sm text-slate">Illustration. No real person is shown.</figcaption>
          </figure>
        </div>
        <ul className="mt-14 grid gap-x-10 gap-y-8 border-t border-line pt-8 md:grid-cols-3">
          {gaps.map((g) => (
            <li key={g.title}>
              <h3 className="title-md">{g.title}</h3>
              <p className="mt-2 text-slate">{g.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section aria-labelledby="fields-title" className="section">
      <div className="page">
        <h2 id="fields-title" className="title-lg">
          Where we apply it
        </h2>
        <div className="mt-10 border-t border-line">
          {fields.map((f) => (
            <div key={f.name} className="grid gap-x-10 gap-y-3 border-b border-line py-7 md:grid-cols-[16rem_1fr_16rem]">
              <h3 className="title-md">{f.name}</h3>
              <p className="max-w-prose text-slate">{f.body}</p>
              <ul className="space-y-1.5">
                {f.projectIds.map((id) => {
                  const project = getProject(id);
                  return (
                    project && (
                      <li key={id}>
                        <a href={`#/projects/${id}`} className="link">
                          {project.title}
                        </a>
                      </li>
                    )
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-prose text-slate">
          Our longer-term vision also covers agriculture and the life sciences.
        </p>
      </div>
    </section>

    <section aria-labelledby="roadmap-title" className="on-night section bg-night text-white">
      <div className="page">
        <h2 id="roadmap-title" className="title-lg">
          Where we are going
        </h2>
        <ol className="mt-12 grid gap-x-8 md:grid-cols-4 md:gap-x-0">
          {roadmap.map((r, i) => (
            <li
              key={r.phase}
              className="relative border-l-2 border-white/25 pb-9 pl-7 last:pb-0 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pr-8 md:pt-7"
            >
              <span
                aria-hidden
                className={`absolute -left-[0.5625rem] top-1 size-4 rounded-full border-2 border-white md:-top-[0.5625rem] md:left-0 ${
                  i === 0 ? 'bg-white ring-4 ring-white/25' : 'bg-night'
                }`}
              />
              <p className="text-[0.9375rem] text-fog">{r.phase}</p>
              <h3 className="title-md mt-1.5">{r.title}</h3>
              <p className="mt-2 text-fog">{r.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section aria-labelledby="values-title" className="section">
      <div className="page">
        <h2 id="values-title" className="title-lg">
          What we hold to
        </h2>
        <ul className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {values.map((v) => (
            <li key={v.title}>
              <h3 className="title-md">{v.title}</h3>
              <p className="mt-2 text-slate">{v.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <ContactBand title="Work with us">
      We welcome pilot sites, research partners and organisations with a problem worth solving.
    </ContactBand>
  </>
);
