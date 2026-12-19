import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { SITE, PROJECTS } from './lib/content.js';
import { I18n, makeT } from './lib/i18n.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Bento from './components/Bento.jsx';
import Infra from './components/Infra.jsx';
import Restore from './components/Restore.jsx';
import Projects from './components/Projects.jsx';
import Terminal from './components/Terminal.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';
import CursorGlow from './components/CursorGlow.jsx';

const BLOCKS = { bento: Bento, infra: Infra, restore: Restore, projects: Projects, terminal: Terminal, experience: Experience, contact: Contact };

function hexToRgb(h) {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(h || '');
  return m ? `${parseInt(m[1], 16)} ${parseInt(m[2], 16)} ${parseInt(m[3], 16)}` : '76 183 130';
}

export default function App() {
  const site = SITE;
  const projects = PROJECTS.filter(p => p.visible !== false).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--accent', site.theme.accent || '#4CB782');
    r.style.setProperty('--accent-rgb', hexToRgb(site.theme.accent));
    r.lang = site.theme.lang === 'ar' ? 'ar' : 'en';
    r.dir = site.theme.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = `${site.profile.name} — ${site.profile.title}`;
  }, [site]);

  const t = makeT(site.theme.lang);
  const sections = site.sections.filter(s => s.visible && BLOCKS[s.key]);

  return (
    <I18n.Provider value={t}>
      <MotionConfig reducedMotion="user">
        <CursorGlow />
        <Nav site={site} sections={sections} />
        <main>
          <Hero site={site} />
          {sections.map(s => { const B = BLOCKS[s.key]; return <B key={s.key} id={s.key} label={s.label} site={site} projects={projects} />; })}
        </main>
        <footer className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-white/5 py-10 text-sm text-zinc-500">
          <span>© {new Date().getFullYear()} {site.profile.name}</span>
          <a className="font-mono text-xs hover:text-white" href="https://github.com/abd-elrahman-mohamed-anter/abd-elrahman-mohamed-anter.github.io" target="_blank" rel="noopener">source on GitHub</a>
        </footer>
      </MotionConfig>
    </I18n.Provider>
  );
}
