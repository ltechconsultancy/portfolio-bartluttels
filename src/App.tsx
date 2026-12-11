import { motion, useScroll, useSpring } from 'framer-motion'
import { LanguageProvider, useLang } from './i18n/LanguageContext'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Approach from './components/Approach'
import Work from './components/Work'
import Experience from './components/Experience'
import Cta from './components/Cta'
import Contact from './components/Contact'

function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} {t.footer.rights}</span>
        <span>{t.footer.cookies}</span>
        <span>{t.footer.built}</span>
      </div>
    </footer>
  )
}

function Page() {
  const { t } = useLang()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return (
    <>
      <motion.div className="progress" style={{ scaleX }} aria-hidden={true} />
      <Nav />
      <main>
        <Hero />
        <Ticker items={t.ticker} />
        <Work />
        <Approach />
        <Experience />
        <Cta />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  )
}
