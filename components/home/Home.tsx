'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import CalEmbed from '@/components/site/CalEmbed'
import { CAL_LINK } from '@/lib/booking'
import { trackMeta } from '@/lib/meta'
import {
  BRANDS,
  FAQ,
  FOUNDER_ARCHIE,
  FOUNDER_JACK,
  HERO,
  LOGOS,
  QUOTES,
  REEL,
  RESULTS,
  SPEND_OPTIONS,
  STATICS,
  STEPS,
  TICKER,
  WHY,
  WORDMARK_BLACK,
  WORDMARK_ORANGE,
  type Vid,
} from './content'
import './home.css'

const ORANGE = '#FC3401'
const PAD = 'max(5vw, 16px)'

const display = (size: string, lh = 0.85, ls = '-0.06em'): CSSProperties => ({
  margin: 0,
  fontSize: size,
  lineHeight: lh,
  letterSpacing: ls,
  fontWeight: 600,
})
const H2 = display('clamp(56px, 9vw, 150px)')

function SoundIcon() {
  return (
    <span className="snd" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 5 6 9H3v6h3l5 4V5z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M18.5 5.5a9 9 0 0 1 0 13" />
      </svg>
    </span>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

/**
 * A muted looping clip that costs nothing until it's near the screen: a lazy <img>
 * poster (never the poster attribute, which browsers fetch eagerly), no src until it
 * first comes within a screen of view, and paused whenever it's off screen or the
 * visitor has hit pause. Pass `eager` only for the hero clips.
 */
function LoopVideo({ v, p, paused, eager = false }: { v: string; p: string; paused: boolean; eager?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [armed, setArmed] = useState(eager)
  const [visible, setVisible] = useState(eager)

  useEffect(() => {
    const el = wrap.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setArmed(true)
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (entry.isIntersecting) setArmed(true)
      },
      { rootMargin: '400px 600px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = video.current
    if (!el || !armed) return
    if (visible && !paused) el.play().catch(() => {})
    else el.pause()
  }, [armed, visible, paused])

  return (
    <div ref={wrap} className="vframe">
      <img src={p} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      <video
        ref={video}
        src={armed ? v : undefined}
        muted
        loop
        playsInline
        autoPlay={eager}
        preload={armed ? 'auto' : 'none'}
      />
    </div>
  )
}

export default function Home() {
  const [paused, setPaused] = useState(false)
  const [open, setOpen] = useState<Vid | null>(null)
  const [caseKey, setCaseKey] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const anyDialog = !!open || !!caseKey
  useEffect(() => {
    if (!anyDialog) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (open) setOpen(null)
      else setCaseKey(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [anyDialog, open])

  const submit = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setStatus('sending')
    try {
      const res = await fetch('/api/free-ads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      trackMeta('Lead', { content_name: 'free ads application' })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }, [])

  const cs = caseKey ? BRANDS[caseKey] : null
  const csVids = cs ? REEL.filter((r) => r.client === cs.client) : []
  const reel = [...REEL, ...REEL]

  return (
    <div className={`ufh${paused ? ' paused' : ''}`}>
      <header id="top" style={{ background: ORANGE, padding: '0 0 56px' }}>
        <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: `22px ${PAD}` }}>
          <a href="#top" aria-label="Upper Floor home">
            <img src={WORDMARK_BLACK} alt="upper floor" className="navlogo" style={{ height: 68, width: 'auto', display: 'block' }} />
          </a>
          <div className="navlinks" style={{ display: 'flex', gap: 30, fontSize: 17, fontWeight: 600 }}>
            <a href="#work" style={{ textDecoration: 'none' }}>work</a>
            <a href="#why" style={{ textDecoration: 'none' }}>why us</a>
            <a href="#how" style={{ textDecoration: 'none' }}>how it works</a>
          </div>
          <a href="#book" style={{ background: '#000', color: ORANGE, textDecoration: 'none', fontWeight: 600, fontSize: 16, padding: '13px 22px', borderRadius: 999 }}>
            book a call
          </a>
        </nav>
        <div style={{ padding: `24px ${PAD} 0`, display: 'flex', flexDirection: 'column', gap: 32 }}>
          <h1 className="dh" style={display('clamp(64px, 13.5vw, 220px)', 0.84, '-0.065em')}>
            ads <br className="mob" />
            people
            <br />
            stop for.
          </h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 24 }}>
            <p style={{ margin: 0, fontSize: 'clamp(19px, 1.7vw, 24px)', lineHeight: 1.35, fontWeight: 500, maxWidth: 600 }}>
              More winning ads, every week. Creative strategy, UGC, AI video and statics for ecom brands, built to bring your cost per purchase down.
            </p>
            <div className="herobtns" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a href="#apply" style={{ background: '#000', color: ORANGE, textDecoration: 'none', fontWeight: 600, fontSize: 18, padding: '18px 28px', borderRadius: 999 }}>
                apply for free ads
              </a>
              <a href="#work" style={{ boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center', border: '2px solid #000', color: '#000', textDecoration: 'none', fontWeight: 600, fontSize: 18, padding: '16px 26px', borderRadius: 999 }}>
                see the work
              </a>
            </div>
          </div>
        </div>
        <div className="herostrip">
          {HERO.map((h) => (
            <button key={h.key} type="button" className="vbtn" onClick={() => setOpen(h)} aria-label={`Watch ${h.client} ${h.kind} ad with sound`} style={{ transform: `rotate(${h.tilt})` }}>
              <LoopVideo v={h.v} p={h.p} paused={paused} eager />
              {h.badge && <span className="vbadge">{h.badge}</span>}
              <SoundIcon />
            </button>
          ))}
        </div>
      </header>

      <section aria-label="Brands we make ads for" style={{ background: '#000', borderTop: '1px solid #272727', borderBottom: '1px solid #272727', padding: '30px 0', overflow: 'hidden' }}>
        <div className="mq fast" style={{ alignItems: 'center' }}>
          {[...LOGOS, ...LOGOS].map((l, i) => (
            <img key={i} src={l.src} alt={i < LOGOS.length ? l.alt : ''} className="tlogo" style={{ height: l.h, width: 'auto', display: 'block', margin: '0 44px', opacity: 0.75, flex: 'none', maxWidth: 'none' }} />
          ))}
        </div>
      </section>

      <section id="work" className="sec" style={{ background: '#000', color: '#fff', padding: '112px 0 96px' }}>
        <div style={{ padding: `0 ${PAD} 56px`, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 24 }}>
          <h2 style={H2}>the work.</h2>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.45, color: '#B5B2A8', maxWidth: 380 }}>Videos and statics from live accounts, made this year.</p>
        </div>
        <div className="g4 res" style={{ margin: `0 ${PAD} 96px`, gap: 14 }}>
          {RESULTS.map((r) => (
            <button key={r.key} type="button" className="casecard" onClick={() => setCaseKey(r.key)} aria-label={`See the ${r.name} work`}>
              <img src={r.logo} alt={r.name} style={{ height: r.lh, width: 'auto', alignSelf: 'flex-start', display: 'block', opacity: 0.9 }} />
              <span className="resnum" style={{ fontSize: 'clamp(48px, 4.8vw, 76px)', lineHeight: 0.9, fontWeight: 600, letterSpacing: '-0.05em', color: '#fff' }}>{r.stat}</span>
              <span style={{ fontSize: 16, color: '#B5B2A8', lineHeight: 1.35 }}>{r.label}</span>
              <span className="caselink">see the work</span>
            </button>
          ))}
        </div>
        <div style={{ margin: `0 ${PAD} 28px`, display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 16, borderTop: '1px solid #272727', paddingTop: 28 }}>
          <h3 style={display('clamp(36px, 4vw, 60px)', 0.9, '-0.05em')}>videos</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <span className="labsub" style={{ fontSize: 15, color: '#8E8B82' }}>tap any ad to watch with sound</span>
            <button type="button" className="ctl" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
              {paused ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>play
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1" /><rect x="14" y="4" width="5" height="16" rx="1" /></svg>pause
                </>
              )}
            </button>
          </div>
        </div>
        <div style={{ overflow: 'hidden', paddingBottom: 24 }}>
          <div className="mq" style={{ animationDuration: '120s' }}>
            {reel.map((r, i) => (
              <figure key={i} className="reelcard" style={{ margin: '0 7px', flex: 'none', width: 260, display: 'flex', flexDirection: 'column', gap: 12 }} aria-hidden={i >= REEL.length || undefined}>
                <button type="button" className="vbtn" onClick={() => setOpen(r)} aria-label={`Watch ${r.client} ${r.kind} ad with sound`} tabIndex={i >= REEL.length ? -1 : undefined}>
                  <LoopVideo v={r.v} p={r.p} paused={paused} />
                  {r.badge && <span className="vbadge">{r.badge}</span>}
                  <SoundIcon />
                </button>
                <figcaption style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 14, color: '#fff' }}>
                  <strong style={{ fontWeight: 600 }}>{r.client}</strong>
                  <span style={{ color: '#8E8B82' }}>{r.kind}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div style={{ margin: `72px ${PAD} 28px`, display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 16, borderTop: '1px solid #272727', paddingTop: 28 }}>
          <h3 style={display('clamp(36px, 4vw, 60px)', 0.9, '-0.05em')}>statics</h3>
          <span className="labsub" style={{ fontSize: 15, color: '#8E8B82' }}>offers, reviews, comparisons, billboards, product</span>
        </div>
        <div style={{ overflow: 'hidden', paddingTop: 8 }}>
          <div className="mq rev" style={{ alignItems: 'flex-start' }}>
            {[...STATICS, ...STATICS].map((s, i) => (
              <img key={i} src={s.src} alt={i < STATICS.length ? s.alt : ''} loading="lazy" decoding="async" className="staticimg" style={{ height: 340, width: 'auto', borderRadius: 16, display: 'block', margin: '0 7px', flex: 'none', maxWidth: 'none' }} />
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="sec" style={{ background: '#F5F2EB', padding: `120px ${PAD} 136px`, overflow: 'hidden' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 24 }}>
            <h2 style={H2}>in their<br />words.</h2>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.45, color: '#4A4843', maxWidth: 400 }}>Straight from our client Slack channels. Trimmed, never reworded.</p>
          </div>
          <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 28 }}>
            <blockquote style={{ ...display('clamp(44px, 7.6vw, 128px)', 0.95, '-0.055em'), color: '#000', maxWidth: 1200 }}>
              “weve just hit the <mark className="qmark">first 100k rev in 24&nbsp;hours</mark>”
            </blockquote>
            <figcaption style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 18, fontWeight: 600 }}>Ollie</span>
              <span className="qchip"><img src={BRANDS.aurora.logo} alt="Aurora" style={{ height: 18, width: 'auto', display: 'block' }} /></span>
            </figcaption>
          </figure>
          <div className="qwall">
            {QUOTES.map((q) => {
              const bg = q.dark ? '#000' : ORANGE
              const fg = q.dark ? '#fff' : '#000'
              const dim = q.dark ? '#B5B2A8' : '#000'
              return (
                <figure key={q.who} className="qb" style={{ ['--r' as string]: q.r, ['--y' as string]: q.y, background: bg, color: fg }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 17, fontWeight: 600 }}>{q.who}</span>
                    <img src={q.logo} alt={q.brand} style={{ height: q.lh, width: 'auto', display: 'block' }} />
                  </div>
                  <blockquote style={{ margin: 0, fontSize: 22, lineHeight: 1.25, letterSpacing: '-0.02em', fontWeight: 500, color: dim }}>
                    {q.pre}<strong style={{ color: fg, fontWeight: 600 }}>{q.hi}</strong>{q.post}
                  </blockquote>
                </figure>
              )
            })}
          </div>
        </div>
      </section>

      <section id="why" className="sec" style={{ background: ORANGE, padding: `120px ${PAD}` }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 72 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 32 }}>
            <h2 style={H2}>creative<br />first.</h2>
            <p style={{ margin: 0, fontSize: 'clamp(19px, 1.6vw, 23px)', lineHeight: 1.4, fontWeight: 500, maxWidth: 520 }}>
              We don&apos;t buy media. Every hour goes into the ads, so you get studio-quality videos and statics at the pace your account burns through them.
            </p>
          </div>
          <div className="g3 swipe" style={{ gap: '48px 40px' }}>
            {WHY.map((f) => (
              <div key={f.name} style={{ borderTop: '3px solid #000', paddingTop: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h3 style={display('clamp(28px, 2.4vw, 36px)', 1, '-0.035em')}>{f.name}</h3>
                <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5 }}>{f.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="sec" style={{ background: '#000', color: '#fff', padding: `120px ${PAD}` }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 72 }}>
          <h2 style={H2}>new batch.<br />every week.</h2>
          <div className="g4 swipe" style={{ gap: 40 }}>
            {STEPS.map((s) => (
              <div key={s.n} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span style={{ fontSize: 'clamp(72px, 7vw, 112px)', lineHeight: 0.8, fontWeight: 600, letterSpacing: '-0.06em', color: '#fff' }}>{s.n}</span>
                <h3 style={{ margin: '12px 0 0', fontSize: 30, letterSpacing: '-0.03em', fontWeight: 600 }}>{s.name}</h3>
                <span style={{ fontSize: 15, fontWeight: 600, color: '#8E8B82' }}>{s.when}</span>
                <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5, color: '#D6D3C9' }}>{s.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="free" style={{ background: ORANGE, overflow: 'hidden' }}>
        <div style={{ background: '#000', color: '#fff', padding: '18px 0', overflow: 'hidden' }}>
          <div className="mq fast tick" style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.03em', whiteSpace: 'nowrap' }} aria-hidden="true">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i} style={{ padding: '0 28px', color: t === '✦' ? ORANGE : '#fff' }}>{t}</span>
            ))}
          </div>
        </div>
        <div className="sec" style={{ padding: `104px ${PAD} 120px`, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 56 }}>
          <div style={{ flex: '1 1 520px', display: 'flex', flexDirection: 'column', gap: 28 }}>
            <h2 className="dfree" style={display('clamp(64px, 10vw, 170px)', 0.84, '-0.065em')}>free ads.<br />no catch.</h2>
            <p style={{ margin: 0, fontSize: 'clamp(19px, 1.6vw, 23px)', lineHeight: 1.4, fontWeight: 500, maxWidth: 520 }}>
              Drop your site, your spend and your WhatsApp. We&apos;ll make 5 videos and 10 statics for your brand, free, and send them straight to your phone. Run them, judge them, then decide if you want more.
            </p>
          </div>
          <div id="apply" style={{ flex: '1 1 440px', scrollMarginTop: 24 }}>
            {status === 'sent' ? (
              <div role="status" style={{ background: '#000', color: '#fff', borderRadius: 28, padding: 44, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <span style={{ fontSize: 'clamp(44px, 4.6vw, 72px)', lineHeight: 0.88, fontWeight: 600, letterSpacing: '-0.06em', color: ORANGE }}>got it.</span>
                <p style={{ margin: 0, fontSize: 19, lineHeight: 1.45, color: '#D6D3C9' }}>If you&apos;re a fit, your free ads land on WhatsApp within a week.</p>
              </div>
            ) : (
              <form className="formpad" onSubmit={submit} style={{ background: '#000', color: '#fff', borderRadius: 28, padding: 40, display: 'flex', flexDirection: 'column', gap: 22, boxShadow: '0 30px 60px rgba(0,0,0,0.22)' }}>
                <div className="fhead" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                  <span className="ftitle" style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.04em' }}>apply for free ads</span>
                  <span style={{ background: ORANGE, color: '#000', fontSize: 14, fontWeight: 600, padding: '7px 12px', borderRadius: 999, whiteSpace: 'nowrap' }}>5 videos + 10 statics</span>
                </div>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 15, fontWeight: 600 }}>
                  your brand&apos;s website
                  <input className="field" type="text" inputMode="url" autoComplete="url" autoCapitalize="off" name="url" required pattern="\S+\.\S+" placeholder="yourbrand.com" />
                  <span className="ferr">Add your website, like yourbrand.com</span>
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 15, fontWeight: 600 }}>
                  monthly Meta ad spend
                  <select className="field" name="spend" required defaultValue="">
                    <option value="">choose one</option>
                    {SPEND_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                  </select>
                  <span className="ferr">Pick roughly what you spend a month</span>
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 15, fontWeight: 600 }}>
                  WhatsApp number
                  <input className="field" type="tel" autoComplete="tel" name="phone" required pattern="\+?[0-9 ()\-]{7,}" placeholder="+44 7700 900000" />
                  <span className="ferr">Add a WhatsApp number with your country code</span>
                </label>
                {/* Honeypot: real people never see or fill this. */}
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} />
                <button type="submit" disabled={status === 'sending'} style={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', background: ORANGE, color: '#000', textAlign: 'center', fontWeight: 600, fontSize: 19, padding: '19px 28px', borderRadius: 999, minHeight: 56, opacity: status === 'sending' ? 0.6 : 1 }}>
                  {status === 'sending' ? 'sending…' : 'send my application'}
                </button>
                {status === 'error' && (
                  <span role="alert" style={{ fontSize: 15, fontWeight: 600, color: '#FF8A70', textAlign: 'center' }}>
                    That didn&apos;t send. Try again, or email info@upperfloor.co.
                  </span>
                )}
                <span style={{ fontSize: 14, color: '#8E8B82', textAlign: 'center' }}>For ecom brands running 40+ live Meta ads. We&apos;ll send your content on WhatsApp. No spam.</span>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: '#F5F2EB', padding: `120px ${PAD}` }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'center' }}>
          <div style={{ flex: '1 1 440px', display: 'flex', flexDirection: 'column', gap: 24 }}>
            <h2 style={display('clamp(52px, 7vw, 116px)', 0.86)}>two people.<br />serious taste.</h2>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.5, maxWidth: 520 }}>
              Archie runs strategy and the systems behind every batch. Jack leads the creative and the edit. You talk to us directly every week, with a call every two weeks.
            </p>
          </div>
          <div style={{ flex: '1 1 480px', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 20 }}>
            <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 12, transform: 'rotate(-2deg)' }}>
              <img src={FOUNDER_ARCHIE} alt="Archie Norris" loading="lazy" style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', borderRadius: 20, display: 'block' }} />
              <figcaption className="fcap" style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>archie <span style={{ fontWeight: 500, color: '#6F6C64' }}>strategy + systems</span></figcaption>
            </figure>
            <figure style={{ margin: '48px 0 0', display: 'flex', flexDirection: 'column', gap: 12, transform: 'rotate(2deg)' }}>
              <img src={FOUNDER_JACK} alt="Jack" loading="lazy" style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', borderRadius: 20, display: 'block' }} />
              <figcaption className="fcap" style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>jack <span style={{ fontWeight: 500, color: '#6F6C64' }}>creative + edit</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="faq" style={{ background: '#F5F2EB', padding: `24px ${PAD} 104px` }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 48 }}>
          <h2 style={{ ...display('clamp(48px, 6vw, 96px)', 0.86), paddingTop: 18, flex: '1 1 320px' }}>questions.</h2>
          <div style={{ flex: '2 1 560px', display: 'flex', flexDirection: 'column' }}>
            {FAQ.map((q) => (
              <details key={q.q} style={{ borderTop: '2px solid #000', padding: '22px 0' }}>
                <summary style={{ fontSize: 23, fontWeight: 600, letterSpacing: '-0.02em', display: 'flex', justifyContent: 'space-between', gap: 16, minHeight: 44, alignItems: 'center' }}>
                  {q.q}
                  <span aria-hidden="true" style={{ fontWeight: 500 }}>+</span>
                </summary>
                <p style={{ margin: '12px 0 0', fontSize: 17, lineHeight: 1.55, maxWidth: 640 }}>{q.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer id="book" className="sec" style={{ background: '#000', color: '#fff', padding: `112px ${PAD} 40px`, scrollMarginTop: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 32 }}>
            <h2 style={H2}>let&apos;s make your<br />next winner.</h2>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.45, color: '#B5B2A8', maxWidth: 380 }}>Pick a time below and talk to Archie or Jack directly.</p>
          </div>
          <div className="calcard">
            <CalEmbed calLink={CAL_LINK} id="cal-book-home" theme="light" minHeight={720} />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, borderTop: '1px solid #272727', paddingTop: 32, fontSize: 15, color: '#8E8B82' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
              <img src={WORDMARK_ORANGE} alt="upper floor" loading="lazy" style={{ height: 72, width: 'auto', display: 'block' }} />
              creative for ecom brands. uk and us.
            </span>
            <a href="mailto:info@upperfloor.co" style={{ textDecoration: 'none' }}>info@upperfloor.co</a>
          </div>
        </div>
      </footer>

      <a href="#apply" className="stickycta">apply for free ads</a>

      {cs && (
        <div role="dialog" aria-modal="true" aria-label={`${cs.name} work`} className="casedlg" onClick={(e) => e.target === e.currentTarget && setCaseKey(null)}>
          <div className="casebox">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 16 }}>
              <img src={cs.logo} alt={cs.name} style={{ height: cs.lh, width: 'auto', display: 'block' }} />
              <button type="button" className="ctl x" onClick={() => setCaseKey(null)} aria-label="Close" autoFocus><CloseIcon /></button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'end', gap: '12px 24px' }}>
              <span style={{ fontSize: 'clamp(64px, 8vw, 128px)', lineHeight: 0.85, letterSpacing: '-0.06em', fontWeight: 600, color: ORANGE }}>{cs.stat}</span>
              <span style={{ fontSize: 20, lineHeight: 1.3, color: '#fff', maxWidth: 360, paddingBottom: 8 }}>{cs.label}</span>
            </div>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5, color: '#B5B2A8', maxWidth: 640 }}>{cs.made}</p>
            <div className="caserow">
              {csVids.map((v) => (
                <button key={v.key} type="button" className="vbtn" onClick={() => setOpen(v)} aria-label={`Watch ${v.client} ${v.kind} ad with sound`} style={{ flex: '0 0 170px' }}>
                  <div className="vframe" style={{ borderRadius: 16 }}><img src={v.p} alt="" /></div>
                  <SoundIcon />
                </button>
              ))}
              {cs.ads.map((a) => (
                <img key={a.src} src={a.src} alt={a.alt} loading="lazy" style={{ height: 302, width: 'auto', borderRadius: 16, display: 'block', flex: 'none', maxWidth: 'none' }} />
              ))}
            </div>
          </div>
        </div>
      )}

      {open && (
        <div role="dialog" aria-modal="true" aria-label={`${open.client} ad`} onClick={(e) => e.target === e.currentTarget && setOpen(null)} style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(0,0,0,0.94)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24, boxSizing: 'border-box' }}>
          <button type="button" className="ctl x" onClick={() => setOpen(null)} aria-label="Close video" autoFocus style={{ position: 'absolute', top: 20, right: 20 }}><CloseIcon /></button>
          <video key={open.v} src={open.v} poster={open.p} autoPlay controls playsInline style={{ height: 'min(82vh, 760px)', maxWidth: '100%', aspectRatio: '9 / 16', borderRadius: 22, background: '#000', display: 'block' }} />
          <div style={{ display: 'flex', gap: 12, fontSize: 16, color: '#fff' }}>
            <strong style={{ fontWeight: 600 }}>{open.client}</strong>
            <span style={{ color: '#8E8B82' }}>{open.kind}</span>
          </div>
        </div>
      )}
    </div>
  )
}
