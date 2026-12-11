import { useLang } from '../i18n/LanguageContext'
import Reveal, { Stagger, Item } from './Reveal'

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg"><path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
)

const LINKS = [
  { key: 'zeroplex', label: 'ZeroPlex', href: 'https://zeroplex.nl', icon: <img src="/img/zeroplex-icon.png" alt="" width={48} height={48} className="icon-img" /> },
  { key: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/bart-luttels', icon: <LinkedInIcon /> },
] as const

export default function Contact() {
  const { t } = useLang()
  return (
    <section className="section" id="contact">
      <div className="wrap">
        <div className="section-head">
          <Reveal dir="pop"><p className="kicker kicker-accent">{t.contact.kicker}</p></Reveal>
          <Reveal dir="left"><h2 className="h2">{t.contact.title}</h2></Reveal>
        </div>
        <Stagger className="contact-icons" gap={0.1}>
          {LINKS.map(l => (
            <Item key={l.key} dir="slam">
              <a className="contact-icon" href={l.href} target="_blank" rel="noopener" aria-label={l.label} title={l.label}>
                {l.icon}
              </a>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
