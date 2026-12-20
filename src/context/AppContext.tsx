import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { readStorage, writeStorage } from '../helpers'
import { dict, type Dict } from '../i18n'
import type { Lang, Theme } from '../types'

interface AppState {
  lang: Lang
  theme: Theme
  t: Dict
  toggleLang: () => void
  toggleTheme: () => void
}

const Ctx = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const s = readStorage('lang')
    return s === 'pt' || s === 'en' ? s : navigator.language.startsWith('pt') ? 'pt' : 'en'
  })
  const [theme, setTheme] = useState<Theme>(() => {
    const s = readStorage('theme')
    return s === 'dark' || s === 'light' ? s : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.documentElement.dataset.theme = theme
    writeStorage('lang', lang)
    writeStorage('theme', theme)
  }, [lang, theme])

  const value: AppState = {
    lang,
    theme,
    t: dict[lang],
    toggleLang: () => setLang(l => (l === 'pt' ? 'en' : 'pt')),
    toggleTheme: () => setTheme(m => (m === 'dark' ? 'light' : 'dark')),
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useApp fora do AppProvider')
  return v
}
