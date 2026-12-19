import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useT } from '../lib/i18n.js';
import { Section, reveal, spotlight, Icon } from './ui.jsx';
import { MORE } from '../lib/content.js';

const tags = s => String(s || '').split(',').map(x => x.trim()).filter(Boolean);

function Diagram({ flow, items, n }) {
  const nodes = flow && flow.length ? flow : ['commit', ...items.slice(0, 3), 'prod'];
  return (
    <div className="grid-bg relative flex h-full w-full items-center justify-center overflow-hidden p-6" aria-hidden="true">
      <div className="absolute h-40 w-40 rounded-full opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-50" style={{ background: 'var(--accent)' }} />
      <div className="relative flex flex-wrap items-center justify-center gap-x-1 gap-y-3" dir="ltr">
        {nodes.map((x, k) => (
          <div key={k} className="flex items-center gap-1">
            <span className={`rounded-lg border px-3 py-2 font-mono text-[11px] backdrop-blur transition-colors ${k === nodes.length - 1 ? 'text-ink-950' : 'border-white/10 bg-ink-950/70 text-zinc-300 group-hover:border-white/20'}`} style={k === nodes.length - 1 ? { background: 'var(--accent)', borderColor: 'var(--accent)' } : undefined}>{x}</span>
            {k < nodes.length - 1 && <svg width="22" height="10" viewBox="0 0 22 10" className="text-zinc-600"><path d="M0 5h18m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 2"><animate attributeName="stroke-dashoffset" from="10" to="0" dur="1s" repeatCount="indefinite" /></path></svg>}
          </div>
        ))}
      </div>
      <span className="absolute end-4 top-3 font-mono text-xs text-zinc-600">{String(n + 1).padStart(2, '0')}</span>
    </div>
  );
}

function Card({ p, i, onOpen }) {
  const big = p.featured;
  return (
    <motion.button {...reveal(i)} type="button" onClick={() => onOpen(p)} onPointerMove={spotlight}
      className={`card spot group flex flex-col text-start transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${big ? 'md:col-span-2 md:flex-row' : ''}`}
      style={{ outlineColor: 'var(--accent)' }}>
      <div className={`relative overflow-hidden bg-ink-800 ${big ? 'aspect-[16/10] md:aspect-auto md:w-1/2' : 'aspect-[16/9]'}`}>
        {p.image ? <img src={p.image} alt={`Architecture diagram: ${p.title}`} loading="lazy" className="h-full w-full bg-ink-950 object-contain transition-transform duration-700 group-hover:scale-[1.03]" />
          : <Diagram flow={p.flow} items={tags(p.tags)} n={i} />}
      </div>
      <div className={`flex flex-1 flex-col gap-3 p-6 ${big ? 'md:justify-center md:p-10' : ''}`}>
        <div className="flex flex-wrap gap-1.5">{tags(p.tags).map(x => <span key={x} className="rounded-md bg-white/5 px-2 py-1 font-mono text-[11px] text-zinc-400">{x}</span>)}</div>
        <h3 className={`font-semibold tracking-tight text-white ${big ? 'text-3xl' : 'text-xl'}`}>{p.title}</h3>
        <p className="leading-relaxed text-zinc-400">{p.desc}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm text-zinc-300 transition group-hover:gap-2.5">Case study <Icon name="arrow" size={15} className="accent" /></span>
      </div>
    </motion.button>
  );
}

function Modal({ p, onClose }) {
  const t = useT(); const closeRef = useRef(null);
  useEffect(() => {
    const prev = document.activeElement; closeRef.current?.focus();
    const k = e => e.key === 'Escape' && onClose(); addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; prev?.focus?.(); };
  }, []);
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={e => e.target === e.currentTarget && onClose()}>
      <motion.div role="dialog" aria-modal="true" aria-label={p.title} className="card max-h-[90vh] w-full max-w-3xl overflow-y-auto !bg-ink-900" initial={{ y: 40, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 30 }}>
        <button ref={closeRef} onClick={onClose} aria-label={t('close')} className="absolute end-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-ink-950/80 text-zinc-300 hover:text-white"><Icon name="x" /></button>
        {p.image && <img src={p.image} alt={`Architecture diagram: ${p.title}`} className="aspect-[2/1] w-full bg-ink-950 object-contain" />}
        <div className="flex flex-col gap-6 p-7 sm:p-10">
          <div className="flex flex-wrap gap-1.5">{tags(p.tags).map(x => <span key={x} className="rounded-md bg-white/5 px-2 py-1 font-mono text-[11px] text-zinc-400">{x}</span>)}</div>
          <h3 className="pe-12 text-3xl font-semibold tracking-tight text-white">{p.title}</h3>
          <p className="text-lg leading-relaxed text-zinc-300">{p.desc}</p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5"><p className="eyebrow mb-2">{t('challenge')}</p><p className="text-sm leading-relaxed text-zinc-300">{p.problem}</p></div>
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5"><p className="eyebrow mb-2">{t('approach')}</p><p className="text-sm leading-relaxed text-zinc-300">{p.approach}</p></div>
            <div className="rounded-xl p-5" style={{ background: 'rgb(var(--accent-rgb) / .08)', border: '1px solid rgb(var(--accent-rgb) / .25)' }}><p className="eyebrow mb-2">{t('result')}</p><p className="text-sm leading-relaxed text-zinc-200">{p.result}</p></div>
          </div>
          {p.link && <a href={p.link} target="_blank" rel="noopener" className="btn-primary self-start">{t('open')} <Icon name="arrow" size={16} /></a>}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects({ id, label, projects }) {
  const [open, setOpen] = useState(null);
  return (
    <Section id={id} label={label} kicker="04">
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p, i) => <Card key={p.id} p={p} i={i} onOpen={setOpen} />)}
      </div>
      <div className="mt-16">
        <p className="eyebrow mb-6">More on GitHub</p>
        <div className="grid gap-x-8 gap-y-8 md:grid-cols-2">
          {MORE.map(g => (
            <div key={g.group}>
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">{g.group}</p>
              <ul className="flex flex-col divide-y divide-white/[0.06] rounded-xl border border-white/[0.06]">
                {g.items.map(x => (
                  <li key={x.name}>
                    <a href={x.link} target="_blank" rel="noopener" className="group flex items-start justify-between gap-4 px-4 py-3 transition hover:bg-white/[0.03]">
                      <span className="min-w-0">
                        <span className="block font-mono text-sm text-zinc-200 group-hover:text-white">{x.name}</span>
                        <span className="mt-0.5 block text-sm leading-snug text-zinc-500">{x.desc}</span>
                      </span>
                      <span className="shrink-0 pt-0.5 text-end font-mono text-[11px] text-zinc-600">{x.tech}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <a href="https://github.com/abd-elrahman-mohamed-anter?tab=repositories" target="_blank" rel="noopener" className="btn-ghost mt-8 inline-flex">All repositories <Icon name="arrow" size={15} /></a>
      </div>
      <AnimatePresence>{open && <Modal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </Section>
  );
}
