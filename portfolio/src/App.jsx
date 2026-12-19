import { useEffect } from 'react';
import { SITE, PROJECTS } from './lib/content.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Bento from './components/Bento.jsx';
import Infra from './components/Infra.jsx';
import Restore from './components/Restore.jsx';
import Projects from './components/Projects.jsx';
import Terminal from './components/Terminal.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';

const BLOCKS = { bento: Bento, infra: Infra, restore: Restore, projects: Projects, terminal: Terminal, experience: Experience, contact: Contact };

// Reveal enhancement. Only elements that start below the fold are watched, and
// they stay visible the whole time: entering the viewport adds a 200ms rise.
function useReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.reveal').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
}

export default function App() {
  const site = SITE;
  const projects = PROJECTS.filter(p => p.visible !== false).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const sections = site.sections.filter(s => s.visible && BLOCKS[s.key]);
  useReveal();

  return (
    <>
      <a href="#main" className="btn-primary sr-only focus:not-sr-only focus:fixed focus:start-1 focus:top-1 focus:z-50">Skip to content</a>
      <Nav site={site} sections={sections} />
      <main id="main">
        <Hero site={site} />
        {sections.map(s => { const B = BLOCKS[s.key]; return <B key={s.key} id={s.key} label={s.label} site={site} projects={projects} />; })}
      </main>
      <footer className="page flex flex-wrap items-center justify-between gap-2 py-4 text-sm text-muted">
        <span>© 2026 {site.profile.name}</span>
        <a className="link flex min-h-tap items-center font-mono text-xs" href="https://github.com/abd-elrahman-mohamed-anter/abd-elrahman-mohamed-anter.github.io" target="_blank" rel="noopener">source on GitHub</a>
      </footer>
    </>
  );
}
