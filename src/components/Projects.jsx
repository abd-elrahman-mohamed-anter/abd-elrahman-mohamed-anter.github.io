import { useEffect, useRef, useState } from 'react';
import { Section, Icon, asset } from './ui.jsx';
import { MORE } from '../lib/content.js';

const tags = s => String(s || '').split(',').map(x => x.trim()).filter(Boolean);

// The whole card is the control: the diagram leads, the case study opens from
// anywhere on it. The card sits inside a 1px gradient frame (.edge), so the
// green reads as a hairline edge rather than a heavy border.
function Card({ p, i, onOpen, featured }) {
  return (
    <li className="edge h-full transition hover:-translate-y-px">
      <button type="button" onClick={e => onOpen(p, e.currentTarget)} aria-haspopup="dialog"
        className={`card group flex h-full w-full flex-col overflow-hidden text-start ${featured ? 'md:flex-row' : ''}`}>
        <span className={`block shrink-0 border-b border-line bg-ink-950 ${featured ? 'md:flex md:w-1/2 md:items-center md:border-b-0 md:border-e' : ''}`}>
          <img src={asset(p.image)} width="1600" height="800" loading="lazy" decoding="async" alt=""
            className="block h-auto w-full" />
        </span>
        <span className={`flex flex-1 flex-col gap-2 p-3 ${featured ? 'md:justify-center md:p-5' : ''}`}>
          <span className="eyebrow flex items-center gap-1">
            <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
            Case study {String(i + 1).padStart(2, '0')}
          </span>
          <span className={`block font-semibold tracking-tight text-fg ${featured ? 'text-3xl' : 'text-2xl'}`}>{p.title}</span>
          <span className="block max-w-measure text-base text-muted">{p.desc}</span>
          <span className="flex flex-wrap gap-1">{tags(p.tags).slice(0, featured ? 5 : 4).map(x => <span key={x} className="chip">{x}</span>)}</span>
          <span className="mt-auto inline-flex items-center gap-1 pt-1 text-sm font-medium text-accent underline decoration-line underline-offset-4 group-hover:decoration-accent">
            Read the case study<Icon name="right" className="transition group-hover:translate-x-1" />
          </span>
        </span>
      </button>
    </li>
  );
}

function Modal({ p, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current; d.showModal();
    const close = () => onClose();
    d.addEventListener('close', close);
    document.body.style.overflow = 'hidden';
    return () => { d.removeEventListener('close', close); document.body.style.overflow = ''; };
  }, []);
  return (
    <dialog ref={ref} aria-labelledby="cs-title" onClick={e => e.target === ref.current && ref.current.close()}
      className="card m-auto max-h-svh w-full max-w-page overflow-y-auto p-0 text-fg backdrop:bg-ink-950 backdrop:opacity-90">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-line bg-ink-900 ps-3">
        <p className="eyebrow">Case study</p>
        <button type="button" onClick={() => ref.current.close()} aria-label="Close case study" className="btn w-6 px-0 text-fg hover:bg-ink-800"><Icon name="x" size={20} /></button>
      </div>
      {/* The diagram keeps a readable size and scrolls sideways on small screens. */}
      <div className="overflow-x-auto border-b border-line bg-ink-950" tabIndex={0} aria-label="Architecture diagram, scrolls horizontally">
        <img src={asset(p.image)} width="1600" height="800" alt={`Architecture diagram: ${p.title}`} className="block h-auto w-full min-w-diagram" />
      </div>
      <div className="flex flex-col gap-4 p-3 sm:p-5">
        <div className="flex flex-col gap-2">
          <h2 id="cs-title" className="max-w-measure text-3xl font-semibold tracking-tight">{p.title}</h2>
          <p className="max-w-measure text-lg text-muted">{p.desc}</p>
          <ul className="flex flex-wrap gap-1">{tags(p.tags).map(x => <li key={x} className="chip">{x}</li>)}</ul>
        </div>
        <dl className="grid gap-2 lg:grid-cols-3">
          {[['Challenge', p.problem], ['Approach', p.approach], ['Result', p.result]].map(([k, v]) => (
            <div key={k} className={`card p-3 ${k === 'Result' ? 'border-accent' : ''}`}>
              <dt className={`eyebrow ${k === 'Result' ? 'text-accent' : ''}`}>{k}</dt>
              <dd className="mt-1 text-base text-fg">{v}</dd>
            </div>
          ))}
        </dl>
        {p.link && <a href={p.link} target="_blank" rel="noopener" className="btn-ghost self-start">Open repository<Icon name="arrow" /></a>}
      </div>
    </dialog>
  );
}

export default function Projects({ id, label, projects }) {
  const [open, setOpen] = useState(null);
  const opener = useRef(null);
  const show = (p, el) => { opener.current = el; setOpen(p); };
  const hide = () => { setOpen(null); opener.current?.focus(); };
  const featured = projects.find(p => p.featured) || projects[0];
  const rest = projects.filter(p => p !== featured);

  return (
    <Section id={id} label={label} kicker="03" intro="Five projects written up in full. Open any card for the problem, the approach and what went wrong.">
      {/* The featured project runs the full width of the page. */}
      <ul className="grid">
        <Card p={featured} i={0} onOpen={show} featured />
      </ul>

      {/* The four remaining case studies on the left, the smaller repos beside them. */}
      <div className="mt-2 grid gap-2 lg:grid-cols-12">
        <ul className="grid gap-2 sm:grid-cols-2 lg:col-span-8">
          {rest.map((p, i) => <Card key={p.id} p={p} i={i + 1} onOpen={show} />)}
        </ul>

        <aside className="lg:col-span-4">
          <div className="card h-full p-3">
            <h3 className="text-xl font-semibold text-fg">More on GitHub</h3>
            <p className="mt-1 text-sm text-muted">Smaller repositories, grouped by what they practise.</p>
            <div className="mt-2 flex flex-col gap-3">
              {MORE.map(g => (
                <div key={g.group}>
                  <h4 className="eyebrow">{g.group}</h4>
                  <ul className="mt-1 flex flex-col">
                    {g.items.map(x => (
                      <li key={x.name} className="border-t border-line">
                        <a href={x.link} target="_blank" rel="noopener" className="group flex min-h-tap flex-wrap items-baseline justify-between gap-x-2 rounded py-1">
                          <span className="font-mono text-sm text-fg underline decoration-line underline-offset-4 group-hover:decoration-accent">{x.name}</span>
                          <span className="text-xs text-muted">{x.tech}</span>
                          <span className="w-full text-sm text-muted">{x.desc}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <a href="https://github.com/abd-elrahman-mohamed-anter?tab=repositories" target="_blank" rel="noopener" className="btn-ghost mt-3 w-full">All repositories<Icon name="arrow" /></a>
          </div>
        </aside>
      </div>
      {open && <Modal p={open} onClose={hide} />}
    </Section>
  );
}
