"use client";

import { useLanguage, type Language } from '@/hooks/useLanguage';
import ptTranslations from './pt.json';
import enTranslations from './en.json';

type TranslationMap = Record<string, any>;

const translations: Record<string, TranslationMap> = {
  'pt-BR': ptTranslations,
  'en-US': enTranslations,
};

/**
 * Registers a new language in the translation system.
 * @param languageCode - Language code (e.g. 'fr-FR', 'es-ES')
 * @param translationData - Object containing the translations
 * @returns Whether registration succeeded
 */
export const registerLanguage = (languageCode: string, translationData: TranslationMap): boolean => {
  if (!languageCode || typeof languageCode !== 'string') {
    console.error('O código do idioma deve ser uma string válida');
    return false;
  }
  
  if (!translationData || typeof translationData !== 'object') {
    console.error('As traduções devem ser um objeto válido');
    return false;
  }
  
  translations[languageCode] = translationData;
  return true;
};

export const useTranslation = () => {
  const { language } = useLanguage();
  
  const t = (key: string): string => {
    if (!translations[language]) {
      console.warn(`Translation not found for language: ${language}`);
      
      const fallbackLanguage: Language = translations['en-US'] ? 'en-US' : 'pt-BR';
      if (!translations[fallbackLanguage] || !translations[fallbackLanguage][key]) {
        return key;
      }
      return translations[fallbackLanguage][key];
    }
    
    if (!translations[language][key]) {
      console.warn(`Translation key not found: ${key} in language: ${language}`);

      if (language !== 'en-US' && translations['en-US'] && translations['en-US'][key]) {
        return translations['en-US'][key];
      }
      return key;
    }
    
    return translations[language][key];
  };
  
  return { t, language };
};