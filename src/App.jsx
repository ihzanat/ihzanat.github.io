import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useInView, animate } from 'framer-motion'
import { profile, services, projects, stack, stats, subjects } from './data.js'
import Icon from './icons.jsx'

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

/* Rotating typed role */
function Typed({ words }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    const t = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, text.length + 1))
        if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1100)
      } else {
        setText(word.slice(0, text.length - 1))
        if (text.length - 1 === 0) { setDel(false); setI(i + 1) }
      }
    }, del ? 35 : 75)
    return () => clearTimeout(t)
  }, [text, del, i, words])
  return <span className="typed">{text}<i className="caret" /></span>
}

function Counter({ n, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (inView) { const c = animate(0, n, { duration: 1.6, onUpdate: (x) => setV(Math.round(x)) }); return () => c.stop() }
  }, [inView, n])
  return <span ref={ref}>{v}{suffix}</span>
}

/* Card with pointer-tracked glow + tilt */
function Glow({ as: Tag = 'div', className = '', children, ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - r.left, y = e.clientY - r.top
    e.currentTarget.style.setProperty('--mx', `${x}px`)
    e.currentTarget.style.setProperty('--my', `${y}px`)
    e.currentTarget.style.setProperty('--rx', `${((y / r.height) - 0.5) * -6}deg`)
    e.currentTarget.style.setProperty('--ry', `${((x / r.width) - 0.5) * 6}deg`)
  }
  const onLeave = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }
  return <Tag className={`glow ${className}`} onMouseMove={onMove} onMouseLeave={onLeave} {...rest}>{children}</Tag>
}

function Nav() {
  const links = ['about', 'services', 'work', 'contact']
  return (
    <header className="nav">
      <a href="#top" className="logo">ihsan<span>.</span></a>
      <nav>{links.map((l) => <a key={l} href={`#${l}`}>{l}</a>)}</nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <motion.p className="eyebrow mono" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>Hi there, I'm</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
        {profile.name}
      </motion.h1>
      <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}><Typed words={profile.roles} /></motion.h2>
      <motion.p className="lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>{profile.tagline}</motion.p>
      <motion.div className="cta" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
        <a className="btn primary" href="#work">See my work <Icon name="arrow" size={18} /></a>
        <a className="btn" href="#contact">Hire me</a>
      </motion.div>
      <div className="scroll-hint mono">scroll</div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section about">
      <motion.div className="photo-wrap" {...reveal}>
        <div className="photo-ring" />
        <img src="./ihsan-2026.jpg" alt={profile.name} loading="lazy" />
      </motion.div>
      <div>
        <motion.h3 className="title" {...reveal}>About me</motion.h3>
        {profile.about.map((p, i) => <motion.p key={i} className="muted" {...reveal} transition={{ ...reveal.transition, delay: 0.1 * (i + 1) }}>{p}</motion.p>)}
        <motion.div className="stats" {...reveal}>
          {stats.map((s) => <div key={s.label}><b><Counter n={s.n} suffix={s.suffix} /></b><span>{s.label}</span></div>)}
        </motion.div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="section">
      <motion.h3 className="title" {...reveal}>What I do</motion.h3>
      <motion.p className="muted sub" {...reveal}>End to end: from first idea to a live, maintained product.</motion.p>
      <div className="grid">
        {services.map((s, i) => (
          <motion.div key={s.title} {...reveal} transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }}>
            <Glow className="card">
              <div className="ico"><Icon name={s.icon} /></div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </Glow>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Marquee() {
  const items = [...stack, ...stack]
  return (
    <div className="marquee" aria-label="Tech stack">
      <div className="track">{items.map((t, i) => <span key={i}>{t}</span>)}</div>
    </div>
  )
}

function Work() {
  const cats = ['All', ...new Set(projects.map((p) => p.cat))]
  const [cat, setCat] = useState('All')
  const list = projects.filter((p) => cat === 'All' || p.cat === cat)
  return (
    <section id="work" className="section">
      <motion.h3 className="title" {...reveal}>Recent work</motion.h3>
      <motion.div className="filters" {...reveal}>
        {cats.map((c) => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}
      </motion.div>
      <motion.div layout className="grid">
        {list.map((p) => (
          <motion.div layout key={p.title} className={p.feature ? 'wide' : ''} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}>
            <Glow as={p.link ? 'a' : 'div'} className="card project" {...(p.link ? { href: p.link, target: '_blank', rel: 'noreferrer' } : {})}>
              <span className="kind mono">{p.kind}</span>
              <h4>{p.title} {p.link && <Icon name="arrow" size={18} />}</h4>
              <p>{p.text}</p>
              {p.modules && <div className="modules">{p.modules.map((m) => <b key={m}>{m}</b>)}</div>}
              <div className="tags">{p.tags.map((t) => <em key={t}>{t}</em>)}</div>
            </Glow>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

function Contact() {
  const [state, setState] = useState({ status: 'idle', msg: '' })
  const submit = async (e) => {
    e.preventDefault()
    const f = e.currentTarget
    const d = new FormData(f)
    setState({ status: 'sending', msg: '' })
    // Same payload shape as the previous site (values JSON-encoded).
    const body = new URLSearchParams()
    ;['name', 'email', 'subject', 'message'].forEach((k) => body.set(k, JSON.stringify(d.get(k))))
    try {
      const r = await fetch(profile.contactEndpoint, { method: 'POST', body })
      const j = await r.json().catch(() => ({}))
      if (j.code === 200 || r.ok) { setState({ status: 'ok', msg: j.message || 'Thanks! I will get back to you soon.' }); f.reset() }
      else setState({ status: 'err', msg: j.message || 'Something went wrong. Please try again.' })
    } catch {
      setState({ status: 'err', msg: 'Could not send. Please try again or reach me on LinkedIn.' })
    }
  }
  return (
    <section id="contact" className="section contact">
      <motion.h3 className="title" {...reveal}>Let's build something</motion.h3>
      <motion.p className="muted sub" {...reveal}>Tell me what you need and I will reply with a plan.</motion.p>
      <motion.div className="direct" {...reveal}>
        {profile.whatsapp.map((w) => (
          <a key={w.num} className="btn" href={`https://wa.me/${w.num}`} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={20} /> WhatsApp {w.label}</a>
        ))}
        <a className="btn" href={`mailto:${profile.email}`}><Icon name="mail" size={20} /> {profile.email}</a>
      </motion.div>
      <motion.form className="form" onSubmit={submit} {...reveal}>
        <div className="row">
          <input name="name" placeholder="Name" required />
          <input name="email" type="email" placeholder="Email" required />
        </div>
        <select name="subject" required defaultValue="">
          <option value="" disabled>Subject</option>
          {subjects.map((s) => <option key={s}>{s}</option>)}
        </select>
        <textarea name="message" rows="5" placeholder="Message" required />
        <button className="btn primary" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending…' : 'Send message'}</button>
        {state.msg && <p className={`note ${state.status}`} role="status">{state.msg}</p>}
      </motion.form>
      <div className="social">
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
        <a href={profile.x} target="_blank" rel="noreferrer" aria-label="X"><Icon name="x" /></a>
      </div>
    </section>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty('--px', `${e.clientX}px`)
      document.documentElement.style.setProperty('--py', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <>
      <motion.div className="progress" style={{ scaleX }} />
      <div className="bg" aria-hidden="true"><i /><i /><i /><b className="spot" /></div>
      <Nav />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Services />
        <Work />
        <Contact />
      </main>
      <footer>© {new Date().getFullYear()} {profile.name}.</footer>
    </>
  )
}
