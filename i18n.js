import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './src/lng/en.json'
import es from './src/lng/es.json'

i18next.use(initReactI18next).init({
  resources: {
    en: {
      translation: en
    },
    es: {
      translation: es
    }
  },
  lng: localStorage.getItem('lng') || 'es',
  fallbackLng: 'es'
})

export default i18next

document.documentElement.lang = i18next.language
i18next.on('languageChanged', (lng) => { document.documentElement.lang = lng })
