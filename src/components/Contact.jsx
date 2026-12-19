import { useState } from 'react';
import { motion } from 'framer-motion';
import { useT } from '../lib/i18n.js';
import { Section, reveal, Icon } from './ui.jsx';

export default function Contact({ id, label, site }) {
  const t = useT(); const p = site.profile;
  const [state, setState] = useState('idle');

  // No backend: the form composes the message in his own mail app.
  const submit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = `Portfolio — ${f.get('name')}`;
    const body = `${f.get('body')}\n\n— ${f.get('name')}\n${f.get('email')}`;
    setState('sending');
    window.location.href = `mailto:${p.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setState('sent');
  };
  const field = 'w-full rounded-xl border border-white/10 bg-ink-950/60 px-4 py-3 text-white placeholder:text-zinc-600 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgb(var(--accent-rgb)/.12)]';
  return (
    <Section id={id} label={label} kicker="07">
      <motion.div {...reveal(0)} className="card grid gap-10 p-7 sm:p-12 lg:grid-cols-5">
        <div className="pointer-events-none absolute -end-32 -top-32 h-96 w-96 rounded-full opacity-20 blur-3xl" style={{ background: 'var(--accent)' }} aria-hidden="true" />
        <div className="relative flex flex-col gap-5 lg:col-span-2">
          <h3 className="text-4xl font-semibold tracking-tight text-white">{site.contactTitle}</h3>
          <p className="text-zinc-400">{p.availableText}</p>
          <div className="mt-2 flex flex-col gap-3 text-sm">
            {p.email && <a href={`mailto:${p.email}`} dir="ltr" className="flex items-center gap-3 text-zinc-300 hover:text-white"><Icon name="mail" />{p.email}</a>}
            {p.phone && <a href={`tel:${p.phone.replace(/\s/g, '')}`} dir="ltr" className="flex items-center gap-3 text-zinc-300 hover:text-white"><Icon name="phone" />{p.phone}</a>}
            {p.linkedin && <a href={p.linkedin} target="_blank" rel="noopener" className="flex items-center gap-3 text-zinc-300 hover:text-white"><Icon name="linkedin" />LinkedIn</a>}
            {p.github && <a href={p.github} target="_blank" rel="noopener" className="flex items-center gap-3 text-zinc-300 hover:text-white"><Icon name="github" />GitHub</a>}
          </div>
        </div>
        <form onSubmit={submit} className="relative flex flex-col gap-4 lg:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-zinc-400">{t('name')}<input name="name" required maxLength={100} autoComplete="name" className={field} /></label>
            <label className="flex flex-col gap-2 text-sm text-zinc-400">{t('email')}<input name="email" type="email" required maxLength={150} autoComplete="email" className={field} /></label>
          </div>
          <label className="flex flex-col gap-2 text-sm text-zinc-400">{t('msg')}<textarea name="body" required rows={5} maxLength={3000} className={field} /></label>
          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={state === 'sending'} className="btn-primary disabled:opacity-60">{t('send')}<Icon name="arrow" size={16} /></button>
            <p role="status" className="text-sm accent">{state === 'sent' ? t('sent') : ''}</p>
          </div>
          <p className="font-mono text-[11px] text-zinc-600">{t('formNote')}</p>
        </form>
      </motion.div>
    </Section>
  );
}
