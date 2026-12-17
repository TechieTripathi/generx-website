import React, { useEffect, useRef, useState } from 'react';
import { CloseIcon, Menu } from './Icons';

export const navLinks = [
  { href: '#/projects', label: 'Projects' },
  { href: '#research', label: 'Research areas' },
  { href: '#approach', label: 'How we work' },
  { href: '#/about', label: 'About us' },
];

export const Navbar: React.FC<{ page: 'home' | 'about' | 'projects' | 'project' }> = ({ page }) => {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // The menu entry for the part of the site being viewed
  const current = page === 'home' ? undefined : page === 'about' ? '#/about' : '#/projects';

  const links = navLinks.map((link) => {
    const active = link.href === current;
    return (
      <li key={link.href}>
        <a
          href={link.href}
          aria-current={active ? (page === 'project' ? 'true' : 'page') : undefined}
          onClick={() => setOpen(false)}
          className={`flex min-h-[3rem] items-center text-base underline-offset-8 hover:text-white md:text-[0.9375rem] ${
            active ? 'text-white underline decoration-person-light decoration-2' : 'text-fog'
          }`}
        >
          {link.label}
        </a>
      </li>
    );
  });

  return (
    <header className="on-night fixed inset-x-0 top-0 z-40 bg-night text-white">
      <div className="page flex h-16 items-center justify-between gap-6">
        <a href="#top" onClick={() => setOpen(false)} aria-label="Generx Solutions, home" className="shrink-0">
          <img src={`${import.meta.env.BASE_URL}logo.webp`} alt="" width={451} height={144} className="h-11 w-auto" />
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {links}
            <li>
              <a href="#contact" className="btn btn-light !min-h-[2.5rem] !py-1.5 !text-[0.9375rem]">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="-mr-3 flex h-12 items-center gap-2 px-3 text-base md:hidden"
        >
          {open ? <CloseIcon className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="border-y border-white/25 bg-night md:hidden">
        <ul className="page py-3">
          {links}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex min-h-[3rem] items-center text-base text-fog hover:text-white"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};
