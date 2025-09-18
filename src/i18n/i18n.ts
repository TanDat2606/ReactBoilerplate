import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import common_en from './locales/en/common.json';
import common_vi from './locales/vi/common.json';
import home_en from './locales/en/home.json';
import home_vi from './locales/vi/home.json';
import auth_en from './locales/en/auth.json';
import auth_vi from './locales/vi/auth.json';

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        common: common_en,
        home: home_en,
        auth: auth_en,
      },
      vi: {
        common: common_vi,
        home: home_vi,
        auth: auth_vi,
      },
    },
    fallbackLng: 'vi',
    supportedLngs: ['vi', 'en'],
    defaultNS: 'common',      
    ns: ['common', 'home', 'auth'], 
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'htmlTag', 'navigator', 'querystring'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng',
    },
  });

export default i18n;
