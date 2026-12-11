import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { Lang, TEXT, Text } from './text'

interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: Text }
const LanguageContext = createContext<Ctx>({ lang: 'nl', setLang: () => {}, t: TEXT.nl })

function initial(): Lang {
  try {
    const s = localStorage.getItem('bl_lang')
    if (s === 'nl' || s === 'en') return s
  } catch {}
  return /^en/i.test(navigator.language || '') ? 'en' : 'nl'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial)
  const setLang = (l: Lang) => {
    setLangState(l)
    try { localStorage.setItem('bl_lang', l) } catch {}
  }
  useEffect(() => { document.documentElement.setAttribute('lang', lang) }, [lang])
  return <LanguageContext.Provider value={{ lang, setLang, t: TEXT[lang] }}>{children}</LanguageContext.Provider>
}

export const useLang = () => useContext(LanguageContext)
