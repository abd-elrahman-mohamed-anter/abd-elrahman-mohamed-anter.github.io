import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { Section, reveal } from './ui.jsx';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
// "Sep 2026" to now, as "3 months" or "1 yr 2 mo". Only for entries that are still running.
function since(from) {
  const [m, y] = String(from || '').toLowerCase().split(/\s+/);
  const mi = MONTHS.indexOf((m || '').slice(0, 3));
  if (mi < 0 || !+y) return '';
  const n = new Date(); const total = (n.getFullYear() - +y) * 12 + n.getMonth() - mi + 1;
  if (total < 1) return '';
  const yrs = Math.floor(total / 12), mo = total % 12;
  return [yrs && `${yrs} yr`, mo && `${mo} ${mo === 1 ? 'month' : 'months'}`].filter(Boolean).join(' ');
}

export default function Experience({ id, label, site }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 50%'] });
  const h = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <Section id={id} label={label} kicker="06">
      <div ref={ref} className="relative ps-8">
        <div className="absolute bottom-0 start-[7px] top-0 w-px bg-white/10" aria-hidden="true" />
        <motion.div className="absolute start-[7px] top-0 w-px origin-top" style={{ background: 'var(--accent)', scaleY: h, height: '100%' }} aria-hidden="true" />
        <ol className="flex flex-col gap-12">
          {site.experience.map((e, i) => {
            const dates = [e.from, e.to].filter(Boolean).join(' — ') + (e.to === 'Present' && since(e.from) ? ` · ${since(e.from)}` : '');
            return (
              <motion.li key={i} {...reveal(i)} className="relative">
                <span className="absolute -start-8 top-1.5 h-[15px] w-[15px] rounded-full border-2 bg-ink-950" style={{ borderColor: 'var(--accent)' }} aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-3">
                  {dates && <p className="font-mono text-xs text-zinc-500">{dates}</p>}
                  {e.tag && <span className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">{e.tag}</span>}
                </div>
                <h3 className="mt-2 text-xl font-semibold text-white">{e.role} <span className="font-normal text-zinc-500">· {e.company}</span></h3>
                {e.note && <p className="mt-2 max-w-2xl leading-relaxed text-zinc-400">{e.note}</p>}
              </motion.li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
