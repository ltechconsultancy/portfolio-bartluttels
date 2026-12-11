import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'
import { PROJECTS, GALLERY, MORE, Project } from '../data/projects'
import Reveal, { Stagger, Item } from './Reveal'
import Picture from './Picture'
import Ticker from './Ticker'
import { TermMock, LayersMock, RowsMock, TilesMock } from './Mocks'

function Visual({ p }: { p: Project }) {
  const { lang } = useLang()
  const v = p.visual
  if (v.kind === 'image') return <div className="window-body"><Picture src={v.src} widths={v.widths} alt={v.alt[lang]} /></div>
  if (v.kind === 'term') return <TermMock />
  if (v.kind === 'layers') return <LayersMock en={lang === 'en'} />
  if (v.kind === 'rows') return <RowsMock en={lang === 'en'} />
  return <TilesMock en={lang === 'en'} />
}

function Gallery() {
  const { t } = useLang()
  const ref = useRef<HTMLDivElement>(null)
  const rm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['4%', rm ? '4%' : '-42%'])
  return (
    <div className="gallery" ref={ref} aria-label={t.work.gallery}>
      <motion.div className="gallery-track" style={{ x }}>
        {GALLERY.map((g, i) => (
          <motion.figure key={g.src} className="gallery-item" style={{ rotate: i % 2 ? 2 : -2, margin: 0 }} whileHover={rm ? undefined : { rotate: 0, scale: 1.04 }}>
            <Picture src={g.src} widths={[540, 768]} alt={`Post: ${g.cap}`} sizes="260px" />
            <figcaption>{g.cap}</figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </div>
  )
}

function Slide({ p, i }: { p: Project; i: number }) {
  const { lang, t } = useLang()
  return (
    <article className="case" id={`werk-${p.id}`} aria-roledescription="slide" aria-label={`${i + 1} / ${PROJECTS.length}: ${p.name}`}>
      <div className="case-visual">
        <div className="window">
          <div className="window-bar" aria-hidden={true}><i /><i /><i /><span>{p.visual.title}</span></div>
          <Visual p={p} />
        </div>
        <span className="case-count">{String(i + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</span>
        {p.private && <span className="sticker sticker-yellow case-private">{t.work.private}</span>}
      </div>
      <div className="case-copy">
        <span className="row-wrap">{p.tags.map(tag => <span key={tag.nl} className="badge badge-accent">{tag[lang]}</span>)}</span>
        <h3 className="h3">{p.name}</h3>
        <p className="case-tagline">{p.tagline[lang]}</p>
        <p className="case-body">{p.body[lang]}</p>
        <div className="project-meta">
          <div><b>{t.work.role}</b>{p.role[lang]}</div>
        </div>
        {p.href && <div className="case-cta"><a className="btn btn-sm btn-primary" href={p.href} target="_blank" rel="noopener">{t.work.open} · {p.hrefLabel}</a></div>}
      </div>
    </article>
  )
}

function Cases() {
  const { t } = useLang()
  const rm = useReducedMotion()
  const track = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const n = PROJECTS.length
  const step = () => {
    const el = track.current
    const first = el?.querySelector<HTMLElement>('.case')
    return first ? first.offsetWidth + parseFloat(getComputedStyle(el!).columnGap || '0') : 0
  }
  const onScroll = () => {
    const el = track.current; if (!el) return
    const s = step(); if (!s) return
    const max = el.scrollWidth - el.clientWidth
    setIdx(el.scrollLeft >= max - 4 ? n - 1 : Math.round(el.scrollLeft / s))
  }
  const go = (to: number) => {
    const el = track.current; if (!el) return
    const i = Math.max(0, Math.min(n - 1, to))
    el.scrollTo({ left: i * step(), behavior: rm ? 'auto' : 'smooth' })
  }
  return (
    <div className="cases" role="region" aria-roledescription="carousel" aria-label={t.work.kicker}>
      <div className="cases-track" ref={track} onScroll={onScroll} tabIndex={0}
        onKeyDown={e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1) } if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1) } }}>
        {PROJECTS.map((p, i) => <Slide key={p.id} p={p} i={i} />)}
      </div>
      <div className="cases-nav">
        <button type="button" className="cases-btn" onClick={() => go(idx - 1)} disabled={idx === 0} aria-label={t.work.prev}>←</button>
        <div className="cases-dots" role="tablist">
          {PROJECTS.map((p, i) => (
            <button key={p.id} type="button" role="tab" aria-selected={i === idx} aria-label={p.name} className={`cases-dot${i === idx ? ' on' : ''}`} onClick={() => go(i)} />
          ))}
        </div>
        <span className="cases-num">{idx + 1} / {n}</span>
        <button type="button" className="cases-btn" onClick={() => go(idx + 1)} disabled={idx === n - 1} aria-label={t.work.next}>→</button>
      </div>
      <p className="cases-hint">{t.work.swipe}</p>
    </div>
  )
}

export default function Work() {
  const { t, lang } = useLang()
  return (
    <section className="section" id="werk" style={{ paddingTop: 0 }}>
      <Ticker items={t.ticker2} ink reverse />
      <div className="wrap" style={{ paddingTop: 'clamp(48px, 8vw, 96px)' }}>
        <div className="section-head">
          <Reveal dir="pop"><p className="kicker kicker-accent">{t.work.kicker}</p></Reveal>
          <Reveal dir="left"><h2 className="h2">{t.work.title}</h2></Reveal>
          <Reveal delay={0.1}><p className="lead">{t.work.lead}</p></Reveal>
        </div>
        <Reveal dir="up" amount={0.15}><Cases /></Reveal>
        <div style={{ height: 'clamp(2.5rem, 6vw, 5rem)' }} />
        <Reveal dir="pop"><p className="kicker">{t.work.gallery}</p></Reveal>
        <div style={{ height: '1rem' }} />
        <Gallery />
        <div style={{ height: 'clamp(2rem, 5vw, 4rem)' }} />
        <Reveal dir="pop"><p className="kicker">{t.work.moreKicker}</p></Reveal>
        <div style={{ height: '1rem' }} />
        <Stagger className="more-list" gap={0.1}>
          {MORE.map(m => {
            const inner = <><b>{m.name}</b><span>{m.d[lang]}</span><small>{m.label}</small></>
            return m.href
              ? <Item key={m.name} dir="up" as="div"><a className="more-item" href={m.href} target="_blank" rel="noopener" style={{ height: '100%' }}>{inner}</a></Item>
              : <Item key={m.name} dir="up" as="div" className="more-item">{inner}</Item>
          })}
        </Stagger>
      </div>
    </section>
  )
}
