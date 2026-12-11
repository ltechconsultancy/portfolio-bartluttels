import { useLang } from '../i18n/LanguageContext'
import Reveal, { Stagger, Item } from './Reveal'

const LINKS = [
  { key: 'email', value: 'info@ltechconsultancy.nl', href: 'mailto:info@ltechconsultancy.nl' },
  { key: 'phone', value: '06 81482521', href: 'tel:+31681482521' },
  { key: 'linkedin', value: 'linkedin.com/in/bart-luttels', href: 'https://linkedin.com/in/bart-luttels' },
  { key: 'ltech', value: 'ltechconsultancy.nl', href: 'https://ltechconsultancy.nl' },
] as const

export default function Contact() {
  const { t } = useLang()
  return (
    <section className="section" id="contact">
      <div className="wrap">
        <div className="section-head">
          <Reveal dir="pop"><p className="kicker kicker-accent">{t.contact.kicker}</p></Reveal>
          <Reveal dir="left"><h2 className="h2">{t.contact.title}</h2></Reveal>
          <Reveal delay={0.1}><p className="lead">{t.contact.lead}</p></Reveal>
        </div>
        <Stagger className="contact-grid" gap={0.1}>
          {LINKS.map(l => (
            <Item key={l.key} dir="slam">
              <a className="contact-card" href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noopener">
                <small>{t.contact[l.key]}</small><b>{l.value}</b>
              </a>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
