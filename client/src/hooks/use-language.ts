import { useState, useEffect } from 'react';

export type Language = 'en' | 'hi' | 'mr';

export function useLanguage() {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('cropai-language') as Language;
    if (savedLang && ['en', 'hi', 'mr'].includes(savedLang)) {
      setLanguage(savedLang);
    }
  }, []);

  const changeLanguage = (newLang: Language) => {
    setLanguage(newLang);
    localStorage.setItem('cropai-language', newLang);
  };

  return { language, changeLanguage };
}
