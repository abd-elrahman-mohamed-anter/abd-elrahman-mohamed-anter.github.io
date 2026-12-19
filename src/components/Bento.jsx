import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { useT } from '../lib/i18n.js';
import { Section, reveal, spotlight, Icon } from './ui.jsx';

function Counter({ value }) {
  const ref = useRef(null); const inView = useInView(ref, { once: true });
  const m = /^([^\d]*)([\d.]+)(.*)$/.exec(String(value));
  const [n, setN] = useState(m ? 0 : value);
  useEffect(() => {
    if (!m || !inView) return;
    const target = parseFloat(m[2]); const dec = (m[2].split('.')[1] || '').length;
    const c = animate(0, target, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: v => setN(v.toFixed(dec)) });
    return () => c.stop();
  }, [inView]);
  return <span ref={ref}>{m ? `${m[1]}${n}${m[3]}` : value}</span>;
}

function Tile({ i, className = '', children }) {
  return (
    <motion.div {...reveal(i)} onPointerMove={spotlight} className={`card spot p-6 ${className}`}>{children}</motion.div>
  );
}

export default function Bento({ id, label, site }) {
  const t = useT(); const p = site.profile;
  const skills = site.skills;
  const photo = p.photo ? `${import.meta.env.BASE_URL}${p.photo}` : '';

  return (
    <Section id={id} label={label} kicker="01">
      <div className="grid auto-rows-[minmax(150px,auto)] grid-cols-1 gap-4 md:grid-cols-6">
        <Tile i={0} className="flex flex-col justify-between gap-8 md:col-span-3 md:row-span-2">
          <div className="flex items-start gap-5">
            <div className="aspect-[943/1002] w-24 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-ink-800 sm:w-28 md:w-32">
              {photo ? <img src={photo} alt={p.name} className="h-full w-full object-cover object-top" /> : <div className="grid h-full w-full place-items-center text-2xl font-semibold text-zinc-500">{p.name.split(/\s+/).map(w => w[0]).slice(0, 2).join('')}</div>}
            </div>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-white">{p.name}</h3>
              <p className="mt-1 text-zinc-400">{p.title}</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-lg leading-relaxed text-zinc-300">{p.bio}</p>
            {p.principle && <p className="border-s-2 ps-3 font-mono text-xs leading-relaxed text-zinc-400" style={{ borderColor: 'var(--accent)' }}>{p.principle}</p>}
          </div>
          <div className="flex flex-wrap gap-2 text-sm">
            {p.email && <a href={`mailto:${p.email}`} dir="ltr" className="btn-ghost !min-h-[40px]"><Icon name="mail" size={16} />{p.email}</a>}
            {p.phone && <a href={`tel:${p.phone.replace(/\s/g, '')}`} dir="ltr" className="btn-ghost !min-h-[40px]"><Icon name="phone" size={16} />{p.phone}</a>}
          </div>
        </Tile>

        <Tile i={1} className="grid grid-cols-2 gap-6 md:col-span-3">
          {site.stats.map((s, i) => (
            <div key={i}>
              <div className="text-3xl font-semibold tracking-tight text-white sm:text-4xl" dir="ltr"><Counter value={s.value} /></div>
              <div className="mt-1 text-sm text-zinc-400">{s.label}</div>
            </div>
          ))}
        </Tile>

        <Tile i={2} className="relative flex flex-col justify-end md:col-span-1">
          <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgb(255_255_255/.18)_1px,transparent_1px)] [background-size:10px_10px] [mask-image:radial-gradient(circle_at_60%_40%,black,transparent_70%)]" aria-hidden="true" />
          <span className="absolute left-[58%] top-[38%] flex h-3 w-3" aria-hidden="true"><span className="absolute h-full w-full animate-ping rounded-full opacity-60" style={{ background: 'var(--accent)' }} /><span className="relative h-3 w-3 rounded-full" style={{ background: 'var(--accent)' }} /></span>
          <p className="relative eyebrow">{t('based')}</p>
          <p className="relative mt-1 w-fit rounded-lg bg-ink-900/80 px-2 py-1 font-medium text-white backdrop-blur-sm">{p.location}</p>
        </Tile>

        <Tile i={3} className="flex flex-col justify-between gap-4 md:col-span-2">
          <p className="eyebrow">{t('certs')}</p>
          <ul className="flex flex-col gap-3">
            {site.certs.map((c, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-zinc-200">
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/5 ${c.state === 'held' ? 'accent' : 'text-zinc-500'}`}><Icon name={c.state === 'held' ? 'check' : 'book'} size={15} /></span>
                {c.name}
              </li>
            ))}
          </ul>
        </Tile>

        <Tile i={4} className="flex flex-col justify-center gap-5 !px-0 md:col-span-4">
          <p className="eyebrow px-6">{t('stack')}</p>
          <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" dir="ltr">
            <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
              {[...skills, ...skills].map((s, i) => <span key={i} aria-hidden={i >= skills.length} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono text-sm text-zinc-200">{s}</span>)}
            </div>
          </div>
        </Tile>

        <Tile i={5} className="flex flex-col justify-between gap-4 md:col-span-2">
          <div className="flex items-center justify-between"><p className="eyebrow">{t('learning')}</p><span className="font-mono text-xs accent">{t('inProgress')}</span></div>
          <ul className="flex flex-col gap-2.5">
            {site.learning.map((x, i) => (
              <li key={i} className="flex items-center gap-2.5 text-sm text-zinc-300">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: 'var(--accent)' }} aria-hidden="true" />
                {x}
              </li>
            ))}
          </ul>
        </Tile>
      </div>
    </Section>
  );
}
