import en from '@/locales/en/translation.json'
import hiLatn from '@/locales/hi-Latn/translation.json'
import { safeStorage } from '@/utils/safeStorage'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

export type InterfaceLanguage = 'en' | 'hi-Latn'

const STORAGE_KEY = 'interfaceLanguage'

// Both files must have the same keys, so a missing translation fails the type check.
const translations: Record<InterfaceLanguage, typeof en> = { en, 'hi-Latn': hiLatn as typeof en }

/**
 * AngreziKeys is for Hinglish speakers preparing for IELTS, so it starts in Hinglish, whatever the language of the browser is.
 * English is a choice, and only a choice is saved. A saved Chinese ('zh') choice from before maps to Hinglish.
 */
const getInitialLanguage = (): InterfaceLanguage => {
  const v = safeStorage.getItem(STORAGE_KEY)
  if (v === 'zh') return 'hi-Latn'
  return v === 'en' || v === 'hi-Latn' ? v : 'hi-Latn'
}

function updateDocument(language: string) {
  document.documentElement.lang = language === 'en' ? 'en' : 'hi-Latn'
  document.title = i18n.t('app.pageTitle')
}

i18n.on('languageChanged', updateDocument)

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: translations.en },
    'hi-Latn': { translation: translations['hi-Latn'] },
  },
  lng: getInitialLanguage(),
  fallbackLng: 'en',
  // The resources are bundled, so there is nothing to wait for.
  initImmediate: false,
  interpolation: { escapeValue: false },
})

// The introduction can change the language, in another tab or while this page waits behind it in the history.
function followLanguage() {
  const saved = safeStorage.getItem(STORAGE_KEY)
  const next = saved === 'zh' ? 'hi-Latn' : saved
  if ((next === 'en' || next === 'hi-Latn') && next !== i18n.language) i18n.changeLanguage(next)
}
window.addEventListener('storage', ({ key }) => key === STORAGE_KEY && followLanguage())
window.addEventListener('pageshow', ({ persisted }) => persisted && followLanguage())

export function changeInterfaceLanguage(language: InterfaceLanguage) {
  safeStorage.setItem(STORAGE_KEY, language)
  i18n.changeLanguage(language)
}

export default i18n
