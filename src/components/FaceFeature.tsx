import React from 'react';
import { getProject } from '../data/projects';
import { FaceSeam } from './figures/FaceScene';
import { Marks } from './figures/Marks';

const results = [
  {
    value: '24 of 24',
    label: 'enrolled people named in the test video',
    marks: <Marks count={24} size={18} gap={6} />,
    key: 'One dot is one person.',
  },
  {
    value: '23,834',
    label: 'faces detected across 2,731 frames',
    marks: <Marks count={238} size={5} gap={3} />,
    key: 'One dot is 100 faces.',
  },
  {
    value: '30 of 95',
    label: 'tracked faces also drew a second, wrong name',
    marks: <Marks count={95} marked={30} size={10} gap={4} />,
    key: 'One dot is one tracked face. Rings drew a wrong name.',
  },
];

export const FaceFeature: React.FC = () => {
  const project = getProject('face-recognition')!;
  return (
    <section id="work" aria-labelledby="face-title" className="section overflow-hidden">
      <div className="page">
        <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.75fr]">
          <div className="lg:pt-6">
            <h2 id="face-title" className="title-lg">
              Mass face recognition
            </h2>
            <p className="lead mt-5">{project.summary}</p>
            <p className="mt-4 text-slate">{project.approach}</p>
            <a href="#/projects/face-recognition" className="btn btn-primary mt-8">
              See how it works
            </a>
          </div>
          {/* Runs out to the right edge of the screen on wide displays */}
          <figure className="-mx-5 sm:-mx-8 lg:mx-0 lg:w-[calc(100%+max(2rem,(100vw-80rem)/2+2rem))]">
            <FaceSeam alt="Illustration of a group of people walking into a room. Dragging the seam leaves only their faces, each in a blue box." />
            <figcaption className="mt-3 px-5 text-sm text-slate sm:px-8 lg:px-0">
              Every face is detected, then followed from frame to frame. Illustration, no real person is shown.
            </figcaption>
          </figure>
        </div>
        <dl className="mt-16 grid gap-x-12 gap-y-12 sm:mt-20 md:grid-cols-3">
          {results.map((r) => (
            <div key={r.label} className="flex flex-col">
              <dt className="order-2 mt-1 text-slate">{r.label}</dt>
              <dd className="title-lg order-1">{r.value}</dd>
              <dd className="order-3 mt-5">
                {r.marks}
                <p className="mt-3 text-sm text-slate">{r.key}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
