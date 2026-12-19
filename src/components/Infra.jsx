import { Section, Icon } from './ui.jsx';
import RestoreDrill, { DRILL_INTRO } from './Restore.jsx';

// One production section: how an incident is handled, what actually runs, the
// commands behind one tap, and the restore drill as the closing sub-section.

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
  { name: 'Nginx', note: 'reverse proxy and Nginx Proxy Manager' },
  { name: 'Odoo 17', note: 'customer platforms I deploy and migrate' },
  { name: 'Bash', note: 'automation and runbooks' }
];

const RUNBOOK = [
  ['What is actually running right now', 'docker ps --format "table {{.Names}}\\t{{.Status}}"'],
  ['Read the app logs before touching anything', 'docker logs --tail 200 <container>'],
  ['502 from the proxy: test config, then read the error log', 'nginx -t && tail -n 50 /var/log/nginx/error.log'],
  ['Back up a customer database in custom format', 'pg_dump -Fc -d <db> -f /backups/<db>.dump'],
  ['Prove the backup is readable before you need it', 'pg_restore -l /backups/<db>.dump | head'],
  ['Apply a module update, then stop', 'odoo -d <db> -u <module> --stop-after-init']
];

export default function Infra({ id, label }) {
  return (
    <Section id={id} label={label} kicker="04"
      intro="What production work looks like day to day: how an incident gets handled, what I run for 100+ customers, and the drill that proves a backup is real.">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="reveal lg:col-span-7">
          <h3 className="text-xl font-semibold text-fg">How an incident gets handled</h3>
          <ol className="mt-3 flex flex-col gap-2">
            {STEPS.map((s, i) => (
              <li key={s.title} className="grid grid-cols-12 items-baseline gap-2 border-t border-line pt-2">
                <span className="col-span-2 font-mono text-sm text-accent sm:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                <p className="col-span-10 max-w-measure text-base text-muted sm:col-span-11"><span className="font-medium text-fg">{s.title}.</span> {s.note}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="reveal lg:col-span-5">
          <h3 className="text-xl font-semibold text-fg">What runs in production</h3>
          <dl className="mt-3 flex flex-col">
            {STACK.map(s => (
              <div key={s.name} className="flex flex-wrap items-baseline justify-between gap-x-2 border-t border-line py-1">
                <dt className="font-mono text-sm text-accent">{s.name}</dt>
                <dd className="text-sm text-muted">{s.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <details className="reveal group mt-6 border-t border-line pt-2">
        <summary className="flex min-h-tap cursor-pointer list-none items-center gap-1 rounded text-base font-medium text-fg hover:underline">
          <Icon name="chevron" className="transition group-open:rotate-180" />From my runbooks
          <span className="text-sm font-normal text-muted">six commands, examples not live output</span>
        </summary>
        <dl className="mt-2 grid gap-2 md:grid-cols-2">
          {RUNBOOK.map(([what, cmd]) => (
            <div key={cmd} className="card min-w-0 p-2">
              <dt className="text-sm text-muted">{what}</dt>
              <dd className="mt-1 overflow-x-auto whitespace-pre font-mono text-sm text-fg"><span className="text-muted">$ </span>{cmd}</dd>
            </div>
          ))}
        </dl>
      </details>

      {/* The restore drill lives inside this section: same topic, one nav item. */}
      <div id="restore" className="mt-8 scroll-mt-20 border-t border-line pt-5">
        <div className="mb-3 flex max-w-measure flex-col gap-1">
          <p className="eyebrow">Production / restore drill</p>
          <h3 className="text-2xl font-semibold tracking-tight text-fg">The restore drill</h3>
          <p className="prose-body mt-1">{DRILL_INTRO}</p>
        </div>
        <RestoreDrill />
      </div>
    </Section>
  );
}
