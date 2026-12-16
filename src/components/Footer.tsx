import React from 'react';
import { navLinks } from './Navbar';

export const Footer: React.FC = () => (
  <footer className="on-night bg-night py-14 text-fog sm:py-16">
    <div className="page grid gap-x-10 gap-y-10 md:grid-cols-[1fr_auto] md:items-end">
      <img src={`${import.meta.env.BASE_URL}logo.webp`} alt="GENERX SOLUTIONS" width={451} height={144} loading="lazy" className="h-16 w-auto sm:h-20" />
      <div className="md:text-right">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-7 md:justify-end">
            {[...navLinks, { href: '#contact', label: 'Contact' }].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-flex min-h-[2.75rem] items-center underline-offset-8 hover:text-white hover:underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-2 text-[0.9375rem]">© 2026 Generx Solutions Pvt Ltd</p>
      </div>
    </div>
  </footer>
);
