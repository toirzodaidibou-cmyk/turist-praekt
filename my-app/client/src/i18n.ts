import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en.json';
import tg from './locales/tg.json';
import ru from './locales/ru.json';
import uz from './locales/uz.json';
import zh from './locales/zh.json';
import tr from './locales/tr.json';
import de from './locales/de.json';
import fr from './locales/fr.json';
import ky from './locales/ky.json';
import hi from './locales/hi.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      tg: { translation: tg },
      ru: { translation: ru },
      uz: { translation: uz },
      zh: { translation: zh },
      tr: { translation: tr },
      de: { translation: de },
      fr: { translation: fr },
      ky: { translation: ky },
      hi: { translation: hi },
    },
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
