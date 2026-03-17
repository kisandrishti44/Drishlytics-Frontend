import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { defaultLanguage, translations } from '../i18n/translations'

const storageKey = 'drishlytics.language'
const I18nContext = createContext(null)

function getValue(target, path) {
  return path.split('.').reduce((accumulator, part) => accumulator?.[part], target)
}

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem(storageKey) || defaultLanguage)

  useEffect(() => {
    localStorage.setItem(storageKey, language)
    document.documentElement.lang = language
  }, [language])

  const value = useMemo(() => {
    const t = (path, fallback = path) => getValue(translations[language], path) ?? getValue(translations.en, path) ?? fallback

    return {
      language,
      setLanguage,
      t,
      dictionary: translations[language] ?? translations.en,
    }
  }, [language])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)

  if (!context) {
    throw new Error('useI18n must be used within I18nProvider')
  }

  return context
}
