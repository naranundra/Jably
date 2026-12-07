import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { load, save } from '@/lib/storage'
import mn from './mn.json'
import kr from './kr.json'

const setHtmlLang = (lng) => { document.documentElement.lang = lng === 'kr' ? 'ko' : 'mn' }

i18n.use(initReactI18next).init({
  resources: { mn: { translation: mn }, kr: { translation: kr } },
  lng: load('lang', 'mn') === 'kr' ? 'kr' : 'mn',
  fallbackLng: 'mn',
  interpolation: { escapeValue: false },
})
setHtmlLang(i18n.language)
i18n.on('languageChanged', (lng) => { save('lang', lng); setHtmlLang(lng) })

export default i18n
