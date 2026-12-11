import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../i18n/LanguageContext'
import Magnetic from './Magnetic'
import Picture from './Picture'

const LETTER = { type: 'spring', stiffness: 520, damping: 30, mass: 0.8 } as const

function Mega({ word, delay }: { word: string; delay: number }) {
  const rm = useReducedMotion()
  return (
    <span className="word" aria-hidden={true}>
      {word.split('').map((ch, i) => (
        <motion.span
          key={i}
          className={`ch${ch === ' ' ? ' space' : ''}`}
          initial={rm ? false : { y: '110%', rotate: 9, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          transition={{ ...LETTER, delay: delay + i * 0.045 }}
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </span>
  )
}

const BLOCKS = ['b-ink', 'b-acc', 'b-paper', 'b-acc', 'b-ink', 'b-paper', 'b-ink', 'b-acc', 'b-ink', 'b-paper', 'b-acc', 'b-paper', 'b-ink', 'b-acc', 'b-ink']

export default function Hero() {
  const { t } = useLang()
  const rm = useReducedMotion()
  const { scrollY } = useScroll()
  const yText = useTransform(scrollY, [0, 600], [0, rm ? 0 : -80])
  const yPhoto = useTransform(scrollY, [0, 600], [0, rm ? 0 : 60])
  const rot = useTransform(scrollY, [0, 600], [-6, rm ? -6 : 14])

  const pop = (d: number) => ({
    initial: rm ? false : { scale: 0, rotate: -20, opacity: 0 },
    animate: { scale: 1, rotate: 0, opacity: 1 },
    transition: { type: 'spring', stiffness: 480, damping: 18, delay: d },
  })

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <motion.div className="hero-copy" style={{ y: yText }}>
          <motion.p className="kicker" {...pop(0.1)}>{t.hero.kicker}</motion.p>
          <h1 className="mega">
            <span className="sr-only">{t.hero.line1} {t.hero.line2}</span>
            <Mega word={t.hero.line1} delay={0.2} />
            <Mega word={t.hero.line2} delay={0.4} />
          </h1>
          <motion.p className="lead" initial={rm ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, type: 'spring', stiffness: 200, damping: 22 }}>
            {t.hero.lead}
          </motion.p>
          <motion.div className="hero-cta" initial={rm ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, type: 'spring', stiffness: 200, damping: 22 }}>
            <Magnetic><a className="btn btn-primary btn-xl" href="#werk">{t.hero.cta1}</a></Magnetic>
            <Magnetic><a className="btn btn-dark btn-xl" href="https://zeroplex.nl" target="_blank" rel="noopener">{t.hero.cta2}</a></Magnetic>
          </motion.div>
        </motion.div>

        <motion.div className="hero-visual" style={{ y: yPhoto }}>
          <div className="blocks" aria-hidden={true}>
            {BLOCKS.map((c, i) => (
              <motion.i key={i} className={c} initial={rm ? false : { scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 600, damping: 22, delay: 0.3 + (i % 5) * 0.06 + Math.floor(i / 5) * 0.1 }} />
            ))}
          </div>
          <motion.div className="photo-frame" initial={rm ? false : { scale: 1.15, rotate: -4, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 380, damping: 24, delay: 0.35 }}>
            <Picture src="bart" widths={[260, 520]} alt="Bart Luttels" eager sizes="(min-width: 900px) 420px, 80vw" width={520} height={520} />
          </motion.div>
          <motion.span className="sticker" style={{ top: -14, left: -18, rotate: rot }} {...pop(0.9)}>{t.hero.sticker1}</motion.span>
          <motion.span className="sticker sticker-paper" style={{ bottom: 28, left: -26, rotate: 4 }} {...pop(1.05)}>{t.hero.sticker2}</motion.span>
          <motion.span className="sticker sticker-yellow" style={{ bottom: -18, right: -14, rotate: -4 }} {...pop(1.2)}>{t.hero.sticker3}</motion.span>
        </motion.div>
      </div>
      <div className="scroll-hint" aria-hidden={true}>
        <motion.i animate={rm ? undefined : { y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }} />
        {t.hero.scroll}
      </div>
    </section>
  )
}
