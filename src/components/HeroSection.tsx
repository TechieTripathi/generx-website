import React, { useEffect, useState } from 'react';
import heroDesktop from '../images/hero-desktop.webp';
import heroDesktopDepth from '../images/hero-desktop-depth.webp';
import heroMobile from '../images/hero-mobile.webp';
import heroMobileDepth from '../images/hero-mobile-depth.webp';
import { PointCloud } from './figures/PointCloud';
import { Seam } from './Seam';

const NARROW = '(max-width: 767px)';

// `gap` is the space between the two fingertips, in percent across the photo.
const wide = { photo: heroDesktop, depth: heroDesktopDepth, gap: 52, handle: '50%' };
const narrow = { photo: heroMobile, depth: heroMobileDepth, gap: 49.5, handle: '68%' };

function useHeroImage() {
  const [isNarrow, setIsNarrow] = useState(() => window.matchMedia(NARROW).matches);
  useEffect(() => {
    const query = window.matchMedia(NARROW);
    const onChange = () => setIsNarrow(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);
  return isNarrow ? narrow : wide;
}

export const HeroSection: React.FC = () => {
  const image = useHeroImage();
  return (
    <section id="top" className="hero on-night overflow-hidden bg-night text-white">
      <div className="hero-picture relative">
        <Seam
          key={image.photo}
          sweep
          captions
          start={image.gap}
          handleTop={image.handle}
          label="Compare a person’s view with a machine’s view"
          className="h-[36svh] min-h-[14rem] bg-black md:h-[min(56svh,44vw)]"
          person={
            <img
              src={image.photo}
              alt="A human hand and a robotic hand reaching towards each other. Dragging the seam between them turns the photo into a 3D scan."
              className="absolute inset-0 h-full w-full object-cover"
            />
          }
          machine={<PointCloud photo={image.photo} depth={image.depth} />}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-b from-transparent to-night" />
      </div>

      <div className="page relative w-full pb-12 pt-6 md:pb-10 lg:pt-1">
        <h1 tabIndex={-1} className="title-hero">
          Intelligence, built into the physical world
        </h1>
        <div className="mt-7 grid gap-x-16 gap-y-7 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-[46rem] text-lg leading-relaxed text-fog">
            Generx Solutions is an AI and sensing research company. We build vision systems that recognise people, help
            keep crowds safe, measure objects and read documents, and we show the evidence behind each one.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#/projects" className="btn btn-light">
              See our projects
            </a>
            <a href="#contact" className="btn btn-outline-light">
              Contact us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
