import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { ar } from './locales/ar';
import { en } from './locales/en';

/**
 * i18n bootstrap. Default language is Arabic to match product UI.
 * Nested objects from locale files are used as resources (no flat key dump).
 */
void i18n.use(initReactI18next).init({
  compatibilityJSON: 'v4',
  lng: 'ar',
  fallbackLng: 'ar',
  resources: {
    ar: { translation: ar },
    en: { translation: en },
  },
  interpolation: {
    escapeValue: false,
  },
});

export { i18n };
export type { TranslationDictionary } from './locales/ar';
