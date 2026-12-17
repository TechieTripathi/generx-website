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
    name: 'Education',
    body: 'Taking class attendance quickly, without one student answering for another.',
    projectIds: ['hazri'],
  },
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
    name: 'Waste and recycling',
    body: 'Recovering metal, cardboard, paper and plastic that could otherwise go to landfill.',
    projectIds: ['waste-identification'],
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
  {
    name: 'Knowledge and professional work',
    body: 'Finding, comparing and drafting text that takes people a long time by hand.',
    projectIds: ['histo-ai', 'story-similarity'],
  },
];

const capabilities = [
  {
    title: 'Computer vision and AI',
    body: 'Face recognition, object and scene understanding, measurement from images, visual monitoring and AI-assisted decisions.',
  },
  {
    title: 'Smart environments',
    body: 'Sensor integration, connected monitoring, edge devices, environmental data capture and intelligent alerts.',
  },
  {
    title: 'Healthcare and biomedical',
    body: 'Digitising clinical documents, assistive devices, first aid systems and tools designed for human review.',
  },
  {
    title: 'Hardware and software',
    body: 'End-to-end prototypes that join electronics, embedded firmware, software, data pipelines and automation.',
  },
];

const sectors = [
  {
    title: 'Public safety and internal security',
    body: 'Crowd observation, situational awareness, identity checks and operational monitoring.',
  },
  {
    title: 'Health, hospitals and biomedical',
    body: 'Medical document workflows, assistive devices, first aid systems and health sensing.',
  },
  {
    title: 'Defence and strategic systems',
    body: 'Custom sensing, edge intelligence, image analysis, rugged prototypes and mission-specific engineering studies.',
  },
  {
    title: 'Steel, industry and manufacturing',
    body: 'Visual inspection, process monitoring, automated measurement, worker safety and environmental monitoring.',
  },
  {
    title: 'Environment and natural resources',
    body: 'Satellite data analysis, methane mapping, sensor networks and regional monitoring dashboards.',
  },
  {
    title: 'Logistics and infrastructure',
    body: 'Package measurement, asset visibility, automated inspection and operational data systems.',
  },
];

const ways = [
  {
    title: 'Research partnership',
    body: 'Define the problem together, with research questions, measurable outcomes and a work plan.',
  },
  {
    title: 'Pilot project',
    body: 'Adapt an existing prototype to a controlled site or dataset, then evaluate it against agreed performance and safety criteria.',
  },
  {
    title: 'Custom R&D',
    body: 'Develop a new system around a specific need, from feasibility study and architecture to prototype, integration and testing.',
  },
  {
    title: 'Technology transfer',
    body: 'Prepare technical documents, a demonstration, training and a handover plan, where the project allows.',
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

    <section aria-labelledby="capability-title" className="section bg-white">
      <div className="page">
        <h2 id="capability-title" className="title-lg">
          Research capability, applied to real needs
        </h2>
        <p className="lead mt-5">
          We begin with the operational problem, study the environment and its constraints, then build and test a system
          around the actual use.
        </p>
        <ul className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c) => (
            <li key={c.title} className="border-t-2 border-ink pt-5">
              <h3 className="title-md">{c.title}</h3>
              <p className="mt-2 text-slate">{c.body}</p>
            </li>
          ))}
        </ul>
        <h3 className="title-md mt-16 !text-2xl">Sectors where we can contribute</h3>
        <ul className="mt-7 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((c) => (
            <li key={c.title} className="border-t border-line pt-4">
              <h4 className="title-md">{c.title}</h4>
              <p className="mt-2 text-slate">{c.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-9 text-[0.9375rem] text-slate">
          These are areas for possible collaboration, not claims of completed deployments.
        </p>
      </div>
    </section>

    <section aria-labelledby="ways-title" className="on-night section bg-night text-white">
      <div className="page grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <h2 id="ways-title" className="title-lg">
            From prototype to institutional validation
          </h2>
          <p className="mt-5 max-w-prose text-lg leading-relaxed text-fog">
            We welcome research, pilot and technology development projects with ministries, public sector organisations,
            hospitals, universities, laboratories and industry.
          </p>
        </div>
        <dl className="border-t border-white/25">
          {ways.map((w) => (
            <div key={w.title} className="grid gap-x-8 gap-y-1.5 border-b border-white/25 py-6 sm:grid-cols-[13rem_1fr]">
              <dt className="title-md">{w.title}</dt>
              <dd className="text-fog">{w.body}</dd>
            </div>
          ))}
        </dl>
        <div className="lg:col-span-2">
          <h3 className="font-semibold">Performance and readiness</h3>
          <p className="mt-2 max-w-[60rem] text-[0.9375rem] leading-relaxed text-fog">
            Figures on this site apply only to the tests described. We do not claim certification, regulatory approval,
            procurement eligibility, clinical performance or defence-grade qualification. Before operational use, each
            project should agree its validation data, independent evaluation, privacy, security and safety requirements,
            acceptance criteria and who is responsible for deployment.
          </p>
        </div>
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
