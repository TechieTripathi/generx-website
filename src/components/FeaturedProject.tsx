import React from 'react';
import density from '../images/projects/garura-density.webp';
import command from '../images/projects/garura-command.webp';
import dispatch from '../images/projects/garura-dispatch.webp';
import { getProject } from '../data/projects';

const screens = [
  {
    src: command,
    width: 1800,
    height: 665,
    alt: 'Command centre screen with a dark map of Haridwar beside tiles for occupancy, alerts, open cases and response units.',
    caption: 'Command centre: the whole event on one screen.',
  },
  {
    src: dispatch,
    width: 1800,
    height: 773,
    alt: 'Map with a high-risk alert, ambulances, police teams and volunteers, and a list of the nearest units with travel times.',
    caption: 'Dispatch: the nearest teams, by real route and travel time.',
  },
];

export const FeaturedProject: React.FC = () => {
  const project = getProject('garura-ai')!;
  return (
    <section aria-labelledby="featured-title" className="on-night section overflow-hidden bg-night text-white">
      <div className="page">
        <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.5fr_1fr]">
          <h2 id="featured-title" className="title-lg">
            GARURA AI: crowd safety for the Haridwar Kumbh
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-fog">{project.approach}</p>
            <a href="#/projects/garura-ai" className="btn btn-light mt-6">
              Read about GARURA AI
            </a>
          </div>
        </div>
        {/* The live screen leads. The two designs stack beside it at their own proportions, uncropped. */}
        <div className="mt-12 grid gap-x-6 gap-y-10 lg:mt-16 lg:grid-cols-[1.72fr_1fr]">
          <figure>
            <img
              src={density}
              width={960}
              height={540}
              loading="lazy"
              alt="Crowd monitoring screen: a bridge at Har Ki Pauri is outlined in green, with a risk score of 14 out of 100 and a peak density of 1.1 people per square metre."
              className="w-full rounded"
            />
            <figcaption className="mt-3 text-sm leading-relaxed text-fog">
              Crowd density on the Har Ki Pauri bridge, measured from public broadcast footage of the 2021 Kumbh.
            </figcaption>
          </figure>
          <div className="grid content-between gap-y-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-1">
            {screens.map(({ caption, ...img }) => (
              <figure key={caption}>
                <img {...img} loading="lazy" className="w-full rounded" />
                <figcaption className="mt-3 text-sm leading-relaxed text-fog">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <p className="mt-8 text-sm text-fog">
          The command centre and dispatch screens are designs with sample values. Maps © OpenStreetMap contributors.
        </p>
      </div>
    </section>
  );
};
