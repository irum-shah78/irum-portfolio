import { useEffect, useState, FormEvent, ReactNode } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowUpRight, Download, Github, Instagram, Linkedin, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { INFO, TRACKS, EXPERIENCE, PROJECTS, MORE, ROLES, STACK, Track, Cat } from './constants';

const NAV = ['work', 'projects', 'skills', 'contact'] as const;
const THEME_KEY = 'irum-theme';
type Theme = 'dark' | 'light';

const readTheme = (): Theme => {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
};

const applyTheme = (theme: Theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#f4f6fb' : '#0a1020');
};

const Section = ({ id, title, n, children }: { id: string; title: string; n: string; children: ReactNode }) => (
  <section id={id} className="reveal mx-auto max-w-6xl px-5 py-14 md:py-20">
    <h2 className="mb-8 flex items-center gap-4 text-sm font-medium uppercase tracking-[0.2em] text-gold">
      <span className="text-mist">{n} /</span> {title}<span className="h-px flex-1 bg-line" />
    </h2>
    {children}
  </section>
);

export default function App() {
  const [track, setTrack] = useState<Track>('fullstack');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [cat, setCat] = useState<Cat | 'All'>('All');
  const [ri, setRi] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(readTheme);
  const t = TRACKS[track];
  const more = MORE.filter(m => cat === 'All' || m.cat === cat);
  useEffect(() => { const i = setInterval(() => setRi(r => (r + 1) % ROLES.length), 2200); return () => clearInterval(i); }, []);
  const projects = PROJECTS.filter(p => p.tracks.includes(track));

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [track]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => { applyTheme(theme); }, [theme]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !fine) return;
    const onMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--spot-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--spot-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const d = new FormData(f);
    const { VITE_EMAILJS_SERVICE_ID: s, VITE_EMAILJS_TEMPLATE_ID: tpl, VITE_EMAILJS_PUBLIC_KEY: k } = import.meta.env;
    if (!s || !tpl || !k) { window.location.href = `mailto:${INFO.email}?subject=Hello&body=${encodeURIComponent(String(d.get('message')))}`; return; }
    setStatus('sending');
    try {
      const from_name = String(d.get('name') || '').trim();
      const from_email = String(d.get('email') || '').trim();
      const message = String(d.get('message') || '').trim();
      await emailjs.send(s, tpl, {
        from_name,
        from_email,
        message,
        reply_to: from_email,
        subject: `Portfolio message from ${from_name}`,
      }, k);
      setStatus('sent'); f.reset();
    } catch { setStatus('error'); }
  };

  const field = 'w-full rounded-lg border border-line bg-navy px-4 py-3 text-snow outline-none transition focus:border-gold';

  return (
    <div className="relative min-h-screen">
      <div className="spot-glow" aria-hidden="true" />
      <header className="sticky top-0 z-30 border-b border-line/60 bg-ink/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 text-sm">
          <a href="#top" onClick={() => setMenuOpen(false)} className="font-display text-xl">Irum<span className="text-gold">.</span></a>
          <div className="flex items-center gap-2">
            <div className="hidden gap-6 text-mist md:flex">
              {NAV.map(l => (
                <a key={l} href={`#${l}`} className="capitalize transition hover:text-gold">{l}</a>
              ))}
            </div>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-snow transition hover:border-gold hover:text-gold"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-snow transition hover:border-gold hover:text-gold md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen(o => !o)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
        <div
          id="mobile-nav"
          className={`border-t border-line bg-ink md:hidden ${menuOpen ? 'block' : 'hidden'}`}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-3">
            {NAV.map(l => (
              <a
                key={l}
                href={`#${l}`}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 capitalize text-mist transition hover:bg-navy hover:text-gold"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10">
        <section className="relative mx-auto max-w-6xl px-5 pb-10 pt-16 md:pt-24">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-navy px-3 py-1 text-xs text-mist"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" /><span className="relative h-2 w-2 rounded-full bg-gold" /></span>Open to remote work</p>
          <div role="tablist" aria-label="Profile focus" className="mb-8 ml-3 inline-flex rounded-full border border-line bg-navy p-1 text-sm">
            {(Object.keys(TRACKS) as Track[]).map(k => (
              <button key={k} role="tab" aria-selected={track === k} onClick={() => setTrack(k)}
                className={`rounded-full px-4 py-1.5 transition ${track === k ? 'bg-gold font-medium text-on-gold' : 'text-mist hover:text-snow'}`}>
                {TRACKS[k].label}
              </button>
            ))}
          </div>
          <h1 className="font-display text-5xl leading-[1.05] md:text-7xl">
            {t.headline} <em className="text-gold">{t.accent}</em>
          </h1>
          <p className="mt-6 font-mono text-sm text-gold">&gt; currently crafting <span key={ri} className="word inline-block">{ROLES[ri]}</span><span className="caret">_</span></p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">{t.summary}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-on-gold transition hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_rgba(245,197,66,.25)]">See my work <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
            <a href={t.resume} download className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-sm transition hover:-translate-y-0.5 hover:border-gold hover:text-gold">
              <Download size={16} /> Resume ({t.label})
            </a>
          </div>
          <p className="mt-8 text-sm text-mist">{INFO.location}</p>
        </section>
        <div className="overflow-hidden border-y border-line py-3" aria-hidden="true"><div className="marquee flex w-max gap-10 font-display text-2xl text-mist">{[...STACK, ...STACK].map((x, i) => <span key={i} className="flex items-center gap-10">{x}<span className="text-gold">✦</span></span>)}</div></div>

        <Section id="work" title="Work" n="01">
          <ol className="relative ml-2 border-l border-line">
            {EXPERIENCE.map((x, i) => (
              <li key={x.company} className="relative pb-10 pl-8 last:pb-0">
                <span className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-gold ${i === 0 ? 'bg-gold shadow-[0_0_0_6px_rgba(245,197,66,.15)]' : 'bg-ink'}`} />
                <p className="text-xs uppercase tracking-widest text-gold">{x.period}</p>
                <h3 className="mt-1 font-display text-3xl">{x.company} <span className="font-sans text-base text-mist">· {x.role}</span></h3>
                <ul className="mt-3 max-w-3xl space-y-2 text-mist">
                  {x.points.map(p => <li key={p} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{p}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Selected Projects" n="02">
          <div className="space-y-5">
            {projects.map(p => (
              <article key={p.title} className="group grid gap-6 rounded-2xl border border-line bg-slate/50 p-6 transition hover:border-gold/60 md:grid-cols-[1fr_260px]">
                <div>
                  <p className="text-xs uppercase tracking-widest text-mist">{p.kind} · {p.year}</p>
                  <h3 className="mt-2 flex items-center gap-2 font-display text-2xl">
                    {p.link ? <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-gold">{p.title}<ArrowUpRight size={20} /></a> : p.title}
                  </h3>
                  <p className="mt-3 text-mist">{p.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map(g => <li key={g} className="rounded-full border border-line px-3 py-1 text-xs text-mist">{g}</li>)}
                  </ul>
                </div>
                {p.image && <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-40 w-full rounded-lg border border-line object-cover object-top opacity-90 transition group-hover:opacity-100 md:h-full" />}
              </article>
            ))}
          </div>
          <h3 className="mb-5 mt-16 font-display text-3xl">More things I’ve built</h3>
          <div className="mb-6 flex flex-wrap gap-2 text-sm">
            {(['All', 'Full-Stack', 'React', 'Vanilla JS', 'AI'] as const).map(c => (
              <button key={c} onClick={() => setCat(c)} className={`rounded-md border px-3 py-1.5 transition ${cat === c ? 'border-gold bg-gold text-on-gold' : 'border-line text-mist hover:border-gold hover:text-gold'}`}>{c}</button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {more.map(m => {
              const Tag = m.link ? 'a' : 'div';
              return (
                <Tag key={m.title} {...(m.link ? { href: m.link, target: '_blank', rel: 'noreferrer' } : {})} className="group overflow-hidden rounded-xl border border-line bg-slate/50 transition hover:-translate-y-1 hover:border-gold/60">
                  <img src={`/assets/projects/${m.image}`} alt={`${m.title} screenshot`} loading="lazy" className="h-40 w-full object-cover object-top opacity-80 transition group-hover:opacity-100" />
                  <div className="p-4">
                    <h4 className="flex items-center justify-between font-display text-xl">{m.title}{m.year && <span className="font-sans text-xs font-normal text-mist">{m.year}</span>}{m.link && <ArrowUpRight size={18} className="text-mist transition group-hover:text-gold" />}</h4>
                    <p className="mt-1 text-sm text-mist">{m.text}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">{m.tags.map(g => <li key={g} className="rounded border border-line px-2 py-0.5 text-[11px] text-mist">{g}</li>)}</ul>
                  </div>
                </Tag>
              );
            })}
          </div>
        </Section>

        <Section id="skills" title="Skill Set" n="03">
          <dl className="divide-y divide-line border-y border-line">
            {t.skills.map(([k, v]) => (
              <div key={k} className="grid gap-2 py-5 md:grid-cols-[200px_1fr]">
                <dt className="font-display text-2xl">{k}</dt><dd className="text-mist">{v}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="Contact" n="04">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="font-display text-4xl leading-tight">Let’s build something. <em className="text-gold">Open to remote work.</em></p>
              <div className="mt-8 grid max-w-sm grid-cols-2 gap-3">
                {[[Mail, 'Email', `mailto:${INFO.email}`], [Linkedin, 'LinkedIn', INFO.linkedin], [Github, 'GitHub', INFO.github], [Instagram, 'Instagram', INFO.instagram]].map(([I, label, href]) => {
                  const Icon = I as typeof Mail;
                  return (
                    <a key={label as string} href={href as string} target={(href as string).startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" aria-label={label as string}
                      className="group flex items-center justify-between rounded-md border border-line bg-slate/50 px-4 py-3 text-sm transition hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-on-gold">
                      <span className="flex items-center gap-2.5"><Icon size={17} className="text-gold transition group-hover:text-on-gold" />{label as string}</span>
                      <ArrowUpRight size={15} className="opacity-0 transition group-hover:opacity-100" />
                    </a>
                  );
                })}
              </div>
            </div>
            <form onSubmit={send} className="space-y-4">
              <input name="name" required placeholder="Name" className={field} />
              <input name="email" type="email" required placeholder="Email" className={field} />
              <textarea name="message" required rows={4} placeholder="Message" className={field} />
              <button disabled={status === 'sending'} className="rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-on-gold transition hover:-translate-y-0.5 disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              <p role="status" className="text-sm text-mist">{status === 'sent' && 'Thanks — I’ll reply soon.'}{status === 'error' && 'Something went wrong. Email me directly.'}</p>
            </form>
          </div>
        </Section>
      </main>
      <footer className="relative z-10 border-t border-line py-8 text-center text-sm text-mist">© 2026 {INFO.name}</footer>
    </div>
  );
}
