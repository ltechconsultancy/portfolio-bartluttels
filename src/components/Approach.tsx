import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'
import Reveal, { Stagger, Item } from './Reveal'

function Counter({ n, suffix }: { n: number; suffix: string }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const rm = useReducedMotion()
  const [v, setV] = useState(rm ? n : 0)
  useEffect(() => {
    if (!inView || rm) return
    const c = animate(0, n, { duration: 1.4, ease: [0.16, 1, 0.3, 1], onUpdate: x => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, n, rm])
  return <b ref={ref}>{v}{suffix}</b>
}

export default function Approach() {
  const { t } = useLang()
  return (
    <section className="section" id="werkwijze">
      <div className="wrap">
        <div className="section-head">
          <Reveal dir="pop"><p className="kicker kicker-accent">{t.approach.kicker}</p></Reveal>
          <Reveal dir="left"><h2 className="h2">{t.approach.title}</h2></Reveal>
          <Reveal delay={0.1}><p className="lead">{t.approach.lead}</p></Reveal>
        </div>

        <Stagger className="steps" gap={0.14}>
          {t.approach.steps.map((s, i) => (
            <Item key={i} dir="slam" className={`step${i === 1 ? ' on' : ''}`}>
              <span className="num">0{i + 1}</span>
              <h3 className="h3">{s.t}</h3>
              <p>{s.d}</p>
            </Item>
          ))}
        </Stagger>

        <div style={{ height: 'clamp(2rem, 5vw, 4rem)' }} />

        <Stagger className="stats" gap={0.1}>
          {t.approach.stats.map((s, i) => (
            <Item key={i} dir="pop" className={`stat${i === 3 ? ' on' : ''}`}>
              <Counter n={s.n} suffix={s.suffix} />
              <span>{s.l}</span>
            </Item>
          ))}
        </Stagger>

        <div style={{ height: 'clamp(2rem, 5vw, 4rem)' }} />

        <Reveal dir="pop"><p className="kicker">{t.approach.toolsKicker}</p></Reveal>
        <div style={{ height: '1rem' }} />
        <Stagger className="tools" gap={0.04}>
          {t.ticker.map(tool => (
            <Item key={tool} dir="pop" as="span" className="badge badge-ink">{tool}</Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
