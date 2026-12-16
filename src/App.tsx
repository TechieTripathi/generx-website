import { useEffect } from 'react';
import { AboutPage } from './components/AboutPage';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FaceFeature } from './components/FaceFeature';
import { FeaturedProject } from './components/FeaturedProject';
import { MoreProjects } from './components/MoreProjects';
import { AreasSection } from './components/AreasSection';
import { ApproachSection } from './components/ApproachSection';
import { CompanySection } from './components/CompanySection';
import { ContactSection } from './components/ContactSection';
import { ProjectsPage } from './components/ProjectsPage';
import { ProjectPage } from './components/ProjectPage';
import { Footer } from './components/Footer';
import { getProject } from './data/projects';
import { useRoute, useRouteEffects } from './router';

export function App() {
  const route = useRoute();
  const project = route.page === 'project' ? getProject(route.projectId) : undefined;
  // An unknown project address falls back to the index rather than a blank page.
  const page = route.page === 'project' && !project ? 'projects' : route.page;

  useRouteEffects(route);

  useEffect(() => {
    document.title = project
      ? `${project.title} | Generx Solutions`
      : page === 'projects'
        ? 'Projects | Generx Solutions'
        : page === 'about'
          ? 'About us | Generx Solutions'
          : 'Generx Solutions: AI and sensing research';
  }, [page, project]);

  return (
    <>
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
        className="sr-only z-50 rounded-md bg-white px-4 py-3 font-medium text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar page={page} />
      <main id="main" tabIndex={-1} className="pt-16 outline-none">
        {page === 'home' && (
          <>
            <HeroSection />
            <FaceFeature />
            <FeaturedProject />
            <MoreProjects />
            <AreasSection />
            <ApproachSection />
            <CompanySection />
            <ContactSection projectId={route.projectId} />
          </>
        )}
        {page === 'about' && <AboutPage />}
        {page === 'projects' && <ProjectsPage />}
        {project && <ProjectPage key={project.id} project={project} />}
      </main>
      <Footer />
    </>
  );
}

export default App;
