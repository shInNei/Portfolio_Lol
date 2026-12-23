import React, { createContext, useContext, useState } from 'react';

const VALID_LANGS = ['vi', 'en', 'jp'];

const LanguageContext = createContext({
  lang: 'vi',
  setLang: () => {},
  t: (map) => map?.vi || '',
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('lol-wrapped-lang');
      return VALID_LANGS.includes(saved) ? saved : 'vi';
    } catch {
      return 'vi';
    }
  });

  const handleSetLang = (next) => {
    if (!VALID_LANGS.includes(next)) return;
    setLang(next);
    try {
      localStorage.setItem('lol-wrapped-lang', next);
    } catch {
      // ignore storage errors
    }
  };

  const t = (map) => {
    if (!map) return '';
    return map[lang] ?? map.en ?? map.vi ?? '';
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: handleSetLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
