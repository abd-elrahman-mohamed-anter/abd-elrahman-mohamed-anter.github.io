import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Section, reveal, Icon } from './ui.jsx';

// The restore drill, as he actually runs it. Nothing here is tooling he does not
// use: pg_dump, a scratch PostgreSQL container, Odoo itself, the filestore, the runbook.

const STEPS = [
  {
    title: 'Dump the database',
    note: 'Custom format, one file per customer database, written off the live host so the dump does not compete with the instance it is backing up.',
    cmds: ['pg_dump -Fc -d <customer_db> -f /backups/<customer_db>.dump'],
    check: 'The dump file exists, is not empty, and pg_restore -l can read its table of contents.'
  },
  {
    title: 'Restore into a scratch container',
    note: 'A throwaway PostgreSQL container on another host, on the same major version as production. Never the live instance, so a bad dump cannot reach a customer.',
    cmds: [
      'docker run -d --name restore-check \\',
      '  -e POSTGRES_PASSWORD=<temp> -p 5544:5432 postgres:<prod-major>',
      'createdb -h 127.0.0.1 -p 5544 -U postgres <scratch_db>',
      'pg_restore -h 127.0.0.1 -p 5544 -U postgres -d <scratch_db> \\',
      '  /backups/<customer_db>.dump'
    ],
    check: 'pg_restore finishes without errors, and the scratch database exists with its schema.'
  },
  {
    title: 'Check the data',
    note: 'Row counts on the tables that matter, read next to the source database. A restore that is missing half its rows still finishes cleanly, so the counts are the actual test.',
    cmds: ['psql -h 127.0.0.1 -p 5544 -U postgres -d <scratch_db> -c \\',
      '  "select relname, n_live_tup from pg_stat_user_tables \\',
      '   order by n_live_tup desc limit 10;"'],
    check: 'The counts line up with the source, allowing for what changed since the dump was taken.'
  },
  {
    title: 'Start Odoo against it',
    note: 'The restored database is handed to Odoo itself. If a module is broken or the schema is short, it fails here rather than in a customer’s browser.',
    cmds: ['odoo -d <scratch_db> --db_host=127.0.0.1 --db_port=5544 \\',
      '  --db_user=postgres --db_password=<temp> --stop-after-init',
      'psql -h 127.0.0.1 -p 5544 -U postgres -d <scratch_db> -c \\',
      '  "select name, state from ir_module_module where state = \'installed\';"'],
    check: 'Every module that was installed is still installed, and the log has no traceback.'
  },
  {
    title: 'Match the filestore, then record it',
    note: 'Attachments live on disk, not in the dump, so the filestore has to be restored alongside the database and match it. Odoo names the folder after the database, so it goes under the scratch database’s name, never over the live one. The result goes into the runbook, so the next person knows this backup is good before they need it.',
    cmds: ['du -sh /backups/filestore/<customer_db>',
      'rsync -a /backups/filestore/<customer_db>/ \\',
      '  /var/lib/odoo/filestore/<scratch_db>/'],
    check: 'An attachment opens in the restored instance, and the runbook carries the date and the result.'
  }
];

export default function Restore({ id, label }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setActive(a => (a + 1) % STEPS.length), 3400);
    return () => clearInterval(id);
  }, []);

  const step = STEPS[active];

  return (
    <Section id={id} label={label} kicker="03">
      <motion.div {...reveal(0)} className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-3.5">
          <span className="font-mono text-sm text-zinc-300">restore drill</span>
          <span className="font-mono text-xs text-zinc-500">PostgreSQL · filestore · Odoo</span>
        </div>

        {/* step track */}
        <div className="grid grid-cols-1 gap-px bg-white/[0.06] md:grid-cols-5">
          {STEPS.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => setActive(i)}
                aria-current={on ? 'step' : undefined}
                className={`group flex items-center gap-3 bg-ink-900 px-4 py-4 text-start transition-colors md:flex-col md:items-start md:gap-2 ${on ? 'bg-ink-850' : 'hover:bg-ink-850/60'}`}
              >
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full border font-mono text-[11px] transition-colors duration-500"
                  style={on ? { background: 'rgb(var(--accent-rgb) / .18)', borderColor: 'var(--accent)', color: 'var(--accent)' } : { borderColor: 'rgba(255,255,255,.12)', color: '#a1a1aa' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={`text-sm leading-snug transition-colors duration-500 ${on ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-200'}`}>{s.title}</span>
              </button>
            );
          })}
        </div>

        {/* detail */}
        <div className="grid gap-px bg-white/[0.06] lg:grid-cols-12">
          <div className="min-w-0 bg-ink-900 p-5 sm:p-7 lg:col-span-8">
            <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
              <p className="eyebrow">step {String(active + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">{step.title}</h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-zinc-400">{step.note}</p>
              <div className="mt-5 w-full max-w-full overflow-x-auto rounded-xl border border-white/[0.07] bg-ink-950 p-4 font-mono text-xs leading-6 text-zinc-300" dir="ltr">
                {step.cmds.map((c, i) => (
                  <div key={i} className="whitespace-pre">{i === 0 ? <span className="accent">$ </span> : <span className="text-zinc-700">  </span>}{c}</div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-6 bg-ink-900 p-5 sm:p-7 lg:col-span-4">
            <div>
              <p className="eyebrow">what counts as passed</p>
              <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }} className="mt-3 flex items-start gap-3">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/5 accent"><Icon name="check" size={15} /></span>
                <p className="text-sm leading-relaxed text-zinc-300">{step.check}</p>
              </motion.div>
            </div>
            <p className="border-s-2 ps-3 font-mono text-xs leading-relaxed text-zinc-500" style={{ borderColor: 'var(--accent)' }}>
              A dump only counts once it has been restored.
            </p>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
