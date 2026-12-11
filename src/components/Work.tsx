import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'
import { PROJECTS, GALLERY, MORE, Project } from '../data/projects'
import Reveal, { Stagger, Item } from './Reveal'
import Picture from './Picture'
import Ticker from './Ticker'
import { TermMock, LayersMock, RowsMock, TilesMock } from './Mocks'

function Visual({ p }: { p: Project }) {
  const { lang } = useLang()
  const v = p.visual
  if (v.kind === 'deck') return <Deck src={v.src} count={v.count} title={p.name} />
  if (v.kind === 'image') return <div className="window-body"><Picture src={v.src} widths={v.widths} alt={v.alt[lang]} /></div>
  if (v.kind === 'term') return <TermMock />
  if (v.kind === 'layers') return <LayersMock en={lang === 'en'} />
  if (v.kind === 'rows') return <RowsMock en={lang === 'en'} />
  return <TilesMock en={lang === 'en'} />
}

function Deck({ src, count, title }: { src: string; count: number; title: string }) {
  const { t } = useLang()
  const rm = useReducedMotion()
  const track = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const onScroll = () => { const el = track.current; if (el) setIdx(Math.round(el.scrollLeft / el.clientWidth)) }
  const go = (to: number) => {
    const el = track.current; if (!el) return
    const i = Math.max(0, Math.min(count - 1, to))
    el.scrollTo({ left: i * el.clientWidth, behavior: rm ? 'auto' : 'smooth' })
  }
  const n = (i: number) => String(i + 1).padStart(2, '0')
  return (
    <div className="deck" role="region" aria-roledescription="carousel" aria-label={title}>
      <div className="deck-track" ref={track} onScroll={onScroll} tabIndex={0}
        onKeyDown={e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1) } if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1) } }}>
        {Array.from({ length: count }, (_, i) => (
          <div className="deck-slide" key={i} aria-roledescription="slide" aria-label={`${i + 1} / ${count}`}>
            <Picture src={`${src}-${n(i)}`} widths={[540, 1080]} alt={`${title}, slide ${i + 1} / ${count}`} sizes="(min-width: 960px) 460px, 92vw" width={1080} height={1351} />
          </div>
        ))}
      </div>
      <div className="deck-nav">
        <button type="button" className="deck-btn" onClick={() => go(idx - 1)} disabled={idx === 0} aria-label={t.work.prev}>←</button>
        <div className="deck-bar" aria-hidden={true}><i style={{ width: `${((idx + 1) / count) * 100}%` }} /></div>
        <span className="deck-num">{idx + 1} / {count}</span>
        <button type="button" className="deck-btn" onClick={() => go(idx + 1)} disabled={idx === count - 1} aria-label={t.work.next}>→</button>
      </div>
    </div>
  )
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

function Card({ p, i }: { p: Project; i: number }) {
  const { lang, t } = useLang()
  const [open, setOpen] = useState(false)
  const rm = useReducedMotion()
  return (
    <article className={`project${i % 2 ? ' flip' : ''}${p.visual.kind === 'deck' ? ' has-deck' : ''}`} id={`werk-${p.id}`} onMouseEnter={() => setOpen(true)}>
      <Reveal dir="slam" className="project-visual" amount={0.25}>
        {p.visual.kind === 'deck' ? <Visual p={p} /> : (
          <div className="window">
            <div className="window-bar" aria-hidden={true}><i /><i /><i /><span>{p.visual.title}</span></div>
            <Visual p={p} />
          </div>
        )}
        {p.private && <span className="sticker sticker-yellow" style={{ top: -12, right: 18, transform: 'rotate(3deg)' }}>{t.work.private}</span>}
        {p.visual.kind !== 'deck' && <span className="sticker" style={{ bottom: -14, left: 18, transform: 'rotate(-3deg)' }}>{String(i + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</span>}
      </Reveal>
      <Stagger className="project-copy" gap={0.07} amount={0.3}>
        <Item dir="pop" as="span" className="row-wrap">
          {p.tags.map(tag => <span key={tag.nl} className="badge badge-accent">{tag[lang]}</span>)}
        </Item>
        <Item dir={i % 2 ? 'left' : 'right'}><h3 className="h3">{p.name}</h3></Item>
        <Item dir={i % 2 ? 'left' : 'right'}><p className="lead" style={{ fontSize: '1.05rem', fontWeight: 700 }}>{p.tagline[lang]}</p></Item>
        <Item><p>{p.body[lang]}</p></Item>
        <Item as="div" className="row-wrap">
          {p.href && <a className="btn btn-sm btn-primary" href={p.href} target="_blank" rel="noopener">{t.work.open} · {p.hrefLabel}</a>}
          <button type="button" className="btn btn-sm details-btn" onClick={() => setOpen(o => !o)} aria-expanded={open}>{open ? t.work.close : t.work.details}</button>
        </Item>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div key="meta" className="project-meta" initial={rm ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={rm ? undefined : { height: 0, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} style={{ overflow: 'hidden' }}>
              <div><b>{t.work.role}</b>{p.role[lang]}</div>
              <div><b>{t.work.stack}</b>{p.stack[lang]}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </Stagger>
      {p.gallery && <div className="gallery-wrap"><Gallery /></div>}
    </article>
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
        <div>
          {PROJECTS.map((p, i) => <Card key={p.id} p={p} i={i} />)}
        </div>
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
