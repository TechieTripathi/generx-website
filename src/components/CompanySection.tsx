import React from 'react';
import symbol from '../images/symbol.webp';

/** Short version of the About page, shown on the home page. */
export const CompanySection: React.FC = () => (
  <section id="company" aria-labelledby="company-title" className="on-night relative overflow-hidden bg-night text-white">
    {/* Larger than the section on purpose, so the edges crop it */}
    <img
      src={symbol}
      alt=""
      width={670}
      height={865}
      loading="lazy"
      className="pointer-events-none absolute right-[-4vw] top-1/2 hidden h-auto w-[min(42vw,37rem)] -translate-y-1/2 md:block"
    />
    <div className="page relative py-24 sm:py-36">
      <h2 id="company-title" className="title-xl md:max-w-[58%]">
        A technology leap for humanity
      </h2>
      <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-fog">
        We are an applied research company. We use sensing, data and AI to solve real problems in safety, healthcare and
        the environment, and we stay with each one from the first question to a working system.
      </p>
      <a href="#/about" className="btn btn-light mt-9">
        Read about us
      </a>
    </div>
  </section>
);
