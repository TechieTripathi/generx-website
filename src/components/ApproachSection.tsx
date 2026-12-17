import React, { useEffect, useRef, useState } from 'react';
import { ProblemToPerson, StepSlice } from './figures/ProblemToPerson';

const steps = [
  { title: 'Study the problem', detail: 'We learn how the work is done today, who does it and where it goes wrong.' },
  { title: 'Review every case', detail: 'We list all the cases we can find, including the rare and awkward ones.' },
  {
    title: 'Consider scenarios',
    detail: 'For each case we ask what could change or fail, and rule out ideas that would not cope.',
  },
  { title: 'Build and test', detail: 'We build what holds up, test it against those scenarios and record what fails.' },
  { title: 'Hand it to people', detail: 'The people who use it see the evidence, check it and decide what to do.' },
];

const commitments = [
  {
    title: 'Limits are reported with results',
    body: 'Every project page says what we tested, what went wrong and what we don’t know yet.',
  },
  {
    title: 'People make the serious decisions',
    body: 'Where a mistake could harm someone, the system shows its evidence and a person confirms before anyone acts.',
  },
  {
    title: 'Private data stays private',
    body: 'We don’t publish anyone’s face, name or medical records without permission. Most of our figures use totals or illustrations.',
  },
];

/** Draws the line once, when it first scrolls into view. Without motion or observer support it is simply there. */
function useDrawOnce() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'still' | 'waiting' | 'drawing'>('still');

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Already on screen or scrolled past: don't blank a drawing the reader may be looking at.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setState('waiting');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState('drawing');
        observer.disconnect();
      },
      { threshold: 0.45 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Clearing the state when the last stroke lands means resizing the window can't replay it.
  const onAnimationEnd = (e: React.AnimationEvent) => {
    if (e.animationName === 'leap-draw' && (e.target as Element).matches('.leap-outline')) setState('still');
  };

  return { ref, state, onAnimationEnd };
}

export const ApproachSection: React.FC = () => {
  const { ref, state, onAnimationEnd } = useDrawOnce();

  return (
    <section id="approach" className="-scroll-mt-6">
      {/* Keeps older links to #platform working */}
      <span id="platform" />

      <div className="overflow-hidden bg-night text-white">
        <div className="page">
          <div className="relative pt-16 sm:pt-24">
            {/* The human side: the last third of the page, out to the edge of the screen */}
            <div className="absolute inset-y-0 left-2/3 hidden w-screen bg-person-light lg:block" aria-hidden />

            <div ref={ref} onAnimationEnd={onAnimationEnd} className={`leap leap-${state} relative lg:grid`}>
              <div className="lg:col-start-1 lg:row-start-1 lg:max-w-[60%] lg:pb-[17rem]">
                <h2 className="title-lg">We study the problem before we build</h2>
                <p className="mt-5 max-w-prose text-lg leading-relaxed text-fog sm:text-xl">
                  This is how we work. Every project starts with questions, not technology, and ends with a person in
                  charge.
                </p>
              </div>
              <ProblemToPerson className="hidden self-end lg:col-start-1 lg:row-start-1 lg:block" />
            </div>

            <ol className="relative mt-12 lg:mt-6 lg:grid lg:grid-cols-6">
              {steps.map((step, i) => {
                const human = i === steps.length - 1;
                return (
                  <li
                    key={step.title}
                    className={
                      human
                        ? '-mx-5 mt-6 bg-person-light px-5 pb-14 pt-8 text-ink sm:-mx-8 sm:px-8 lg:col-span-2 lg:m-0 lg:bg-transparent lg:pb-20 lg:pl-10 lg:pr-0 lg:pt-0'
                        : 'grid grid-cols-[7rem_1fr] gap-x-5 pb-9 sm:grid-cols-[12rem_1fr] sm:gap-x-8 lg:block lg:pb-20 lg:pr-6'
                    }
                  >
                    <StepSlice
                      step={i}
                      className={human ? 'mb-6 w-full max-w-sm lg:hidden' : 'w-full self-start lg:hidden'}
                    />
                    <div>
                      <h3 className={human ? 'title-lg' : 'title-md'}>
                        {i + 1}. {step.title}
                      </h3>
                      <p
                        className={
                          human
                            ? 'mt-4 max-w-[24rem] text-lg leading-relaxed'
                            : 'mt-2 text-[0.9375rem] leading-relaxed text-fog'
                        }
                      >
                        {step.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>

      <div className="page grid gap-x-12 gap-y-9 py-16 sm:py-24 md:grid-cols-3">
        {commitments.map((c) => (
          <div key={c.title}>
            <h3 className="title-md">{c.title}</h3>
            <p className="mt-2 text-slate">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
