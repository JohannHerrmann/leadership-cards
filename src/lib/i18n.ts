// src/lib/i18n.ts
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  de: {
    common: {
      getStarted: 'Jetzt starten',
      viewCards: 'Karten ansehen',
    },
  },
  en: {
    common: {
      getStarted: 'Get started',
      viewCards: 'View cards',
    },
  },
}

if (!i18n.isInitialized) {
  i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: localStorage.getItem('preferred_language') || 'de',
      fallbackLng: 'de',
      ns: ['common'],
      defaultNS: 'common',
      interpolation: { escapeValue: false },
    })
    .catch((e) => {
      // eslint-disable-next-line no-console
      console.warn('i18n init error', e)
    })
}

export default i18n
