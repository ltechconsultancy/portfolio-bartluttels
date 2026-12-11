import { useLang } from '../i18n/LanguageContext'
import { useTheme } from '../hooks/useTheme'

export default function Nav() {
  const { lang, setLang, t } = useLang()
  const { pref, cycle } = useTheme()
  const themeLabel = t.theme[pref]
  return (
    <header className="nav">
      <div className="wrap">
        <a className="brand" href="#top" aria-label="Bart Luttels, naar boven"><i className="sq" />Bart Luttels</a>
        <nav className="nav-links" aria-label="Menu">
          <a href="#werk">{t.nav.work}</a>
          <a href="#werkwijze">{t.nav.approach}</a>
          <a href="#ervaring">{t.nav.experience}</a>
          <a href="#zeroplex">{t.nav.zeroplex}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className="nav-tools">
          <div className="seg" role="group" aria-label="Taal / Language">
            <button type="button" className={lang === 'nl' ? 'on' : ''} onClick={() => setLang('nl')} aria-pressed={lang === 'nl'}>NL</button>
            <button type="button" className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
          </div>
          <button type="button" className="btn btn-sm" onClick={cycle} aria-label={`${t.theme.label}: ${themeLabel}`} title={`${t.theme.label}: ${themeLabel}`}>
            <i className="theme-dot" /><span>{themeLabel}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
