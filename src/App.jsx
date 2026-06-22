import { useEffect, useRef, useState } from 'react'
import { L, ui, experiences, skillGroups, education, contacts } from './data'

/* ---------- helpers ---------- */
const Icon = ({ name, className = '' }) => (
  <span className={`material-symbols-rounded ${className}`}>{name}</span>
)

function Reveal({ children, className = '', as: Tag = 'div' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          obs.unobserve(el)
        }
      },
      { threshold: 0.12 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${visible ? 'visible' : ''} ${className}`}>
      {children}
    </Tag>
  )
}

function CountUp({ target }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        obs.unobserve(el)
        let current = 0
        const step = Math.max(1, Math.ceil(target / 40))
        const tick = () => {
          current += step
          if (current >= target) setVal(target)
          else {
            setVal(current)
            requestAnimationFrame(tick)
          }
        }
        tick()
      },
      { threshold: 0.5 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [target])
  return (
    <span ref={ref} className="font-display text-4xl font-bold text-accent">
      {val}
      <span className="text-accent-2">+</span>
    </span>
  )
}

const card = 'rounded-2xl border border-slate-200/70 bg-white shadow-xl shadow-slate-200/40 dark:border-white/10 dark:bg-[#161b29] dark:shadow-black/40'

/* ---------- app ---------- */
export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en')
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return true
  })
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('lang', lang)
  }, [lang])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const h = document.documentElement.scrollHeight - window.innerHeight
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    ['about', ui.nav.about],
    ['experience', ui.nav.experience],
    ['skills', ui.nav.skills],
    ['education', ui.nav.education],
    ['contact', ui.nav.contact],
  ]

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800 transition-colors duration-300 dark:bg-[#0b0e14] dark:text-slate-100">
      {/* progress bar */}
      <div
        className="fixed left-0 top-0 z-[1000] h-[3px] bg-gradient-to-r from-accent to-accent-2"
        style={{ width: `${progress}%` }}
      />

      {/* navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-[900] flex items-center justify-between px-5 transition-all duration-300 md:px-12 lg:px-20 ${
          scrolled
            ? 'border-b border-slate-200/70 bg-[#f5f7fb]/80 py-3 backdrop-blur-lg dark:border-white/10 dark:bg-[#0b0e14]/80'
            : 'py-4'
        }`}
      >
        <a href="#hero" className="font-display text-2xl font-bold tracking-wide">
          AA<span className="text-accent-2">.</span>
        </a>

        <nav className="hidden gap-8 md:flex">
          {navItems.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="group relative text-sm font-medium text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {L(label, lang)}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gradient-to-r from-accent to-accent-2 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setLang((l) => (l === 'en' ? 'id' : 'en'))}
            aria-label="Switch language"
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white font-display text-sm font-bold transition hover:-translate-y-0.5 hover:border-accent dark:border-white/10 dark:bg-[#161b29]"
          >
            {lang === 'en' ? 'ID' : 'EN'}
          </button>
          <button
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle theme"
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white transition hover:rotate-12 dark:border-white/10 dark:bg-[#161b29]"
          >
            <Icon name={dark ? 'light_mode' : 'dark_mode'} className="text-[20px]" />
          </button>
          <button
            onClick={() => setMenuOpen((m) => !m)}
            aria-label="Menu"
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white md:hidden dark:border-white/10 dark:bg-[#161b29]"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} className="text-[22px]" />
          </button>
        </div>
      </header>

      {/* mobile menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[850] flex flex-col items-center justify-center gap-8 bg-[#f5f7fb]/95 backdrop-blur-lg md:hidden dark:bg-[#0b0e14]/95"
          onClick={() => setMenuOpen(false)}
        >
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="font-display text-xl font-medium">
              {L(label, lang)}
            </a>
          ))}
        </div>
      )}

      {/* hero */}
      <section
        id="hero"
        className="relative flex min-h-screen flex-col items-center justify-center px-5 pb-16 pt-32 text-center"
      >
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(600px circle at 20% 25%, rgba(108,140,255,0.18), transparent 60%), radial-gradient(560px circle at 80% 70%, rgba(52,224,194,0.16), transparent 60%)',
          }}
        />
        <Reveal>
          <h1 className="bg-gradient-to-br from-accent to-accent-2 bg-clip-text font-display text-5xl font-bold leading-none text-transparent sm:text-6xl md:text-7xl">
            Abdul Aziz
          </h1>
          <h2 className="mb-6 mt-2 font-display text-xl font-semibold sm:text-2xl md:text-3xl">
            Senior Software Engineer
          </h2>
          <p className="mx-auto mb-9 max-w-2xl text-base text-slate-500 dark:text-slate-400">
            {L(ui.hero.tagline, lang)}
          </p>
          <div className="mb-14 flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-br from-accent to-accent-2 px-7 py-3 text-sm font-semibold text-[#0b0e14] shadow-lg shadow-accent/40 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/50"
            >
              {L(ui.hero.ctaPrimary, lang)}
            </a>
            <a
              href="#experience"
              className="rounded-full border border-slate-300 px-7 py-3 text-sm font-semibold transition hover:-translate-y-1 hover:border-accent dark:border-white/15"
            >
              {L(ui.hero.ctaGhost, lang)}
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-10 sm:gap-16">
            {ui.hero.stats.map((s, i) => (
              <div key={i} className="flex flex-col">
                <CountUp target={s.value} />
                <span className="text-xs tracking-wide text-slate-500 dark:text-slate-400">
                  {L(s.label, lang)}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
        <Icon name="keyboard_arrow_down" className="animate-bounce-y absolute bottom-7 text-3xl text-slate-400" />
      </section>

      {/* about */}
      <Section id="about" tag="01 — About" title={L(ui.about.title, lang)}>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <Reveal>
            <p className="mb-4 text-slate-500 dark:text-slate-400">{L(ui.about.p1, lang)}</p>
            <p className="mb-6 text-slate-500 dark:text-slate-400">{L(ui.about.p2, lang)}</p>
            <ul className="grid gap-3">
              {ui.about.highlights.map((h, i) => (
                <li key={i} className="flex gap-3 text-slate-500 dark:text-slate-400">
                  <Icon name="auto_awesome" className="text-[20px] text-accent-2" />
                  {L(h, lang)}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className={`${card} p-7`}>
            <h3 className="mb-6 font-display text-lg font-semibold">{L(ui.about.focusTitle, lang)}</h3>
            {ui.about.focus.map((f, i) => (
              <FocusBar key={i} label={L(f.label, lang)} value={f.value} />
            ))}
          </Reveal>
        </div>
      </Section>

      {/* experience */}
      <Section id="experience" tag="02 — Experience" title={L(ui.sections.experience, lang)}>
        <div className="relative pl-2">
          <div className="absolute bottom-1.5 left-2.5 top-1.5 w-0.5 bg-gradient-to-b from-accent to-accent-2 opacity-40" />
          {experiences.map((exp, i) => (
            <Reveal key={i} className="relative mb-9 pl-11">
              <div className="absolute left-0.5 top-7 h-[18px] w-[18px] rounded-full border-[3px] border-accent bg-[#f5f7fb] ring-4 ring-accent/20 dark:bg-[#0b0e14]" />
              <div className={`${card} p-6 transition hover:-translate-y-1 sm:p-7`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold">{exp.role}</h3>
                  <span className="rounded-full bg-accent-2/10 px-3 py-1 text-xs font-semibold text-accent-2">
                    {L(exp.date, lang)}
                  </span>
                </div>
                <p className="mb-4 mt-1 font-semibold text-accent">{exp.company}</p>
                {exp.projects.map((p, j) => (
                  <div
                    key={j}
                    className={`py-4 ${j > 0 ? 'border-t border-slate-200 dark:border-white/10' : 'pt-0'}`}
                  >
                    <h4 className="mb-1.5 font-display text-base font-semibold">
                      {p.title}{' '}
                      <span className="font-sans text-sm font-normal text-slate-400">· {p.stack}</span>
                    </h4>
                    <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">{L(p.desc, lang)}</p>
                    <ul className="grid gap-1.5">
                      {p.points.map((pt, k) => (
                        <li key={k} className="flex gap-2 text-sm text-slate-500 dark:text-slate-400">
                          <Icon name="chevron_right" className="text-[18px] text-accent" />
                          <span>{L(pt, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* skills */}
      <Section id="skills" tag="03 — Skills" title={L(ui.sections.skills, lang)}>
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((g, i) => (
            <Reveal key={i} className={`${card} p-7`}>
              <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold text-accent-2">
                <Icon name={g.icon} /> {L(g.title, lang)}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="cursor-default rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium transition hover:-translate-y-1 hover:border-transparent hover:bg-gradient-to-br hover:from-accent hover:to-accent-2 hover:text-[#0b0e14] dark:border-white/10 dark:bg-white/5"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* education */}
      <Section id="education" tag="04 — Education" title={L(ui.sections.education, lang)}>
        <div className="grid gap-6 md:grid-cols-3">
          {education.map((e, i) => (
            <Reveal key={i} className={`${card} p-7 text-center transition hover:-translate-y-1.5`}>
              <Icon name={e.icon} className="text-4xl text-accent" />
              <h3 className="mb-2 mt-3 font-display text-lg font-semibold">{L(e.title, lang)}</h3>
              <p className="text-sm">{L(e.primary, lang)}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{L(e.meta, lang)}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* contact */}
      <Section id="contact" tag="05 — Contact" title={L(ui.sections.contact, lang)} center>
        <Reveal>
          <p className="mx-auto mb-9 max-w-lg text-center text-slate-500 dark:text-slate-400">
            {L(ui.contact.sub, lang)}
          </p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contacts.map((c, i) => {
            const label = c.labelKey ? L(ui.contact[c.labelKey], lang) : c.label
            const inner = (
              <>
                <Icon name={c.icon} className="text-3xl text-accent" />
                <span className="text-xs uppercase tracking-wide text-accent-2">{label}</span>
                <span className="break-words text-sm">{c.value}</span>
              </>
            )
            const cls = `${card} flex flex-col items-center gap-2 p-7 text-center transition hover:-translate-y-1.5 hover:border-accent-2`
            return c.href ? (
              <Reveal key={i} as="a" className={cls}>
                <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener" className="contents">
                  {inner}
                </a>
              </Reveal>
            ) : (
              <Reveal key={i} className={cls}>
                {inner}
              </Reveal>
            )
          })}
        </div>
      </Section>

      {/* footer */}
      <footer className="border-t border-slate-200 px-5 py-10 text-center text-slate-500 dark:border-white/10 dark:text-slate-400">
        <p>© {new Date().getFullYear()} Abdul Aziz — Senior Software Engineer</p>
        <p className="mt-1.5 text-sm opacity-80">{L(ui.footerNote, lang)}</p>
      </footer>
    </div>
  )
}

/* ---------- sub components ---------- */
function Section({ id, tag, title, children, center }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 md:px-12 md:py-28 lg:px-20">
      <Reveal className={`mb-12 ${center ? 'text-center' : ''}`}>
        <span className="text-sm font-semibold tracking-widest text-accent-2">{tag}</span>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  )
}

function FocusBar({ label, value }) {
  const ref = useRef(null)
  const [w, setW] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setW(value)
          obs.unobserve(el)
        }
      },
      { threshold: 0.3 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [value])
  return (
    <div ref={ref} className="mb-4 last:mb-0">
      <span className="mb-1.5 block text-sm text-slate-500 dark:text-slate-400">{label}</span>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2 transition-[width] duration-1000 ease-out"
          style={{ width: `${w}%` }}
        />
      </div>
    </div>
  )
}
