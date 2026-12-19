import { useRef, useState } from 'react';
import { Section, Icon } from './ui.jsx';

// The signature section: the restore drill, as he actually runs it. A proper tab
// set (arrow keys, Home, End), a progress rail, copyable commands and the pass
// condition for each step. It never advances on its own.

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
    cmds: [
      'psql -h 127.0.0.1 -p 5544 -U postgres -d <scratch_db> -c \\',
      '  "select relname, n_live_tup from pg_stat_user_tables \\',
      '   order by n_live_tup desc limit 10;"'
    ],
    check: 'The counts line up with the source, allowing for what changed since the dump was taken.'
  },
  {
    title: 'Start Odoo against it',
    note: 'The restored database is handed to Odoo itself. If a module is broken or the schema is short, it fails here rather than in a customer’s browser.',
    cmds: [
      'odoo -d <scratch_db> --db_host=127.0.0.1 --db_port=5544 \\',
      '  --db_user=postgres --db_password=<temp> --stop-after-init',
      'psql -h 127.0.0.1 -p 5544 -U postgres -d <scratch_db> -c \\',
      '  "select name, state from ir_module_module where state = \'installed\';"'
    ],
    check: 'Every module that was installed is still installed, and the log has no traceback.'
  },
  {
    title: 'Match the filestore, then record it',
    note: 'Attachments live on disk, not in the dump, so the filestore is restored alongside the database, under the scratch database’s name and never over the live one. The result goes into the runbook, so the next person knows this backup is good before they need it.',
    cmds: [
      'du -sh /backups/filestore/<customer_db>',
      'rsync -a /backups/filestore/<customer_db>/ \\',
      '  /var/lib/odoo/filestore/<scratch_db>/'
    ],
    check: 'An attachment opens in the restored instance, and the runbook carries the date and the result.'
  }
];

const pad = n => String(n).padStart(2, '0');

function CopyButton({ text }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1600); } catch {}
  };
  return (
    <button type="button" onClick={copy} className="btn-ghost min-h-tap px-2 text-xs">
      <Icon name={done ? 'check' : 'copy'} />{done ? 'Copied' : 'Copy'}
    </button>
  );
}

export default function Restore({ id, label }) {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const go = i => { const n = (i + STEPS.length) % STEPS.length; setActive(n); tabs.current[n]?.focus(); };
  const onKey = e => {
    const k = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: STEPS.length - 1 }[e.key];
    if (k !== undefined) { e.preventDefault(); go(k); }
  };
  const step = STEPS[active];
  const script = step.cmds.join('\n');

  return (
    <Section id={id} label={label} kicker="03" band
      intro="A backup only counts once it has been restored. This is the drill I run, step by step, with the check that decides whether each step passed.">
      <div className="reveal card overflow-hidden bg-ink-950">
        {/* Progress rail: one fill, driven by the selected step. */}
        <div className="h-px bg-line" aria-hidden="true">
          <div className="h-px origin-left bg-accent transition-transform" style={{ transform: `scaleX(${(active + 1) / STEPS.length})` }} />
        </div>

        <div className="grid lg:grid-cols-12">
          <div role="tablist" aria-label="Restore drill steps" aria-orientation="vertical" onKeyDown={onKey}
            className="grid grid-cols-5 border-b border-line lg:col-span-4 lg:grid-cols-1 lg:content-start lg:border-b-0 lg:border-e">
            {STEPS.map((s, i) => {
              const on = i === active, done = i < active;
              return (
                <button key={s.title} ref={el => (tabs.current[i] = el)} type="button" role="tab" id={`rd-tab-${i}`}
                  aria-selected={on} aria-controls="rd-panel" tabIndex={on ? 0 : -1} onClick={() => setActive(i)}
                  className={`flex min-h-6 items-center justify-center gap-2 border-line px-2 text-start transition lg:justify-start lg:border-b lg:py-2 ${on ? 'bg-ink-900' : 'hover:bg-ink-900'}`}>
                  <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border font-mono text-xs ${on ? 'border-accent text-accent' : done ? 'border-muted text-fg' : 'border-line text-muted'}`}>
                    {done ? <Icon name="check" size={14} /> : pad(i + 1)}
                  </span>
                  <span className={`hidden text-sm lg:inline ${on ? 'font-medium text-fg underline decoration-accent decoration-2 underline-offset-8' : 'text-muted'}`}>{s.title}</span>
                </button>
              );
            })}
          </div>

          <div id="rd-panel" role="tabpanel" aria-labelledby={`rd-tab-${active}`} className="flex min-w-0 flex-col gap-3 p-3 sm:p-5 lg:col-span-8">
            <div>
              <p className="eyebrow">Step {pad(active + 1)} of {pad(STEPS.length)}</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight text-fg">{step.title}</h3>
              <p className="prose-body mt-1">{step.note}</p>
            </div>

            <figure className="card min-w-0 overflow-hidden bg-ink-950">
              <figcaption className="flex items-center justify-between gap-2 border-b border-line ps-2">
                <span className="font-mono text-xs text-muted">bash</span>
                <CopyButton text={script} />
              </figcaption>
              <pre className="overflow-x-auto p-2 font-mono text-sm text-fg"><code>{step.cmds.map((c, i) => (
                <span key={i} className="block">{i === 0 || !step.cmds[i - 1].endsWith('\\') ? <span className="text-muted">$ </span> : '  '}{c}</span>
              ))}</code></pre>
            </figure>

            <div className="flex items-start gap-1 border-t border-line pt-2">
              <Icon name="check" size={20} className="text-accent" />
              <p className="max-w-measure text-base text-fg"><span className="text-muted">Passes when </span>{step.check.charAt(0).toLowerCase() + step.check.slice(1)}</p>
            </div>

            <div className="flex items-center justify-between gap-2">
              <button type="button" onClick={() => go(active - 1)} disabled={active === 0} className="btn-ghost disabled:opacity-40">Previous</button>
              <button type="button" onClick={() => go(active + 1)} disabled={active === STEPS.length - 1} className="btn-ghost disabled:opacity-40">Next step<Icon name="right" /></button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
