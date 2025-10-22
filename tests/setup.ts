// tests/setup.ts
import '@testing-library/jest-dom'

// matchMedia stub
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
})

// optionale ENV-Stubs
process.env.VITE_SUPABASE_URL ||= 'http://localhost:54321'
process.env.VITE_SUPABASE_ANON_KEY ||= 'test_anon_key'

// i18n Minimal-Init (falls echte i18n-Datei im Test nicht gebraucht wird)
import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'
if (!i18next.isInitialized) {
  await i18next.use(initReactI18next).init({
    lng: 'de',
    fallbackLng: 'de',
    resources: {
      de: { translation: { 'Jetzt starten': 'Jetzt starten' } },
      en: { translation: { 'Jetzt starten': 'Get started' } },
    },
    interpolation: { escapeValue: false },
  })
}
