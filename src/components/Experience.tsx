import { useLang } from '../i18n/LanguageContext'
import { EXPERIENCE } from '../data/experience'
import Reveal, { Stagger, Item } from './Reveal'

export default function Experience() {
  const { t, lang } = useLang()
  return (
    <section className="section" id="ervaring">
      <div className="wrap">
        <div className="section-head">
          <Reveal dir="pop"><p className="kicker kicker-accent">{t.experience.kicker}</p></Reveal>
          <Reveal dir="left"><h2 className="h2">{t.experience.title}</h2></Reveal>
        </div>
        <Stagger className="xp" gap={0.08} amount={0.1}>
          {EXPERIENCE.map((x, i) => (
            <Item key={i} dir="left" className={`xp-item${x.accent ? ' on' : ''}`}>
              <div className="xp-when">{x.when[lang]}</div>
              <div className="xp-body">
                <div className="org">{x.org}{x.place ? <span className="muted"> · {x.place}</span> : null}</div>
                <span className={`badge role${x.accent ? ' badge-accent' : ''}`}>{x.role[lang]}</span>
                <p>{x.body[lang]}</p>
              </div>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
