import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Section, reveal } from './ui.jsx';

// What production work actually looks like for him. No telemetry, no invented numbers:
// the incident flow, the components he runs, and real commands from his runbooks.

const STEPS = [
  { title: 'Alert', note: 'A customer reports the instance is down, or a monitor fires.' },
  { title: 'Triage', note: 'Narrow it down: DNS, the reverse proxy, the container, the database.' },
  { title: 'Logs', note: 'Read Nginx and the container logs before changing anything.' },
  { title: 'Fix', note: 'Restart the failing piece, or roll back the change that caused it.' },
  { title: 'Verify', note: 'Load the instance the way a user would, then write down what happened.' }
];

const STACK = [
  { name: 'Linux', note: 'RHEL and Ubuntu hosts' },
  { name: 'Docker', note: 'application containers' },
  { name: 'PostgreSQL', note: 'customer databases, tested restores' },
  { name: 'Nginx', note: 'reverse proxy, Nginx and Nginx Proxy Manager' },
  { name: 'Odoo 17', note: 'customer platforms I deploy and migrate' },
  { name: 'Bash', note: 'automation and runbooks' }
];

const RUNBOOK = [
  ['# what is actually running right now', 'docker ps --format "table {{.Names}}\\t{{.Status}}"'],
  ['# read the app logs before touching anything', 'docker logs --tail 200 <container>'],
  ['# 502 from the proxy: test config, then read the error log', 'nginx -t && tail -n 50 /var/log/nginx/error.log'],
  ['# back up a customer database in custom format', 'pg_dump -Fc -d <db> -f /backups/<db>.dump'],
  ['# prove the backup is readable before you need it', 'pg_restore -l /backups/<db>.dump | head'],
  ['# apply a module update, then stop', 'odoo -d <db> -u <module> --stop-after-init']
];

export default function Infra({ id, label }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setActive(a => (a + 1) % STEPS.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <Section id={id} label={label} kicker="02">
      <motion.div {...reveal(0)} className="card overflow-hidden" dir="ltr">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="flex gap-1.5" aria-hidden="true"><i className="h-3 w-3 rounded-full bg-white/10" /><i className="h-3 w-3 rounded-full bg-white/10" /><i className="h-3 w-3 rounded-full bg-white/10" /></span>
            <span className="font-mono text-sm text-zinc-300">codeforce / production</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-xs text-zinc-500">
            <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: 'var(--accent)' }} />Linux</span>
            <span>Docker</span>
            <span>PostgreSQL</span>
          </div>
        </div>

        <div className="grid gap-px bg-white/[0.06] lg:grid-cols-12">
          {/* Incident flow */}
          <div className="bg-ink-900 p-5 lg:col-span-7">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm font-medium text-white">How an incident gets handled</span>
              <span className="font-mono text-xs text-zinc-500">first responder</span>
            </div>
            <ol className="flex flex-col">
              {STEPS.map((s, i) => (
                <li key={s.title} className="relative flex gap-4 pb-5 last:pb-0">
                  {i < STEPS.length - 1 && <span className="absolute left-[13px] top-7 h-full w-px bg-white/10" aria-hidden="true" />}
                  <span className="relative mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border font-mono text-[11px] transition-colors duration-500"
                    style={active === i ? { background: 'rgb(var(--accent-rgb) / .18)', borderColor: 'var(--accent)', color: 'var(--accent)' } : { borderColor: 'rgba(255,255,255,.12)', color: '#a1a1aa' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className={`text-sm font-medium transition-colors duration-500 ${active === i ? 'text-white' : 'text-zinc-300'}`}>{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-500">{s.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Stack */}
          <div className="bg-ink-900 p-5 lg:col-span-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-white">What runs in production</span>
              <span className="font-mono text-xs text-zinc-500">100+ customers</span>
            </div>
            <ul className="flex flex-col divide-y divide-white/[0.05]">
              {STACK.map(s => (
                <li key={s.name} className="flex items-baseline justify-between gap-4 py-2.5">
                  <span className="font-mono text-sm text-zinc-200">{s.name}</span>
                  <span className="text-end text-xs text-zinc-500">{s.note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Runbooks */}
          <div className="bg-ink-950 p-5 lg:col-span-12">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-medium text-white">From my runbooks</span>
              <span className="font-mono text-[11px] text-zinc-600">examples, not live output</span>
            </div>
            <div className="flex flex-col gap-2 font-mono text-xs sm:text-[13px]">
              {RUNBOOK.map(([comment, cmd], i) => (
                <div key={i} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                  <span className="shrink-0 text-zinc-600 sm:w-[46%]">{comment}</span>
                  <span className="text-zinc-300"><span className="accent">$ </span>{cmd}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
