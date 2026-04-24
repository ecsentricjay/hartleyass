'use client'

import { useState, useEffect } from 'react'

// ─── IMAGES ───────────────────────────────────────────────────────────────────
const IMG = {
  hero:     'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1800&q=85',
  office1:  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80',
  office2:  'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=900&q=80',
  lawyer1:  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80',
  lawyer2:  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
  lawyer3:  'https://images.unsplash.com/photo-1556157382-97eda2f9e2bf?w=600&q=80',
  contract: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80',
  books:    'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&q=80',
  handshake:'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80',
  building: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80',
}

// ─── DATA ─────────────────────────────────────────────────────────────────────
const PRACTICE_AREAS = [
  { icon: '🏠', title: 'Residential Property',   desc: 'Buying, selling, remortgaging and transfer of equity. Fixed-fee conveyancing with no hidden extras and regular progress updates.', tag: 'Most popular' },
  { icon: '👔', title: 'Employment Law',          desc: 'Unfair dismissal, redundancy, discrimination, TUPE transfers and settlement agreements. Acting for employees and employers.', tag: null },
  { icon: '👪', title: 'Family & Divorce',        desc: 'Divorce proceedings, financial settlements, child arrangements and cohabitation agreements. Sensitive, pragmatic advice.', tag: null },
  { icon: '📋', title: 'Wills & Probate',         desc: 'Drafting wills, lasting powers of attorney, estate administration and inheritance tax planning. Fixed fees available.', tag: 'Fixed fee' },
  { icon: '🏢', title: 'Commercial Property',     desc: 'Commercial leases, property purchases, development agreements and landlord & tenant disputes for businesses of all sizes.', tag: null },
  { icon: '⚖️', title: 'Dispute Resolution',      desc: 'Contract disputes, debt recovery, professional negligence and civil litigation. We explore all options before recommending court.', tag: null },
]

const TEAM = [
  { name: 'Richard Hartley',   role: 'Senior Partner',          spec: 'Commercial Property & Dispute Resolution', img: IMG.lawyer1, called: 'Called to the Bar 1998' },
  { name: 'Diane Osei-Bonsu',  role: 'Partner',                 spec: 'Family Law & Employment',                  img: IMG.lawyer2, called: 'Solicitor since 2004'  },
  { name: 'Marcus Webb',       role: 'Associate Solicitor',     spec: 'Residential Property & Wills',            img: IMG.lawyer3, called: 'Solicitor since 2015'  },
]

const REVIEWS = [
  { name: 'Catherine L.',  matter: 'Residential Conveyancing', stars: 5, text: 'Hartley & Associates handled our house purchase professionally and transparently from start to finish. Richard kept us informed at every stage. We completed on time with no surprises.' },
  { name: 'Paul M.',       matter: 'Employment Law',           stars: 5, text: 'Diane represented me in an unfair dismissal claim. Her advice was clear, honest and realistic. We reached a settlement I was very happy with. Would not hesitate to recommend.' },
  { name: 'The Singh Family', matter: 'Wills & Probate',      stars: 5, text: 'Handled my late mother\'s estate with the utmost care and sensitivity. Marcus explained everything clearly and kept the process as straightforward as possible during a difficult time.' },
  { name: 'James R.',      matter: 'Commercial Property',      stars: 5, text: 'We\'ve used Hartley & Associates for three commercial property transactions. Always thorough, always on time, always fair on fees. Our firm\'s go-to solicitors.' },
]

const PROCESS = [
  { n: '01', title: 'Free Initial Consultation', desc: 'We offer a free 30-minute consultation — by phone, video or in person — to understand your matter and advise you on the best course of action.' },
  { n: '02', title: 'Clear Fee Estimate',        desc: 'Before we start, you\'ll receive a written estimate of costs. No unexpected bills. We agree the scope of work and fees upfront.' },
  { n: '03', title: 'Expert Legal Advice',       desc: 'Your dedicated solicitor handles your matter from instruction to resolution, keeping you informed at every key stage.' },
  { n: '04', title: 'Matter Resolved',           desc: 'We work to resolve your legal matter as efficiently as possible, always with your best outcome as the primary objective.' },
]

