import React from 'react';

/** Closes a page. Amber, because the next step is a person. */
export const ContactBand: React.FC<{ title: string; href?: string; action?: string; children?: React.ReactNode }> = ({
  title,
  href = '#contact',
  action = 'Contact us',
  children,
}) => (
  <section className="on-person no-print bg-person-light py-16 text-ink sm:py-20">
    <div className="page flex flex-col items-start justify-between gap-x-16 gap-y-8 md:flex-row md:items-end">
      <div>
        <h2 className="title-lg">{title}</h2>
        {children && <p className="mt-4 max-w-prose text-lg">{children}</p>}
      </div>
      <a href={href} className="btn btn-primary shrink-0">
        {action}
      </a>
    </div>
  </section>
);
