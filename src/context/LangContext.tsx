import { createContext, useContext, useEffect } from 'react'
import type { ReactNode } from 'react'

export type Lang = 'en' | 'ru'

interface LangContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
}

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({ children, lang }: { children: ReactNode; lang: Lang }) {
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (next: Lang) => {
    if (lang === next) return
    const url = new URL(location.href)
    url.pathname = next === 'en' ? '/en' + (url.pathname === '/' ? '' : url.pathname) : url.pathname.slice(3) || '/'
    location.assign(url)
  }

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within LangProvider')
  return ctx
}

/** Перевод: t('English text', 'Русский текст') по текущему языку */
export function useT() {
  const { lang } = useLang()
  return (en: string, ru: string): string => (lang === 'ru' ? ru : en)
}
