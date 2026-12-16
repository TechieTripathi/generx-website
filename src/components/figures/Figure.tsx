import React from 'react';

export const Figure: React.FC<{ n: number; caption: React.ReactNode; children: React.ReactNode }> = ({
  n,
  caption,
  children,
}) => (
  <figure className="my-8">
    {children}
    <figcaption className="mt-3 max-w-prose text-[0.9375rem] leading-relaxed text-slate">
      <span className="font-semibold text-ink">Figure {n}.</span> {caption}
    </figcaption>
  </figure>
);
