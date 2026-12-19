import { Component, lazy, Suspense, useEffect, useState } from 'react';
import { Icon, CvButton, asset } from './ui.jsx';

const Scene3D = lazy(() => import('./Scene3D.jsx'));

// The scene is decoration. It loads only on wide screens with WebGL, after the
// page is idle, and a failure inside it never takes the page down.
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}
function useSceneAllowed() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!matchMedia('(min-width: 1024px)').matches) return;
    let gl = false;
    try { const c = document.createElement('canvas'); gl = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch {}
    if (!gl) return;
    const go = () => setOk(true);
    const idle = window.requestIdleCallback || (f => setTimeout(f, 600));
    if (document.readyState === 'complete') idle(go); else addEventListener('load', () => idle(go), { once: true });
  }, []);
  return ok;
}

// Rings, nodes and a soft core. Pure SVG and CSS, so the hero still has a live
// visual when WebGL is missing, blocked, or the screen is too narrow for the scene.
function OrbitLayer({ className = '' }) {
  return (
    <div className={`relative h-full w-full ${className}`}>
      <div className="absolute inset-0 grid place-items-center">
        <div className="hero-glow-soft h-full w-full rounded-full" />
      </div>
      <div className="orbit-cw absolute inset-0 grid place-items-center">
        <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true" fill="none">
          <circle cx="200" cy="200" r="176" stroke="rgb(76 183 130 / 0.16)" strokeWidth="1" />
          <circle cx="200" cy="200" r="176" stroke="rgb(76 183 130 / 0.5)" strokeWidth="1" strokeDasharray="2 14" />
          <circle cx="200" cy="24" r="3.5" fill="#7BD3A6" className="node-pulse" />
          <circle cx="200" cy="376" r="2.5" fill="#4CB782" opacity="0.7" />
        </svg>
      </div>
      <div className="orbit-ccw absolute inset-0 grid place-items-center">
        <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true" fill="none">
          <circle cx="200" cy="200" r="118" stroke="rgb(161 161 170 / 0.16)" strokeWidth="1" />
          <circle cx="200" cy="82" r="3" fill="#4CB782" className="node-pulse" />
          <circle cx="318" cy="200" r="2" fill="#A1A1AA" opacity="0.6" />
        </svg>
      </div>
      <div className="absolute inset-0 grid place-items-center">
        <svg viewBox="0 0 400 400" className="h-1/2 w-1/2" aria-hidden="true" fill="none">
          <circle cx="200" cy="200" r="56" stroke="rgb(76 183 130 / 0.35)" strokeWidth="1" />
          <circle cx="200" cy="200" r="56" fill="rgb(76 183 130 / 0.06)" />
        </svg>
      </div>
    </div>
  );
}

export default function Hero({ site }) {
  const p = site.profile;
  const scene = useSceneAllowed();
  // The headline keeps its exact wording; the second clause is the part that
  // carries the accent, so the line has a focal point of its own.
  const m = p.headline.match(/^(.*?)(,\s+and\s+.*)$/);
  const lead = m ? m[1] : p.headline;
  const tail = m ? m[2] : '';

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Layer 1: graph paper and the accent glow behind everything. */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="hero-grid absolute inset-0" />
        <div className="hero-glow absolute -top-16 end-[-12%] h-[560px] w-[560px] rounded-full" />
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-ink-950 to-transparent" />
      </div>

      {/* Layer 2: the orbit, always present, alive without WebGL. */}
      <div className="pointer-events-none absolute inset-y-0 end-0 -z-10 w-full opacity-40 sm:opacity-50 lg:w-6/12 lg:opacity-100" aria-hidden="true">
        <div className="absolute inset-y-0 end-[-30%] w-[130%] sm:end-[-18%] sm:w-[105%] lg:inset-y-0 lg:end-[-4%] lg:w-full">
          <OrbitLayer />
        </div>
      </div>

      {/* Layer 3: the WebGL cluster, on top of the orbit, wide screens only. */}
      <div className="pointer-events-none absolute inset-y-0 end-0 -z-10 hidden w-5/12 lg:block" aria-hidden="true">
        {scene && <SceneBoundary><Suspense fallback={null}><Scene3D /></Suspense></SceneBoundary>}
      </div>

      <div className="page relative flex min-h-svh flex-col justify-center pb-6 pt-12 sm:pt-14">
        <div className="max-w-measure lg:w-7/12">
          <div className="enter flex items-center gap-2">
            {p.photo && (
              <img
                src={asset(p.photo)}
                alt=""
                width="48"
                height="48"
                className="h-10 w-10 shrink-0 rounded-full object-cover object-top ring-1 ring-accent/60 ring-offset-2 ring-offset-ink-950 sm:h-12 sm:w-12"
              />
            )}
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-medium text-fg">{p.name}</p>
              <p className="eyebrow">
                <span className="me-1 inline-block h-1 w-1 rounded-full bg-accent align-middle" aria-hidden="true" />
                {p.title}
              </p>
            </div>
          </div>
          <h1 id="hero-title" className="enter enter-2 mt-2 text-balance text-5xl font-semibold tracking-tight text-fg sm:text-6xl lg:text-[68px] lg:leading-[1.04]">
            {lead}{tail && <span className="hero-accent-text">{tail}</span>}
          </h1>
          <p className="enter enter-3 mt-2 max-w-measure text-lg text-muted">{p.bio}</p>
          {p.now && (
            <p className="enter enter-3 mt-2 flex items-center gap-1 font-mono text-sm text-fg">
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />{p.now}
            </p>
          )}
          <div className="enter enter-4 mt-4 flex flex-wrap items-center gap-1">
            <a href="#projects" className="btn-primary">View work<Icon name="right" /></a>
            <CvButton p={p} />
            {p.github && <a href={p.github} target="_blank" rel="noopener" aria-label="GitHub" className="btn-ghost w-6 px-0"><Icon name="github" size={20} /></a>}
            {p.linkedin && <a href={p.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="btn-ghost w-6 px-0"><Icon name="linkedin" size={20} /></a>}
          </div>
          {p.available && (
            <p className="enter enter-5 mt-3 flex items-center gap-1 text-sm text-muted">
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />{p.location} · {p.availableText}
            </p>
          )}
        </div>

        {/* The numbers that hold up in an interview, as a quiet rail under the hero. */}
        <ul className="enter enter-5 mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-3">
          {site.stats.map(s => (
            <li key={s.label} className="flex items-baseline gap-1">
              <span className="text-xl font-semibold tracking-tight text-accent">{s.value}</span>
              <span className="text-sm text-muted">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
