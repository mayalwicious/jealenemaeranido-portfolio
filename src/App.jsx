import { useState, useEffect, useRef } from 'react'
import { Menu, X, Mail, Phone, MapPin, Check, Play, ImageIcon, FileText, Copy, ExternalLink, ChevronLeft, ChevronRight, Linkedin, Github, Monitor, Smartphone, Sun, Moon, Download, Server, Database, MessageSquare, ArrowRight, ArrowUp, Video, Compass, GraduationCap, FlaskConical, Send, ClipboardCheck, Award } from 'lucide-react'
import { profile as p, about, skills, learning, features, myRole, experience, education as edu, deansList, achievements, publication as pub } from './data.js'

const nav = ['About', 'Skills', 'Project', 'Research', 'Experience', 'Education', 'Contact']
const checks = ['Built a full-stack web and mobile capstone system', 'Led the team from UI/UX design to live defense', 'Published peer-reviewed research (ISO/IEC 25010)', 'Open to QA, web dev, software dev, or IT roles']

const roles = ['IT Student', 'Aspiring QA Engineer', 'Web Developer']
const learnIcons = {
  test: <FlaskConical size={16} aria-hidden="true" />,
  db: <Database size={16} aria-hidden="true" />,
  api: <Send size={16} aria-hidden="true" />,
  qa: <ClipboardCheck size={16} aria-hidden="true" />,
}
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Typing effect that cycles through roles
function Typer() {
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const [del, setDel] = useState(false)
  useEffect(() => {
    if (reduced()) { setN(roles[i].length); return }
    let t
    if (!del && n < roles[i].length) t = setTimeout(() => setN(n + 1), 65)
    else if (!del) t = setTimeout(() => setDel(true), 2000)
    else if (n > 0) t = setTimeout(() => setN(n - 1), 32)
    else { setDel(false); setI((i + 1) % roles.length) }
    return () => clearTimeout(t)
  }, [n, del, i])
  return (
    <p className="headline">
      <span className="sr">IT student, aspiring QA Engineer and web developer</span>
      <span aria-hidden="true">{roles[i].slice(0, n)}<b className="caret" /></span>
    </p>
  )
}

// Subtle drifting constellation particle network with gentle cursor interaction
function ConstellationBg({ theme }) {
  const ref = useRef(null)
  useEffect(() => {
    if (reduced()) return
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, raf
    const pts = []
    const pointer = { x: -999, y: -999, active: false }
    const fine = matchMedia('(pointer: fine)').matches
    const onMove = e => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true }
    const onLeave = () => { pointer.active = false }
    const resize = () => {
      w = canvas.width = innerWidth
      h = canvas.height = innerHeight
      const count = w < 700 ? 22 : 40
      pts.length = 0
      for (let i = 0; i < count; i++) {
        pts.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.24,
          vy: (Math.random() - 0.5) * 0.24,
          r: Math.random() * 1.5 + 1,
        })
      }
    }
    resize()
    addEventListener('resize', resize, { passive: true })
    if (fine) {
      addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('mouseleave', onLeave)
    }
    const dark = theme === 'dark'
    const dotColor = dark ? 'rgba(240,138,176,0.38)' : 'rgba(156,58,92,0.18)'
    const lineRgb = dark ? '240,138,176' : '156,58,92'
    const maxDist = 140
    const cursorDist = 165
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = dotColor
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]
        if (pointer.active) {
          const cx = pointer.x - a.x, cy = pointer.y - a.y
          const cd = Math.hypot(cx, cy)
          if (cd > 18 && cd < cursorDist) {
            const pull = (1 - cd / cursorDist) * 0.012
            a.x += cx * pull
            a.y += cy * pull
          }
          if (cd < cursorDist) {
            const alpha = (1 - cd / cursorDist) * (dark ? 0.22 : 0.12)
            ctx.strokeStyle = `rgba(${lineRgb},${alpha.toFixed(3)})`
            ctx.lineWidth = 0.9
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.stroke()
          }
        }
        a.x += a.vx; a.y += a.vy
        if (a.x < -10) a.x = w + 10
        if (a.x > w + 10) a.x = -10
        if (a.y < -10) a.y = h + 10
        if (a.y > h + 10) a.y = -10
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fill()
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * (dark ? 0.16 : 0.1)
            ctx.strokeStyle = `rgba(${lineRgb},${alpha.toFixed(3)})`
            ctx.lineWidth = 0.9
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
      if (fine) {
        removeEventListener('pointermove', onMove)
        document.removeEventListener('mouseleave', onLeave)
      }
    }
  }, [theme])
  return <canvas className="constellation" ref={ref} aria-hidden="true" />
}

