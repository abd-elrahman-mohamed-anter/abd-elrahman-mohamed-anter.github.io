import { Section } from './ui.jsx';

// Open section: a dated list on an accent rail. The company carries the accent,
// the tag says what kind of entry it is, and the dot repeats that in the rail.
const TAG = {
  Work: 'border-accent/50 bg-accent/10 text-accent',
  Training: 'border-line bg-ink-800 text-fg',
  Education: 'border-dashed border-line text-muted'
};
const DOT = {
  Work: 'border-accent bg-accent',
  Training: 'border-accent bg-ink-950',
  Education: 'border-muted bg-ink-950'
};

export default function Experience({ id, label, site }) {
  return (
    <Section id={id} label={label} kicker="02"
      intro="Production ownership, then the training that led to it.">
      <ol className="relative flex flex-col">
        <span className="rail absolute inset-y-0 start-[7px] w-px" aria-hidden="true" />
        {site.experience.map(e => (
          <li key={e.role + e.company} className="reveal relative grid gap-1 border-t border-line py-3 ps-5 md:grid-cols-12 md:gap-3">
            <span className={`absolute start-0 top-4 h-2 w-2 rounded-full border-2 ${DOT[e.tag] || 'border-line bg-ink-950'}`} aria-hidden="true" />
            <div className="flex flex-wrap items-baseline gap-2 md:col-span-3 md:flex-col md:gap-1">
              <p className="font-mono text-sm text-muted">{[e.from, e.to].filter(Boolean).join(' – ')}</p>
              {e.tag && <p className={`inline-flex items-center rounded-sm border px-1 font-mono text-xs ${TAG[e.tag] || 'border-line text-muted'}`}>{e.tag}</p>}
            </div>
            <div className="md:col-span-9">
              <h3 className="text-xl font-semibold text-fg">{e.role}</h3>
              <p className="text-base font-medium text-accent">{e.company}</p>
              {e.note && <p className="prose-body mt-1">{e.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
