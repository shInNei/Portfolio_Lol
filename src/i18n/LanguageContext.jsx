import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext({
  lang: 'vi',
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('lol-wrapped-lang') || 'vi';
    } catch {
      return 'vi';
    }
  });

  const handleSetLang = (next) => {
    setLang(next);
    try {
      localStorage.setItem('lol-wrapped-lang', next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleLang = () => handleSetLang(lang === 'vi' ? 'en' : 'vi');

  return (
    <LanguageContext.Provider value={{ lang, setLang: handleSetLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
