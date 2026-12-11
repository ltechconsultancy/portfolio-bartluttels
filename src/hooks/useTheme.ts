import { useEffect, useState } from 'react'
export type ThemePref = 'auto' | 'light' | 'dark'

function read(): ThemePref {
  try {
    const s = localStorage.getItem('bl_theme')
    if (s === 'light' || s === 'dark' || s === 'auto') return s
  } catch {}
  return 'auto'
}

export function useTheme() {
  const [pref, setPref] = useState<ThemePref>(read)
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = pref === 'dark' || (pref === 'auto' && media.matches)
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0a0a0a' : '#fafafa')
    }
    apply()
    try { localStorage.setItem('bl_theme', pref) } catch {}
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [pref])
  const cycle = () => setPref(p => (p === 'auto' ? 'light' : p === 'light' ? 'dark' : 'auto'))
  return { pref, cycle }
}