// Smooth 3D perspective tilt + holographic glare for cards & hero portrait
function tiltMove(e, max = 7) {
  if (reduced() || !matchMedia('(pointer: fine)').matches) return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width
  const py = (e.clientY - r.top) / r.height
  const rx = (0.5 - py) * max * 2
  const ry = (px - 0.5) * max * 2
  el.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
  el.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
  el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
  el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
  el.classList.add('tilting')
}
function tiltLeave(e) {
  const el = e.currentTarget
  el.classList.remove('tilting')
  el.style.setProperty('--rx', '0deg')
  el.style.setProperty('--ry', '0deg')
}

// Subtle cursor spotlight + trailing ring (desktop & motion-enabled only)
function CursorEffect() {
  const glow = useRef(null)
  const ring = useRef(null)
  useEffect(() => {
    if (reduced() || !matchMedia('(pointer: fine)').matches) return
    let mx = -200, my = -200, rx = -200, ry = -200, raf
    const onMove = e => {
      mx = e.clientX; my = e.clientY
      if (glow.current) {
        glow.current.style.opacity = '1'
        glow.current.style.transform = `translate3d(${mx - 180}px, ${my - 180}px, 0)`
      }
      if (ring.current) ring.current.style.opacity = '1'
    }
    const onOver = e => {
      if (!ring.current) return
      ring.current.classList.toggle('hover', Boolean(e.target.closest('a, button, input, textarea, [role="button"]')))
    }
    const onLeave = () => {
      if (glow.current) glow.current.style.opacity = '0'
      if (ring.current) ring.current.style.opacity = '0'
    }
    const tick = () => {
      rx += (mx - rx) * 0.16
      ry += (my - ry) * 0.16
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerover', onOver)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])
  return (<>
    <div className="cursor-glow" ref={glow} aria-hidden="true" />
    <div className="cursor-ring" ref={ring} aria-hidden="true" />
  </>)
}

const Shot = ({ src, label, className = '', onZoom }) => (
  <div className={'shot ' + className}>
    {src
      ? (onZoom
        ? <button className="zoom" onClick={onZoom} aria-label={'Enlarge ' + label}><img src={src} alt={label} loading="lazy" /></button>
        : <img src={src} alt={label} />)
      : <span><ImageIcon aria-hidden="true" />{label}<small>Image coming soon</small></span>}
  </div>
)

// Full-screen image viewer
function Lightbox({ list, n, setN, label, onClose }) {
  useEffect(() => {
    const key = e => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setN((n + 1) % list.length)
      if (e.key === 'ArrowLeft') setN((n - 1 + list.length) % list.length)
    }
    addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [n, list.length])
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={label} onClick={onClose}>
      <img key={n} src={list[n]} alt={`${label} ${n + 1} of ${list.length}`} onClick={e => e.stopPropagation()} />
      <button className="lb-close" aria-label="Close" autoFocus onClick={onClose}><X /></button>
      {list.length > 1 && <>
        <button className="lb-prev" aria-label="Previous image" onClick={e => { e.stopPropagation(); setN((n - 1 + list.length) % list.length) }}><ChevronLeft /></button>
        <button className="lb-next" aria-label="Next image" onClick={e => { e.stopPropagation(); setN((n + 1) % list.length) }}><ChevronRight /></button>
        <p className="lb-count">{n + 1} / {list.length}</p>
      </>}
    </div>
  )
}
const Section = ({ id, title, children, className = '' }) => (
  <section id={id} className={className}><div className="wrap"><h2>{title}</h2>{children}</div></section>
)

function TestRun() {
  const [run, setRun] = useState(0)
  return (
    <div className="run">
      <div><strong>Why interview me?</strong>
        <button onClick={() => setRun(run + 1)}><Play size={14} />{run ? 'Run again' : 'Run the check'}</button></div>
      <ul key={run} aria-live="polite">
        {checks.map((c, i) => <li key={c} className={run ? 'pass' : 'check-enter'} style={{ '--i': i, animationDelay: run ? i * 0.22 + 's' : (0.55 + i * 0.1) + 's' }}>
          <i>{run > 0 && <Check size={13} />}</i>{c}</li>)}
      </ul>
    </div>
  )
}

function Project() {
  const [portalFilter, setPortalFilter] = useState('all')
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const [n, setN] = useState(0)
  const [zoom, setZoom] = useState(false)
  const visible = portalFilter === 'all'
    ? features
    : features
        .filter(f => {
          const tag = (f[3] || '').toLowerCase()
          return portalFilter === 'web' ? tag.includes('web') : tag.includes('mobile')
        })
        .sort((a, b) => {
          const first = portalFilter === 'mobile' ? 'mobile · user portal' : 'web · admin portal'
          return ((b[3] || '').toLowerCase() === first) - ((a[3] || '').toLowerCase() === first)
        })
  const safeActive = active < visible.length ? active : 0
  const [title, text, imgs, portal] = visible[safeActive]
  const list = [].concat(imgs || []).filter(Boolean) // one file name or a list of them
  const isMobile = portalFilter === 'mobile' || (portal || '').toLowerCase() === 'mobile · user portal'
  const pickPortal = key => {
    setPortalFilter(prev => prev === key ? 'all' : key)
    setActive(0)
    setN(0)
  }
  return (
    <Section id="project" title="FurEver Paw Care" className="dark project-bg">
      <div className="ambient-orbs" aria-hidden="true"><span /><span /></div>
      <p className="lead">A Web and Mobile-Based Veterinary Clinic Management System with Pet Monitoring, Real-Time Telemedicine and SMS Integration.</p>
      <p>Our team’s capstone for Balingasag Dog and Cat Pet’s Clinic in Misamis Oriental, built with two dedicated portals to improve clinic operations and give pet owners convenient access to veterinary services.</p>
      <div className="portals">
        <button type="button" className="portal tilt-card" onPointerMove={e => tiltMove(e, 4)} onPointerLeave={tiltLeave} aria-pressed={portalFilter === 'web'} onClick={() => pickPortal('web')}>
          <Monitor aria-hidden="true" />
          <div>
            <h3>Web · Admin Portal</h3>
            <p>Used by clinic staff and administrators to manage operations, appointments, pet records, inventory, announcements, and SMS reminders.</p>
            <span className="portal-action">{portalFilter === 'web' ? 'Showing Web features · Click to show all' : 'Show Web features →'}</span>
          </div>
        </button>
        <button type="button" className="portal tilt-card" onPointerMove={e => tiltMove(e, 4)} onPointerLeave={tiltLeave} aria-pressed={portalFilter === 'mobile'} onClick={() => pickPortal('mobile')}>
          <Smartphone aria-hidden="true" />
          <div>
            <h3>Mobile App · User Portal</h3>
            <p>Used by pet owners to book visits, monitor their pets, join telemedicine consultations, and view clinic updates and tutorials.</p>
            <span className="portal-action">{portalFilter === 'mobile' ? 'Showing Mobile features · Click to show all' : 'Show Mobile features →'}</span>
          </div>
        </button>
      </div>
      <div className="explorer">
        <div className="tabs">{visible.map((f, i) =>
          <button key={f[0]} aria-pressed={i === safeActive} onClick={() => { setActive(i); setN(0) }}>{f[0]}</button>)}</div>
        <div key={title + '-' + isMobile} className="fade">
          {isMobile ? (
            <div className="phone-stage">
              <div className="phone-frame">
                <div className="phone-notch" aria-hidden="true" />
                <div className="phone-screen">
                  <Shot src={list[n]} label={title + ' screenshot'} onZoom={() => setZoom(true)} />
                </div>
                <div className="phone-bar" aria-hidden="true" />
              </div>
            </div>
          ) : (
            <Shot src={list[n]} label={title + ' screenshot'} onZoom={() => setZoom(true)} />
          )}
          {list.length > 1 && <div className={isMobile ? 'thumbs thumbs-center' : 'thumbs'}>{list.map((s, i) =>
            <button key={s} aria-label={`Show screenshot ${i + 1}`} aria-pressed={i === n} onClick={() => setN(i)}><img src={s} alt="" loading="lazy" /></button>)}</div>}
          {portal && <p className="portal-tag">{portal}</p>}
          <p aria-live="polite">{text}</p>
        </div>
      </div>
      {zoom && list.length > 0 && <Lightbox list={list} n={n} setN={setN} label={title} onClose={() => setZoom(false)} />}
      <div className="arch">
        <h3>System architecture &amp; tech flow</h3>
        <div className="arch-flow">
          <div className="arch-col">
            <div className="arch-node"><Monitor size={18} aria-hidden="true" /><div><strong>Web Admin Portal</strong><span>React</span></div></div>
            <div className="arch-node"><Smartphone size={18} aria-hidden="true" /><div><strong>Mobile User Portal</strong><span>Expo Go</span></div></div>
          </div>
          <div className="arch-arrow" aria-hidden="true"><ArrowRight size={20} /><span>REST API</span></div>
          <div className="arch-node arch-core"><Server size={18} aria-hidden="true" /><div><strong>Backend Server</strong><span>Node.js · Express.js</span></div></div>
          <div className="arch-arrow" aria-hidden="true"><ArrowRight size={20} /><span>Queries / Alerts</span></div>
          <div className="arch-col">
            <div className="arch-node"><Database size={18} aria-hidden="true" /><div><strong>Supabase (PostgreSQL)</strong><span>Records, appointments &amp; stock</span></div></div>
            <div className="arch-node"><MessageSquare size={18} aria-hidden="true" /><div><strong>SMS API</strong><span>Automated text reminders</span></div></div>
          </div>
        </div>
      </div>
      <div className="demo-video">
        <div className="demo-video-head"><Video size={18} aria-hidden="true" /><h3>System demo video</h3></div>
        {p.demoVideo ? (
          /^https?:\/\//.test(p.demoVideo)
            ? <p><a className="btn live" href={p.demoVideo} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Watch demo video</a></p>
            : <video controls preload="metadata" src={p.demoVideo}>Your browser does not support video playback.</video>
        ) : (
          <div className="demo-placeholder">
            <Play size={22} aria-hidden="true" />
            <p><strong>Demo video coming soon</strong><span>Walkthrough of both the Web Admin Portal and Mobile User Portal.</span></p>
          </div>
        )}
      </div>
      <ul className="tags">{['React', 'Node.js', 'Express.js', 'Supabase', 'PostgreSQL', 'JavaScript', 'Expo Go', 'Figma', 'SMS API'].map(t => <li key={t}>{t}</li>)}</ul>
      <div className="actions">
        <button className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide my role' : 'View my role'}</button>
        {p.demo && <a className="btn live" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Visit web admin portal</a>}
        {p.repo && <a className="btn ghost" href={p.repo} target="_blank" rel="noreferrer">GitHub repository</a>}
      </div>
      {open && <div className="role"><h3>My personal contributions</h3>
        <ul>{myRole.map(r => <li key={r}>{r}</li>)}</ul>
        <p>The finished capstone is a collaborative team project. The list above covers my part in it.</p></div>}
    </Section>
  )
}

function Research() {
  const [copied, setCopied] = useState(false)
  const doiUrl = pub.doi ? 'https://doi.org/' + pub.doi : ''
  const url = pub.link || doiUrl
  const citation = [pub.authors.join(', '), pub.year && `(${pub.year})`, pub.title + '.', pub.venue && pub.venue + '.', doiUrl || pub.link]
    .filter(Boolean).join(' ')
  async function copy() {
    try { await navigator.clipboard.writeText(citation); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch {}
  }
  return (
    <Section id="research" title="Published research">
      <div className="paper tilt-card" onPointerMove={e => tiltMove(e, 3.5)} onPointerLeave={tiltLeave}>
        <FileText className="paper-icon" aria-hidden="true" />
        <div>
          {(pub.venue || pub.year) && <p className="venue">{[pub.venue, pub.year].filter(Boolean).join(' · ')}</p>}
          <h3>{pub.title}</h3>
          <p className="authors">{pub.authors.map((a, i) => <span key={a}>{i > 0 && ', '}{a.includes('Jealene') ? <strong>{a}</strong> : a}</span>)}</p>
          {pub.doi && (
            <p className="paper-doi">
              <span>DOI</span>
              <a href={doiUrl} target="_blank" rel="noreferrer">{pub.doi} <ExternalLink size={14} aria-hidden="true" /></a>
            </p>
          )}
          {pub.summary && <p>{pub.summary}</p>}
          <div className="actions">
            {url && <a className="btn" href={url} target="_blank" rel="noreferrer"><ExternalLink size={16} aria-hidden="true" /> Read publication</a>}
            {pub.academiaLink && pub.academiaLink !== url && <a className="btn ghost" href={pub.academiaLink} target="_blank" rel="noreferrer"><ExternalLink size={16} aria-hidden="true" /> Academia.edu</a>}
            <button className="btn ghost" onClick={copy}><Copy size={16} /> {copied ? 'Citation copied' : 'Copy citation'}</button>
          </div>
          <p role="status" className="sr">{copied ? 'Citation copied to clipboard' : ''}</p>
        </div>
      </div>
    </Section>
  )
}

function PhotoGallery({ id, title, subtitle, items, label }) {
  const [zoom, setZoom] = useState(null)
  if (!items.length) return null
  const imgs = items.map(a => a.image).filter(Boolean)
  return (
    <Section id={id} title={title}>
      {subtitle && <p className="gallery-sub">{subtitle}</p>}
      <div className="achieve-grid">
        {items.map((a, i) => (
          <figure key={a.title + i} className="achieve-card tilt-card" onPointerMove={e => tiltMove(e, 4)} onPointerLeave={tiltLeave}>
            {a.image && (
              <button type="button" className="achieve-img" onClick={() => setZoom(imgs.indexOf(a.image))} aria-label={'Enlarge ' + a.title}>
                <img src={a.image} alt={a.title} loading="lazy" />
              </button>
            )}
            <figcaption>
              {(a.org || a.year) && <span className="achieve-meta">{[a.org, a.year].filter(Boolean).join(' · ')}</span>}
              <h3>{a.title}</h3>
              {a.note && <p>{a.note}</p>}
            </figcaption>
          </figure>
        ))}
      </div>
      {zoom !== null && imgs.length > 0 && <Lightbox list={imgs} n={zoom} setN={setZoom} label={label} onClose={() => setZoom(null)} />}
    </Section>
  )
}

function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      const t = document.createElement('textarea')
      t.value = email
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      t.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="email-row">
      <a href={'mailto:' + email}><Mail />{email}</a>
      <button type="button" className={copied ? 'copy-btn copied' : 'copy-btn'} onClick={copy} aria-label="Copy email address">
        {copied ? <Check size={14} /> : <Copy size={14} />}
        <span>{copied ? 'Copied!' : 'Copy'}</span>
      </button>
      <span role="status" className="sr">{copied ? 'Email copied to clipboard' : ''}</span>
    </div>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('')
  async function send(e) {
    e.preventDefault()
    const form = e.target
    const d = Object.fromEntries(new FormData(form))
    if (!p.formEndpoint) {
      location.href = `mailto:${p.email}?subject=${encodeURIComponent('Portfolio message from ' + d.name)}&body=${encodeURIComponent(d.message + '\n\n' + d.name + '\n' + d.email)}`
      return setStatus('Your email app should open. Press send there to deliver the message.')
    }
    setStatus('Sending…')
    try {
      const r = await fetch(p.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      if (!r.ok) throw new Error()
      form.reset(); setStatus('Message sent.')
    } catch { setStatus('Message not sent. Please email me directly instead.') }
  }
  return (
    <form onSubmit={send}>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Message<textarea name="message" rows="4" required /></label>
      <button className="btn">{p.formEndpoint ? 'Send message' : 'Write email'}</button>
      <p role="status">{status}</p>
    </form>
  )
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return localStorage.getItem('theme-v2') || 'dark'
  })
  const bar = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme-v2', theme)
  }, [theme])

  // Scroll progress bar, header shadow, back-to-top, and subtle hero parallax
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`
      setScrolled(scrollY > 10)
      setShowTop(scrollY > 400)
      if (!reduced()) {
        document.documentElement.style.setProperty('--scroll', `${Math.min(scrollY, 900)}px`)
      }
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the menu link of the section on screen
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('main section[id]').forEach(s => io.observe(s))
    return () => io.disconnect()
  }, [])

  // Give each section its own unique scroll animation (replays every scroll up or down)
  useEffect(() => {
    if (reduced()) return
    const assign = (selector, cls) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : i
        el.style.setProperty('--d', Math.min(sib, 5))
        el.classList.add('reveal', typeof cls === 'function' ? cls(sib) : cls)
      })
    }

    assign('main section h2', 'reveal-blur')
    assign('main section .gallery-sub', 'reveal-up')
    assign('#about .about-top > *', i => (i % 2 === 0 ? 'reveal-left' : 'reveal-right'))
    assign('#about .about-stats li', 'reveal-pop')
    assign('#about .about-approach h3', 'reveal-up')
    assign('#about .about-pillars li', 'reveal-up')
    assign('#skills dl > div', 'reveal-up')
    assign('#skills .learning', 'reveal-up')
    assign('#skills .learning-grid li', 'reveal-up')
    assign('#project .portals .portal', i => (i % 2 === 0 ? 'reveal-left' : 'reveal-right'))
    assign('#project .explorer', 'reveal-zoom')
    assign('#project .arch, #project .demo-video', 'reveal-flip-x')
    assign('#research .paper', 'reveal-blur')
    assign('#experience article', 'reveal-diagonal')
    assign('#education .edu-card, #education .edu-secondary', 'reveal-up')
    assign('#education .edu-milestones li', 'reveal-left')
    assign('#education .edu-focus', 'reveal-right')
    assign('#deans-list .achieve-card', 'reveal-flip-y')
    assign('#achievements .achieve-card', i => (i % 2 === 0 ? 'reveal-tilt-l' : 'reveal-tilt-r'))
    assign('#interests .interests li', 'reveal-sweep')
    assign('#contact .two > *', i => (i % 2 === 0 ? 'reveal-left' : 'reveal-right'))

    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(es => es.forEach(e => {
      e.target.classList.toggle('in', e.isIntersecting)
    }), { threshold: 0.05, rootMargin: '0px 0px -3% 0px' })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (<>
    <ConstellationBg theme={theme} />
    <CursorEffect />
    <div className="progress" ref={bar} aria-hidden="true" />
    <header className={scrolled ? 'scrolled' : ''}><div className="wrap">
      <a className="logo" href="#top">{p.name}</a>
      <div className="head-controls">
        <button className="theme-btn" type="button" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="toggle" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </div>
      <nav className={menu ? 'open' : ''}>{nav.map(n => <a key={n} href={'#' + n.toLowerCase()} className={active === n.toLowerCase() ? 'active' : ''} aria-current={active === n.toLowerCase() ? 'true' : undefined} onClick={() => setMenu(false)}>{n}</a>)}</nav>
    </div></header>
    <main id="top">
      <div className="wrap hero">
        <div>
          <h1>{p.name}</h1>
          <Typer />
          <p>I’m a fourth-year BSIT student with experience in web and mobile development, project leadership, and software testing. I enjoy building useful applications, solving technical problems, and continuously improving software quality.</p>
          <div className="hero-actions">
            <div className="actions">
              <a className="btn" href="#project">View my projects</a>
              <a className="btn ghost" href="#contact">Contact me</a>
            </div>
            <div className="actions actions-secondary">
              {p.resume
                ? <a className="btn ghost resume-btn" href={p.resume} download><Download size={16} /> Resume (PDF)</a>
                : <button type="button" className="btn ghost resume-btn soon" disabled title="Resume PDF coming soon"><Download size={16} /> Resume · coming soon</button>}
              {p.linkedin && <a className="icon-btn" href={p.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={20} /></a>}
              {p.github && <a className="icon-btn" href={p.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={20} /></a>}
            </div>
          </div>
        </div>
        <div className="side">
          <div className="portrait-wrap" onPointerMove={e => tiltMove(e, 8)} onPointerLeave={tiltLeave}>
            <Shot src={p.photo} label={'Photo of ' + p.name} className="portrait" />
            <div className="holo-glare" aria-hidden="true" />
          </div>
          <TestRun />
        </div>
      </div>
      <Section id="about" title="About me">
        <div className="about-top">
          <div className="about-aside">
            <blockquote className="about-quote">
              <p className="lead">{about.quote}</p>
            </blockquote>
            <ul className="about-stats" aria-label="Academic and project highlights">
              {about.highlights.map(h => (
                <li key={h.label}>
                  <strong>{h.value}</strong>
                  <span>{h.label}</span>
                  <small>{h.detail}</small>
                </li>
              ))}
            </ul>
          </div>
          <div className="about-story">
            {about.paragraphs.map((text, i) => (
              <p key={i}>{i === 0 && <><strong>{about.leadName}</strong> </>}{text}</p>
            ))}
            <ul className="about-facts" aria-label="Quick facts">
              {about.facts.map(([k, v]) => (
                <li key={k}><span>{k}</span><strong>{v}</strong></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="about-approach">
          <h3>How I work &amp; collaborate</h3>
          <ol className="about-pillars">
            {about.pillars.map(item => (
              <li key={item.num} className="tilt-card" onPointerMove={e => tiltMove(e, 5)} onPointerLeave={tiltLeave}>
                <span className="pillar-num" aria-hidden="true">{item.num}</span>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>
      <Section id="skills" title="Technical skills">
        <dl>{skills.map(([g, list]) => <div key={g}><dt>{g}</dt><dd><ul className="tags">{list.map((s, idx) => <li key={s} style={{ '--t': idx }}>{s}</li>)}</ul></dd></div>)}</dl>
        <div className="learning">
          <div className="learning-head"><Compass size={18} aria-hidden="true" /><h3>Currently learning &amp; roadmap</h3></div>
          <ul className="learning-grid">
            {learning.map(([topic, note, icon]) => (
              <li key={topic} className="tilt-card" onPointerMove={e => tiltMove(e, 5)} onPointerLeave={tiltLeave}>
                <div className="learn-title">
                  {icon && <span className="learn-icon">{learnIcons[icon]}</span>}
                  <strong>{topic}</strong>
                </div>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Project />
      <Research />
      <Section id="experience" title="Project and academic experience">
        {experience.map(([role, where, text]) => <article key={role}><div><h3>{role}</h3><span>{where}</span></div><p>{text}</p></article>)}
      </Section>
      <Section id="education" title="Education" className="blush">
        <div className="edu-card">
          <div className="edu-head">
            <div className="edu-degree">
              <div className="edu-eyebrow">
                <GraduationCap size={18} aria-hidden="true" />
                <span>{edu.eyebrow}</span>
              </div>
              <h3>{edu.degree}</h3>
              <p className="edu-school">{edu.school}</p>
              <p className="edu-campus"><MapPin size={15} aria-hidden="true" />{edu.campus}</p>
            </div>
            <div className="edu-standing" aria-label="Academic standing">
              <strong>{edu.gpa}</strong>
              <span>{edu.gpaLabel}</span>
              <small>{edu.gpaNote}</small>
            </div>
          </div>
          <div className="edu-body">
            <div className="edu-milestones-col">
              <h4>Academic milestones</h4>
              <ol className="edu-milestones">
                {edu.milestones.map(m => (
                  <li key={m.title}>
                    <span className="edu-period">{m.period}</span>
                    <div>
                      <strong>{m.title}</strong>
                      <p>{m.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="edu-focus">
              <h4>Core academic focus</h4>
              <ul className="tags">
                {edu.focusAreas.map(area => <li key={area}>{area}</li>)}
              </ul>
              <div className="edu-links">
                <a href="#deans-list">View Dean&apos;s List awards <ArrowRight size={15} aria-hidden="true" /></a>
                <a href="#research">View published research <ArrowRight size={15} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </div>
        {edu.secondary && (
          <div className="edu-secondary">
            <div className="edu-sec-main">
              <span className="edu-eyebrow">{edu.secondary.eyebrow}</span>
              <h3>{edu.secondary.strand}</h3>
              <p className="edu-school">{edu.secondary.school}</p>
              <p className="edu-campus"><MapPin size={15} aria-hidden="true" />{edu.secondary.location}</p>
              {edu.secondary.honor && <p className="edu-honor"><Award size={15} aria-hidden="true" />{edu.secondary.honor}</p>}
            </div>
            <p className="edu-sec-note">{edu.secondary.note}</p>
          </div>
        )}
      </Section>
      <PhotoGallery
        id="deans-list"
        title="Dean's List Awards"
        subtitle="Consistently recognized for academic excellence at USTP Jasaan — Bachelor of Science in Information Technology."
        items={deansList}
        label="Dean's List award"
      />
      <PhotoGallery
        id="achievements"
        title="Certificates & Capstone Milestones"
        items={achievements}
        label="Certificate or milestone"
      />
      <Section id="interests" title="Career interests">
        <ul className="interests">{['Quality Assurance & Software Testing', 'Web & Mobile Development', 'Junior Software Development', 'UI/UX Design & Prototyping', 'IT Support & Systems Administration'].map(i => <li key={i}>{i}</li>)}</ul>
      </Section>
      <Section id="contact" title="Let’s connect about opportunities">
        <div className="two">
          <div className="contact">
            <CopyEmail email={p.email} />
            <a href={'tel:' + p.phone.replace(/\s/g, '')}><Phone />{p.phone}</a>
            <span><MapPin />Philippines</span>
            {p.linkedin && <a href={p.linkedin} target="_blank" rel="noreferrer"><Linkedin />LinkedIn profile</a>}
            {p.github && <a href={p.github} target="_blank" rel="noreferrer"><Github />GitHub profile</a>}
          </div>
          <ContactForm />
        </div>
      </Section>
    </main>
    <footer><div className="wrap">{p.name} · IT Student | Aspiring QA Engineer | Web Developer<br />© {new Date().getFullYear()} All rights reserved.<small className="footer-note">Built with React &amp; Vite · Tested for responsive layout and accessibility</small></div></footer>
    <button type="button" className={showTop ? 'to-top show' : 'to-top'} aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })}>
      <ArrowUp size={20} />
    </button>
  </>)
}
