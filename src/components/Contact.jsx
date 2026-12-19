import { useState } from 'react';
import { Section, Icon, CvButton } from './ui.jsx';

// No backend: the form composes the message in the visitor's own mail app.
export default function Contact({ id, label, site }) {
  const p = site.profile;
  const [sent, setSent] = useState(false);
  const submit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = `Portfolio: ${f.get('name')}`;
    const body = `${f.get('body')}\n\n${f.get('name')}\n${f.get('email')}`;
    window.location.href = `mailto:${p.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const title = site.contactTitle || '';
  const head = title.replace(/\.$/, '');
  const field = 'min-h-tap w-full rounded border border-line bg-ink-950 px-2 py-1 text-base text-fg transition focus:border-accent/60';
  const linkRow = 'group flex min-h-tap items-center justify-between gap-2 rounded border border-line bg-ink-950 px-2 transition hover:border-accent/60';

  return (
    <Section id={id} label={label} kicker="06" band>
      <div className="relative">

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="reveal flex flex-col gap-3 lg:col-span-5">
            <p className="text-3xl font-semibold tracking-tight text-fg">
              {head}<span className="text-accent">.</span>
            </p>
            <p className="flex items-center gap-1 text-base text-muted">
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />{p.availableText}
            </p>
            <ul className="flex flex-col gap-1">
              {p.email && (
                <li>
                  <a href={`mailto:${p.email}`} className={linkRow}>
                    <span className="flex items-center gap-1 text-base text-fg"><Icon name="mail" size={20} className="text-accent" />{p.email}</span>
                    <Icon name="arrow" className="text-muted transition group-hover:text-accent" />
                  </a>
                </li>
              )}
              {p.linkedin && (
                <li>
                  <a href={p.linkedin} target="_blank" rel="noopener" className={linkRow}>
                    <span className="flex items-center gap-1 text-base text-fg"><Icon name="linkedin" size={20} className="text-accent" />LinkedIn</span>
                    <Icon name="arrow" className="text-muted transition group-hover:text-accent" />
                  </a>
                </li>
              )}
              {p.github && (
                <li>
                  <a href={p.github} target="_blank" rel="noopener" className={linkRow}>
                    <span className="flex items-center gap-1 text-base text-fg"><Icon name="github" size={20} className="text-accent" />GitHub</span>
                    <Icon name="arrow" className="text-muted transition group-hover:text-accent" />
                  </a>
                </li>
              )}
            </ul>
            <div><CvButton p={p} /></div>
          </div>

          <form onSubmit={submit} className="reveal flex flex-col gap-2 lg:col-span-7">
            <div className="grid gap-2 sm:grid-cols-2">
              <label className="flex flex-col gap-1 text-sm text-muted">Name<input name="name" required maxLength={100} autoComplete="name" className={field} /></label>
              <label className="flex flex-col gap-1 text-sm text-muted">Email<input name="email" type="email" required maxLength={150} autoComplete="email" className={field} /></label>
            </div>
            <label className="flex flex-col gap-1 text-sm text-muted">Message<textarea name="body" required rows={5} maxLength={3000} className={field} /></label>
            <div className="flex flex-wrap items-center gap-2">
              <button type="submit" className="btn-primary">Send message<Icon name="right" /></button>
              <p role="status" className="text-sm text-muted">{sent ? 'Your email app should be open with the message ready.' : 'Opens your email app. There is no backend.'}</p>
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
}