// ─── COLOURS ──────────────────────────────────────────────────────────────────
const C = {
  charcoal:  '#0f1117',
  charcoal2: '#161922',
  charcoal3: '#1d2230',
  dark:      '#242938',
  gold:      '#c9a84c',
  goldL:     '#d4b060',
  goldDim:   'rgba(201,168,76,0.15)',
  goldBorder:'rgba(201,168,76,0.25)',
  white:     '#ffffff',
  offwhite:  '#f8f7f4',
  paper:     '#f2efe9',
  ink:       '#1a1c22',
  muted:     '#7a8090',
  border:    '#2e3344',
  borderL:   '#e8e4dc',
  cream:     '#faf8f4',
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function Stars({ n }: { n: number }) {
  return (
    <span>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24"
          fill={i <= n ? C.gold : 'none'} stroke={C.gold} strokeWidth="2"
          style={{ display: 'inline', marginRight: 1 }}>
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </span>
  )
}

function GoldDivider() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '0 0 20px' }}>
      <div style={{ width: 32, height: 1, background: C.gold }} />
      <div style={{ width: 5, height: 5, borderRadius: '50%', background: C.gold }} />
    </div>
  )
}

// ─── TOP BAR ──────────────────────────────────────────────────────────────────
function TopBar() {
  return (
    <div style={{ background: C.charcoal2, borderBottom: `1px solid ${C.border}`, padding: '9px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
          {[['📞','0161 932 4400'],['✉️','enquiries@hartleylaw.co.uk'],['📍','Spinningfields, Manchester']].map(([ic, v]) => (
            <span key={v} style={{ fontFamily: 'sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.45)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 11 }}>{ic}</span>{v}
            </span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          {['SRA Regulated','Lexcel Accredited','Law Society Member'].map(t => (
            <span key={t} style={{ fontFamily: 'sans-serif', fontSize: 11, color: C.gold, letterSpacing: '0.08em' }}>✦ {t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ onContact }: { onContact: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [mOpen, setMOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = (id: string) => { setMOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  const links = [['home','Home'],['practice','Practice Areas'],['team','Our Team'],['process','Our Approach'],['reviews','Reviews'],['contact','Contact']]

  return (
    <nav style={{ position: 'fixed', top: 36, left: 0, right: 0, zIndex: 900, background: scrolled ? 'rgba(15,17,23,0.97)' : 'transparent', backdropFilter: scrolled ? 'blur(16px)' : 'none', borderBottom: scrolled ? `1px solid ${C.border}` : 'none', transition: 'all 0.4s ease' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>

        {/* Logo */}
        <div onClick={() => go('home')} style={{ cursor: 'pointer' }}>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 700, color: '#fff', letterSpacing: '0.04em', lineHeight: 1.1 }}>
            Hartley <span style={{ color: C.gold }}>&</span> Associates
          </div>
          <div style={{ fontFamily: 'sans-serif', fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>Solicitors · Manchester</div>
        </div>

        <div className="ha-desktop-nav" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {links.map(([id, label]) => (
            <button key={id} onClick={() => go(id)}
              style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', fontSize: 13.5, cursor: 'pointer', letterSpacing: '0.04em', fontFamily: 'sans-serif', transition: 'color 0.2s', padding: 0 }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = C.gold }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.6)' }}
            >{label}</button>
          ))}
          <button onClick={onContact}
            style={{ background: 'transparent', border: `1px solid ${C.gold}`, color: C.gold, padding: '10px 24px', borderRadius: 2, fontSize: 13, fontWeight: 600, cursor: 'pointer', letterSpacing: '0.08em', fontFamily: 'sans-serif', transition: 'all 0.2s', textTransform: 'uppercase' }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = C.gold; el.style.color = C.charcoal }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'transparent'; el.style.color = C.gold }}
          >Free Consultation</button>
        </div>

        <button onClick={() => setMOpen(o => !o)} className="ha-hamburger"
          style={{ display: 'none', background: 'none', border: 'none', color: '#fff', fontSize: 26, cursor: 'pointer' }}>
          {mOpen ? '✕' : '☰'}
        </button>
      </div>

      {mOpen && (
        <div style={{ background: C.charcoal2, borderTop: `1px solid ${C.border}`, padding: '16px 32px 28px' }}>
          {links.map(([id, label]) => (
            <button key={id} onClick={() => go(id)}
              style={{ display: 'block', background: 'none', border: 'none', color: 'rgba(255,255,255,0.75)', fontSize: 16, cursor: 'pointer', padding: '12px 0', width: '100%', textAlign: 'left', borderBottom: `1px solid ${C.border}`, fontFamily: 'sans-serif' }}>{label}</button>
          ))}
          <button onClick={onContact} style={{ marginTop: 16, width: '100%', background: C.gold, border: 'none', color: C.charcoal, padding: '13px', borderRadius: 2, fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'sans-serif', letterSpacing: '0.06em' }}>Free Consultation</button>
        </div>
      )}
      <style>{`.ha-desktop-nav{display:flex} @media(max-width:960px){.ha-desktop-nav{display:none!important}.ha-hamburger{display:block!important}}`}</style>
    </nav>
  )
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero({ onContact }: { onContact: () => void }) {
  return (
    <section id="home" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', paddingTop: 36 }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${IMG.hero})`, backgroundSize: 'cover', backgroundPosition: 'center 30%' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(105deg, rgba(15,17,23,0.97) 0%, rgba(15,17,23,0.88) 50%, rgba(15,17,23,0.55) 100%)' }} />
      {/* Gold vertical accent */}
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: `linear-gradient(to bottom, transparent, ${C.gold}, transparent)` }} />

      <div style={{ position: 'relative', maxWidth: 1200, margin: '0 auto', padding: '120px 32px 80px', width: '100%' }}>
        <div style={{ maxWidth: 680 }}>
          <GoldDivider />
          <div style={{ fontFamily: 'sans-serif', fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: C.gold, marginBottom: 24 }}>
            Solicitors &amp; Legal Advisers · Manchester
          </div>

          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(46px,7vw,88px)', fontWeight: 700, color: '#fff', lineHeight: 1.02, marginBottom: 28, letterSpacing: '-0.01em' }}>
            Legal Excellence.<br />
            <span style={{ fontStyle: 'italic', color: C.gold }}>Principled Advice.</span>
          </h1>

          <p style={{ fontFamily: 'sans-serif', fontSize: 'clamp(15px,1.8vw,18px)', color: 'rgba(255,255,255,0.6)', lineHeight: 1.85, marginBottom: 44, maxWidth: 520, fontWeight: 300 }}>
            Hartley &amp; Associates provides expert legal services to individuals and businesses across Greater Manchester. Straightforward advice, transparent fees, and outcomes that protect what matters to you.
          </p>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 60 }}>
            <button onClick={onContact}
              style={{ background: C.gold, border: 'none', color: C.charcoal, padding: '15px 36px', borderRadius: 2, fontSize: 14, fontWeight: 800, cursor: 'pointer', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'sans-serif', transition: 'background 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = C.goldL }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = C.gold }}
            >Free Consultation</button>
            <a href="tel:01619324400"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid rgba(255,255,255,0.25)', color: '#fff', padding: '15px 32px', borderRadius: 2, fontSize: 14, fontWeight: 600, textDecoration: 'none', fontFamily: 'sans-serif', letterSpacing: '0.04em', transition: 'border-color 0.2s' }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = C.gold; el.style.color = C.gold }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(255,255,255,0.25)'; el.style.color = '#fff' }}
            >📞 0161 932 4400</a>
          </div>

          {/* Credentials row */}
          <div style={{ display: 'flex', gap: 0, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 32, flexWrap: 'wrap' }}>
            {[['25+','Years combined experience'],['SRA','Regulated solicitors'],['Lexcel','Quality accredited'],['1,200+','Clients represented']].map(([n, l], i) => (
              <div key={l} style={{ paddingRight: 28, marginRight: 28, borderRight: i < 3 ? '1px solid rgba(255,255,255,0.08)' : 'none', marginBottom: 12 }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: C.gold, lineHeight: 1 }}>{n}</div>
                <div style={{ fontFamily: 'sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.09em', textTransform: 'uppercase', marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── PRACTICE AREAS ───────────────────────────────────────────────────────────
function PracticeAreas({ onContact }: { onContact: () => void }) {
  const [hover, setHover] = useState<number | null>(null)
  return (
    <section id="practice" style={{ background: C.offwhite, padding: '110px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 80, alignItems: 'start', marginBottom: 64 }} className="ha-2col">
          <div>
            <GoldDivider />
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(32px,4.5vw,56px)', fontWeight: 700, color: C.ink, lineHeight: 1.1, letterSpacing: '-0.01em', marginBottom: 20 }}>
              Practice<br /><span style={{ fontStyle: 'italic' }}>Areas</span>
            </h2>
            <p style={{ fontFamily: 'sans-serif', fontSize: 15, color: C.muted, lineHeight: 1.8, marginBottom: 28, fontWeight: 300 }}>
              We advise on a focused range of legal matters — doing a small number of things exceptionally well rather than spreading thinly.
            </p>
            <button onClick={onContact}
              style={{ background: C.ink, border: 'none', color: '#fff', padding: '13px 28px', borderRadius: 2, fontSize: 13, fontWeight: 600, cursor: 'pointer', letterSpacing: '0.07em', textTransform: 'uppercase', fontFamily: 'sans-serif', transition: 'background 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = C.dark }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = C.ink }}
            >Discuss Your Matter</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
            {PRACTICE_AREAS.map((a, i) => (
              <div key={a.title}
                style={{ background: hover === i ? C.ink : C.white, border: `1px solid ${hover === i ? C.ink : C.borderL}`, padding: '28px', transition: 'all 0.25s', cursor: 'default', position: 'relative' }}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              >
                {a.tag && (
                  <div style={{ position: 'absolute', top: 16, right: 16, background: hover === i ? C.goldDim : C.paper, border: `1px solid ${C.goldBorder}`, color: C.gold, fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 10px', borderRadius: 2, fontFamily: 'sans-serif' }}>{a.tag}</div>
                )}
                <div style={{ fontSize: 26, marginBottom: 12 }}>{a.icon}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 21, fontWeight: 700, color: hover === i ? '#fff' : C.ink, marginBottom: 10, lineHeight: 1.2 }}>{a.title}</h3>
                <p style={{ fontFamily: 'sans-serif', fontSize: 13.5, color: hover === i ? 'rgba(255,255,255,0.6)' : C.muted, lineHeight: 1.7, margin: '0 0 18px', fontWeight: 300 }}>{a.desc}</p>
                <button onClick={onContact}
                  style={{ background: 'transparent', border: `1px solid ${hover === i ? C.goldBorder : C.borderL}`, color: hover === i ? C.gold : C.muted, padding: '8px 18px', borderRadius: 2, fontSize: 12, fontWeight: 600, cursor: 'pointer', letterSpacing: '0.07em', fontFamily: 'sans-serif', transition: 'all 0.2s', textTransform: 'uppercase' }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = C.gold; el.style.color = C.gold }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = hover === i ? C.goldBorder : C.borderL; el.style.color = hover === i ? C.gold : C.muted }}
                >Enquire →</button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:860px){.ha-2col{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}

// ─── TEAM ─────────────────────────────────────────────────────────────────────
function Team({ onContact }: { onContact: () => void }) {
  return (
    <section id="team" style={{ background: C.charcoal, padding: '110px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <GoldDivider />
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(32px,5vw,58px)', fontWeight: 700, color: '#fff', letterSpacing: '-0.01em', lineHeight: 1.05, marginBottom: 14 }}>
            The People Behind the Practice
          </h2>
          <p style={{ fontFamily: 'sans-serif', fontSize: 15.5, color: 'rgba(255,255,255,0.45)', maxWidth: 480, margin: '0 auto', lineHeight: 1.8, fontWeight: 300 }}>
            Senior solicitors with decades of combined experience — you will always deal directly with a qualified lawyer, never a paralegal.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="ha-team-grid">
          {TEAM.map(m => (
            <div key={m.name} style={{ background: C.charcoal2, border: `1px solid ${C.border}`, borderRadius: 4, overflow: 'hidden', transition: 'border-color 0.25s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = C.goldBorder }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = C.border }}
            >
              <div style={{ height: 280, overflow: 'hidden', position: 'relative' }}>
                <img src={m.img} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', transition: 'transform 0.5s', filter: 'grayscale(20%)' }}
                  onMouseEnter={e => { (e.target as HTMLElement).style.transform = 'scale(1.04)' }}
                  onMouseLeave={e => { (e.target as HTMLElement).style.transform = 'scale(1)' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,17,23,0.7) 0%, transparent 50%)' }} />
              </div>
              <div style={{ padding: '24px' }}>
                <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 3 }}>{m.name}</div>
                <div style={{ fontFamily: 'sans-serif', fontSize: 12, color: C.gold, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>{m.role}</div>
                <div style={{ fontFamily: 'sans-serif', fontSize: 13.5, color: 'rgba(255,255,255,0.55)', marginBottom: 6, fontWeight: 300 }}>{m.spec}</div>
                <div style={{ fontFamily: 'sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.3)', borderTop: `1px solid ${C.border}`, paddingTop: 10, marginTop: 10 }}>{m.called}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 52 }}>
          <button onClick={onContact}
            style={{ background: 'transparent', border: `1px solid ${C.gold}`, color: C.gold, padding: '14px 36px', borderRadius: 2, fontSize: 13, fontWeight: 600, cursor: 'pointer', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'sans-serif', transition: 'all 0.2s' }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = C.gold; el.style.color = C.charcoal }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'transparent'; el.style.color = C.gold }}
          >Speak to Our Team</button>
        </div>
      </div>
      <style>{`@media(max-width:860px){.ha-team-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}

// ─── APPROACH ─────────────────────────────────────────────────────────────────
function Approach({ onContact }: { onContact: () => void }) {
  return (
    <section id="process" style={{ background: C.offwhite, padding: '110px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 100, alignItems: 'center' }} className="ha-approach-grid">
          <div>
            <GoldDivider />
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(30px,4.5vw,54px)', fontWeight: 700, color: C.ink, lineHeight: 1.1, marginBottom: 24, letterSpacing: '-0.01em' }}>
              Our Approach to<br /><span style={{ fontStyle: 'italic', color: C.charcoal }}>Legal Matters</span>
            </h2>
            <p style={{ fontFamily: 'sans-serif', fontSize: 15, color: C.muted, lineHeight: 1.85, marginBottom: 20, fontWeight: 300 }}>
              We believe good legal advice starts with listening. Before we advise on strategy, we take time to understand what matters most to you — not just the legal facts.
            </p>
            <p style={{ fontFamily: 'sans-serif', fontSize: 15, color: C.muted, lineHeight: 1.85, marginBottom: 36, fontWeight: 300 }}>
              Every client receives a dedicated solicitor, a clear written estimate of costs, and regular updates throughout. We do not hand matters to junior staff or hide fees in the small print.
            </p>
            <button onClick={onContact}
              style={{ background: C.ink, border: 'none', color: '#fff', padding: '14px 32px', borderRadius: 2, fontSize: 13, fontWeight: 600, cursor: 'pointer', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'sans-serif', transition: 'background 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = C.dark }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = C.ink }}
            >Book a Free Consultation</button>
          </div>

          <div>
            {PROCESS.map((p, i) => (
              <div key={p.n} style={{ display: 'flex', gap: 24, marginBottom: i < PROCESS.length - 1 ? 0 : 0, position: 'relative' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 2, background: C.ink, border: `1px solid ${C.borderL}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 16, fontWeight: 700, color: C.gold }}>{p.n}</span>
                  </div>
                  {i < PROCESS.length - 1 && <div style={{ width: 1, flex: 1, background: C.borderL, minHeight: 32, margin: '4px 0' }} />}
                </div>
                <div style={{ paddingBottom: i < PROCESS.length - 1 ? 32 : 0 }}>
                  <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, fontWeight: 700, color: C.ink, marginBottom: 8, marginTop: 10 }}>{p.title}</div>
                  <p style={{ fontFamily: 'sans-serif', fontSize: 14, color: C.muted, lineHeight: 1.7, margin: 0, fontWeight: 300 }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:860px){.ha-approach-grid{grid-template-columns:1fr!important;gap:56px!important}}`}</style>
    </section>
  )
}

// ─── REVIEWS ──────────────────────────────────────────────────────────────────
function Reviews() {
  return (
    <section id="reviews" style={{ background: C.charcoal2, padding: '110px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56, flexWrap: 'wrap', gap: 20 }}>
          <div>
            <GoldDivider />
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(32px,5vw,56px)', fontWeight: 700, color: '#fff', letterSpacing: '-0.01em', lineHeight: 1.05 }}>
              Client Testimonials
            </h2>
          </div>
          <div style={{ textAlign: 'right' }}>
            <Stars n={5} />
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 32, fontWeight: 700, color: '#fff', marginTop: 4 }}>4.9<span style={{ fontSize: 18, color: 'rgba(255,255,255,0.4)' }}>/5</span></div>
            <div style={{ fontFamily: 'sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>162 verified Google reviews</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 2 }}>
          {REVIEWS.map(r => (
            <div key={r.name}
              style={{ background: C.charcoal3, border: `1px solid ${C.border}`, padding: '28px', transition: 'border-color 0.25s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = C.goldBorder }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = C.border }}
            >
              <div style={{ fontFamily: 'sans-serif', fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.gold, marginBottom: 12, border: `1px solid ${C.goldBorder}`, display: 'inline-block', padding: '3px 10px' }}>{r.matter}</div>
              <Stars n={r.stars} />
              <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 17, color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, margin: '14px 0 20px', fontStyle: 'italic' }}>"{r.text}"</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid ${C.border}`, paddingTop: 16 }}>
                <div style={{ fontFamily: 'sans-serif', fontSize: 13.5, fontWeight: 600, color: 'rgba(255,255,255,0.65)' }}>{r.name}</div>
                <div style={{ fontFamily: 'sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.25)' }}>Google</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function Contact({ onContact }: { onContact: () => void }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', area: '', message: '' })
  const [sent, setSent] = useState(false)
  const h = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const inp = { display: 'block', width: '100%', padding: '13px 16px', background: C.charcoal3, border: `1px solid ${C.border}`, borderRadius: 2, color: '#fff', fontSize: 14, fontFamily: 'sans-serif', fontWeight: 300, boxSizing: 'border-box' as const }

  return (
    <section id="contact" style={{ background: C.charcoal, padding: '110px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }} className="ha-contact-grid">
        <div>
          <GoldDivider />
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(30px,4vw,52px)', fontWeight: 700, color: '#fff', lineHeight: 1.1, marginBottom: 20, letterSpacing: '-0.01em' }}>
            Speak to a<br /><span style={{ fontStyle: 'italic', color: C.gold }}>Solicitor Today</span>
          </h2>
          <p style={{ fontFamily: 'sans-serif', fontSize: 15, color: 'rgba(255,255,255,0.5)', lineHeight: 1.85, marginBottom: 40, fontWeight: 300 }}>
            We offer a free 30-minute initial consultation — no obligation, no jargon. Tell us about your matter and we'll advise honestly on your options.
          </p>
          {[['📞','0161 932 4400','Available Mon–Fri, 9am–6pm'],['✉️','enquiries@hartleylaw.co.uk','Replies within 4 business hours'],['📍','14 Hardman Street, Spinningfields\nManchester, M3 3HF','By appointment'],['🕐','Office Hours','Monday – Friday: 9:00am – 6:00pm\nSaturday: 10:00am – 1:00pm (by appointment)']].map(([ic, v, sub]) => (
            <div key={v} style={{ display: 'flex', gap: 16, marginBottom: 24, alignItems: 'flex-start' }}>
              <div style={{ width: 36, height: 36, borderRadius: 2, background: C.goldDim, border: `1px solid ${C.goldBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, flexShrink: 0 }}>{ic}</div>
              <div>
                <div style={{ fontFamily: 'sans-serif', fontSize: 14.5, color: 'rgba(255,255,255,0.75)', whiteSpace: 'pre-line', lineHeight: 1.6, marginBottom: 2 }}>{v}</div>
                {sub && <div style={{ fontFamily: 'sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.3)', fontWeight: 300 }}>{sub}</div>}
              </div>
            </div>
          ))}

          {/* SRA notice */}
          <div style={{ marginTop: 32, background: C.charcoal2, border: `1px solid ${C.border}`, borderLeft: `3px solid ${C.gold}`, padding: '16px 20px', borderRadius: 0 }}>
            <div style={{ fontFamily: 'sans-serif', fontSize: 11, fontWeight: 700, color: C.gold, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>Regulated by the SRA</div>
            <div style={{ fontFamily: 'sans-serif', fontSize: 12.5, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, fontWeight: 300 }}>
              Hartley &amp; Associates Solicitors is authorised and regulated by the Solicitors Regulation Authority (SRA No. 123456789). We are covered by professional indemnity insurance.
            </div>
          </div>
        </div>

        <div style={{ background: C.charcoal2, border: `1px solid ${C.border}`, padding: '36px 32px' }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 24, fontWeight: 700, color: '#fff', marginBottom: 6 }}>Send an Enquiry</h3>
          <p style={{ fontFamily: 'sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.35)', marginBottom: 24, fontWeight: 300 }}>All enquiries treated in strict confidence.</p>
          {sent ? (
            <div style={{ textAlign: 'center', padding: '52px 0' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>⚖️</div>
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: '#fff', marginBottom: 8 }}>Enquiry Received</div>
              <div style={{ fontFamily: 'sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.4)', fontWeight: 300, lineHeight: 1.7 }}>
                A solicitor will contact you within<br />4 business hours to discuss your matter.
              </div>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSent(true) }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                <input name="name" value={form.name} onChange={h} placeholder="Full name" required style={inp} />
                <input name="phone" value={form.phone} onChange={h} placeholder="Phone number" style={inp} />
              </div>
              <input name="email" value={form.email} onChange={h} placeholder="Email address" type="email" style={{ ...inp, marginBottom: 12 }} />
              <select name="area" value={form.area} onChange={h} style={{ ...inp, marginBottom: 12, color: form.area ? '#fff' : 'rgba(255,255,255,0.3)' }}>
                <option value="">Select a practice area</option>
                {PRACTICE_AREAS.map(a => <option key={a.title} value={a.title} style={{ background: C.charcoal2 }}>{a.title}</option>)}
              </select>
              <textarea name="message" value={form.message} onChange={h} placeholder="Brief description of your matter..." rows={4}
                style={{ ...inp, resize: 'vertical', marginBottom: 20 }} />
              <button type="submit"
                style={{ width: '100%', padding: '14px', background: C.gold, border: 'none', borderRadius: 2, color: C.charcoal, fontSize: 14, fontWeight: 800, cursor: 'pointer', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'sans-serif', transition: 'background 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = C.goldL }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = C.gold }}
              >Submit Enquiry</button>
              <p style={{ fontFamily: 'sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.2)', textAlign: 'center', marginTop: 12, fontWeight: 300 }}>
                All information is treated in strict confidence in accordance with our Privacy Policy.
              </p>
            </form>
          )}
        </div>
      </div>
      <style>{`@media(max-width:900px){.ha-contact-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}

// ─── CONSULTATION MODAL ───────────────────────────────────────────────────────
function ConsultModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false)
  if (!open) return null
  const inp = { display: 'block', width: '100%', padding: '11px 14px', marginBottom: 10, background: C.offwhite, border: `1px solid ${C.borderL}`, borderRadius: 2, color: C.ink, fontSize: 14, fontFamily: 'sans-serif', boxSizing: 'border-box' as const }
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, background: 'rgba(10,12,16,0.88)', backdropFilter: 'blur(4px)' }} onClick={onClose}>
      <div style={{ background: C.cream, borderRadius: 2, padding: '36px 32px', maxWidth: 420, width: '100%', maxHeight: '92vh', overflowY: 'auto', borderTop: `3px solid ${C.gold}` }} onClick={e => e.stopPropagation()}>
        {sent ? (
          <div style={{ textAlign: 'center', padding: '32px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⚖️</div>
            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: C.ink, marginBottom: 8 }}>Consultation Booked</h3>
            <p style={{ fontFamily: 'sans-serif', fontSize: 14, color: C.muted, fontWeight: 300, lineHeight: 1.7, marginBottom: 24 }}>
              A solicitor will contact you within 4 business hours to confirm your appointment.
            </p>
            <button onClick={onClose} style={{ background: C.ink, border: 'none', color: '#fff', padding: '12px 28px', borderRadius: 2, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'sans-serif', letterSpacing: '0.06em' }}>Close</button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 26, fontWeight: 700, color: C.ink }}>Free Consultation</h3>
              <button onClick={onClose} style={{ background: 'none', border: 'none', color: C.muted, fontSize: 20, cursor: 'pointer', lineHeight: 1 }}>✕</button>
            </div>
            <p style={{ fontFamily: 'sans-serif', fontSize: 13, color: C.muted, marginBottom: 24, fontWeight: 300, lineHeight: 1.6 }}>
              30 minutes · No obligation · In person, phone or video
            </p>
            <form onSubmit={e => { e.preventDefault(); setSent(true) }}>
              <input placeholder="Full name" required style={inp} />
              <input placeholder="Phone number" type="tel" style={inp} />
              <input placeholder="Email address" type="email" style={inp} />
              <select defaultValue="" style={{ ...inp, color: C.muted }}>
                <option value="" disabled>Practice area</option>
                {PRACTICE_AREAS.map(a => <option key={a.title}>{a.title}</option>)}
              </select>
              <textarea placeholder="Brief description of your matter..." rows={3}
                style={{ ...inp, resize: 'vertical', marginBottom: 20 }} />
              <button type="submit"
                style={{ width: '100%', padding: '14px', background: C.ink, border: 'none', borderRadius: 2, color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer', letterSpacing: '0.07em', textTransform: 'uppercase', fontFamily: 'sans-serif' }}>
                Request Consultation
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ onContact }: { onContact: () => void }) {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <footer style={{ background: C.charcoal2, borderTop: `1px solid ${C.border}`, padding: '64px 32px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 52, paddingBottom: 52, borderBottom: `1px solid ${C.border}` }} className="ha-footer-grid">
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 24, fontWeight: 700, color: '#fff', marginBottom: 4 }}>
              Hartley <span style={{ color: C.gold }}>&</span> Associates
            </div>
            <div style={{ fontFamily: 'sans-serif', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 18 }}>Solicitors · Manchester</div>
            <p style={{ fontFamily: 'sans-serif', fontSize: 13.5, color: 'rgba(255,255,255,0.35)', lineHeight: 1.8, maxWidth: 260, fontWeight: 300, marginBottom: 20 }}>
              Expert legal advice for individuals and businesses in Manchester and across the North West.
            </p>
            <button onClick={onContact}
              style={{ background: 'transparent', border: `1px solid ${C.gold}`, color: C.gold, padding: '10px 22px', borderRadius: 2, fontSize: 12, fontWeight: 600, cursor: 'pointer', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'sans-serif', transition: 'all 0.2s' }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = C.gold; el.style.color = C.charcoal }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'transparent'; el.style.color = C.gold }}
            >Free Consultation</button>
          </div>
          <div>
            <div style={{ fontFamily: 'sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: C.gold, marginBottom: 18 }}>Practice Areas</div>
            {PRACTICE_AREAS.map(a => (
              <button key={a.title} onClick={() => go('practice')}
                style={{ display: 'block', background: 'none', border: 'none', color: 'rgba(255,255,255,0.38)', fontSize: 13, cursor: 'pointer', padding: '4px 0', textAlign: 'left', fontFamily: 'sans-serif', transition: 'color 0.2s', fontWeight: 300 }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = C.gold }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.38)' }}
              >{a.title}</button>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: 'sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: C.gold, marginBottom: 18 }}>Navigate</div>
            {['Home','Practice Areas','Our Team','Our Approach','Reviews','Contact'].map(l => (
              <button key={l} onClick={() => go(l.toLowerCase().replace(/\s+/g, '-').replace('our-', ''))}
                style={{ display: 'block', background: 'none', border: 'none', color: 'rgba(255,255,255,0.38)', fontSize: 13, cursor: 'pointer', padding: '5px 0', textAlign: 'left', fontFamily: 'sans-serif', transition: 'color 0.2s', fontWeight: 300 }}
                onMouseEnter={e => { (e.target as HTMLElement).style.color = '#fff' }}
                onMouseLeave={e => { (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.38)' }}
              >{l}</button>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: 'sans-serif', fontSize: 11, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: C.gold, marginBottom: 18 }}>Contact</div>
            {[['📍','14 Hardman St\nSpinningfields, Manchester, M3 3HF'],['📞','0161 932 4400'],['✉️','enquiries@hartleylaw.co.uk'],['🕐','Mon–Fri 9am–6pm']].map(([ic, v]) => (
              <div key={v as string} style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                <span style={{ fontSize: 12, marginTop: 2 }}>{ic}</span>
                <span style={{ fontFamily: 'sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.38)', whiteSpace: 'pre-line', lineHeight: 1.65, fontWeight: 300 }}>{v as string}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ fontFamily: 'sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.18)' }}>© 2024 Hartley &amp; Associates Solicitors. Authorised and regulated by the SRA (No. 123456789).</div>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy','Cookie Policy','Complaints','Legal Notice'].map(l => (
              <span key={l} style={{ fontFamily: 'sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.2)', cursor: 'pointer' }}>{l}</span>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){.ha-footer-grid{grid-template-columns:1fr 1fr!important}} @media(max-width:560px){.ha-footer-grid{grid-template-columns:1fr!important}}`}</style>
    </footer>
  )
}

// ─── ROOT ──────────────────────────────────────────────────────────────────────
export default function HartleyAssociates() {
  const [consultOpen, setConsultOpen] = useState(false)

  useEffect(() => {
    const link = document.createElement('link')
    link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&display=swap'
    link.rel = 'stylesheet'
    document.head.appendChild(link)
  }, [])

  return (
    <div style={{ background: C.charcoal }}>
      <TopBar />
      <Navbar onContact={() => setConsultOpen(true)} />
      <Hero onContact={() => setConsultOpen(true)} />
      <PracticeAreas onContact={() => setConsultOpen(true)} />
      <Team onContact={() => setConsultOpen(true)} />
      <Approach onContact={() => setConsultOpen(true)} />
      <Reviews />
      <Contact onContact={() => setConsultOpen(true)} />
      <Footer onContact={() => setConsultOpen(true)} />
      <ConsultModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </div>
  )
}
