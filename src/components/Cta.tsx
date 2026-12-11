import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useLang } from '../i18n/LanguageContext'
import Reveal, { Stagger, Item } from './Reveal'
import Magnetic from './Magnetic'

export default function Cta() {
  const { t } = useLang()
  const rm = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x1 = useTransform(scrollYProgress, [0, 1], rm ? ['0%', '0%'] : ['5%', '-4%'])
  const x2 = useTransform(scrollYProgress, [0, 1], rm ? ['0%', '0%'] : ['-3%', '7%'])
  return (
    <section className="cta" id="zeroplex" ref={ref}>
      <div className="wrap cta-grid">
        <div className="stack">
          <Reveal dir="pop"><p className="kicker">{t.cta.kicker}</p></Reveal>
          <h2 className="mega" style={{ overflow: 'hidden' }}>
            <motion.span className="word" style={{ x: x1 }}>{t.cta.l1}</motion.span>
            <motion.span className="word stroke" style={{ x: x2 }}>{t.cta.l2}</motion.span>
          </h2>
          <Reveal><p className="lead" style={{ maxWidth: '56ch' }}>{t.cta.lead}</p></Reveal>
          <Reveal dir="slam">
            <Magnetic><a className="btn btn-dark btn-xl" href="https://zeroplex.nl" target="_blank" rel="noopener">{t.cta.btn} →</a></Magnetic>
          </Reveal>
        </div>
        <Stagger className="cta-offers" gap={0.12}>
          <Item dir="pop" as="span"><p className="kicker">{t.cta.offersKicker}</p></Item>
          {t.cta.offers.map(o => (
            <Item key={o.t} dir="right" as="div">
              <a className="offer" href={o.href} target="_blank" rel="noopener"><b>{o.t}</b><span>{o.d}</span></a>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
