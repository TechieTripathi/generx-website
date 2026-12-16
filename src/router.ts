import { useEffect, useState } from 'react';

/**
 * Small hash router. Addresses:
 *   #top, #contact, #research ...        home page, optionally scrolled to a section
 *   #/contact/<project id>               home page contact form, about a project
 *   #/about                              about page
 *   #/projects                           project index
 *   #/projects/<project id>[/<section>]  project page, optionally at a section
 */
export interface Route {
  page: 'home' | 'about' | 'projects' | 'project';
  projectId?: string;
  section?: string;
}

export function parseRoute(hash: string, path = ''): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  if (parts[0] === 'projects') {
    return parts[1]
      ? { page: 'project', projectId: parts[1], section: parts[2] }
      : { page: 'projects' };
  }
  if (parts[0] === 'about') return { page: 'about', section: parts[1] };
  if (parts[0] === 'contact') return { page: 'home', section: 'contact', projectId: parts[1] };
  if (!hash && path.toLowerCase().includes('/projects')) return { page: 'projects' };
  return { page: 'home', section: parts[0] === 'top' ? undefined : parts[0] };
}

const current = () => parseRoute(window.location.hash, window.location.pathname);
const pageKey = (r: Route) => `${r.page}/${r.page === 'project' ? r.projectId : ''}`;

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(current);

  useEffect(() => {
    const onChange = () => setRoute(current());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export function scrollToSection(id: string, smooth = true) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: smooth && !reduced ? 'smooth' : 'instant' });
}

/** Scrolls to the right place and moves focus after each navigation. */
export function useRouteEffects(route: Route) {
  const [previous] = useState<{ key: string | null; handled: Route | null; positions: Map<string, number> }>(() => ({
    key: null,
    handled: null,
    positions: new Map(),
  }));

  // Remember how far down each page was, so Back returns to the same spot.
  useEffect(() => {
    const hash = window.location.hash;
    const save = () => {
      if (window.location.hash === hash) previous.positions.set(hash, window.scrollY);
    };
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [route, previous]);

  useEffect(() => {
    // React StrictMode runs effects twice in development; handle each navigation once.
    if (previous.handled === route) return;
    previous.handled = route;

    const key = pageKey(route);
    const firstLoad = previous.key === null;
    const samePage = previous.key === key;
    previous.key = key;

    const returning = window.history.state?.visited === true;
    window.history.replaceState({ visited: true }, '');

    if (returning && !firstLoad) {
      window.scrollTo({ top: previous.positions.get(window.location.hash) ?? 0, behavior: 'instant' });
    } else if (route.section) {
      scrollToSection(route.section, samePage);
    } else if (!firstLoad) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    if (!firstLoad && !samePage) {
      document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
    }
  }, [route, previous]);
}
