import { Section, Icon, asset } from './ui.jsx';

// Dense section on a band. Every tile is the same card; nothing moves.
export default function Bento({ id, label, site }) {
  const p = site.profile;
  return (
    <Section id={id} label={label} kicker="01" band>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-6">
        <article className="card reveal flex flex-col gap-3 p-3 md:col-span-3 md:row-span-2">
          <div className="flex items-center gap-2">
            {p.photo && (
              <img src={asset(p.photo)} width="943" height="1002" alt={p.name} loading="lazy" decoding="async"
                className="h-12 w-12 shrink-0 rounded object-cover object-top sm:h-14 sm:w-14" />
            )}
            <div>
              <h3 className="text-xl font-semibold text-fg">{p.name}</h3>
              <p className="text-sm text-muted">{p.title}</p>
            </div>
          </div>
          <p className="max-w-measure text-base text-muted">{p.bio}</p>
          {p.principle && <p className="font-mono text-sm text-fg">{p.principle}</p>}
          {p.email && (
            <a href={`mailto:${p.email}`} className="btn-ghost mt-auto self-start"><Icon name="mail" />{p.email}</a>
          )}
        </article>

        <dl className="card reveal grid grid-cols-1 gap-3 p-3 sm:grid-cols-3 md:col-span-3">
          {site.stats.map(s => (
            <div key={s.label} className="flex flex-col gap-1">
              <dt className="order-2 text-sm text-muted">{s.label}</dt>
              <dd className="order-1 text-4xl font-semibold tracking-tight text-fg">{s.value}</dd>
            </div>
          ))}
        </dl>

        <article className="card reveal flex flex-col justify-between gap-2 p-3 md:col-span-3">
          <div className="flex flex-col gap-1">
            <h3 className="eyebrow">Based in</h3>
            <p className="flex items-center gap-1 text-base text-fg"><Icon name="pin" />{p.location}</p>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="eyebrow">Certifications</h3>
            <ul className="flex flex-col gap-1">
              {site.certs.map(c => (
                <li key={c.name} className="flex items-start gap-1 text-base text-fg">
                  {c.state === 'held'
                    ? <Icon name="check" className="mt-1" />
                    : <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />}
                  <span>{c.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article className="card reveal flex flex-col gap-2 p-3 md:col-span-4">
          <h3 className="eyebrow">Stack</h3>
          <ul className="flex flex-wrap gap-1">
            {site.skills.map(s => <li key={s} className="chip min-h-5">{s}</li>)}
          </ul>
        </article>

        <article className="card reveal flex flex-col gap-2 p-3 md:col-span-2">
          <h3 className="eyebrow">Currently learning</h3>
          <ul className="flex flex-col gap-1">
            {site.learning.map(x => <li key={x} className="flex items-center gap-2 text-sm text-fg"><span className="h-1 w-1 shrink-0 rounded-full bg-accent" />{x}</li>)}
          </ul>
        </article>
      </div>
    </Section>
  );
}
