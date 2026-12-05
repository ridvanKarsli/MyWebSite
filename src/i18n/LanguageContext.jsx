import { createContext, useContext, useMemo } from 'react';
import { content } from './content';
import { localizePath } from './paths';

const LanguageContext = createContext(null);

export function LanguageProvider({ language, children }) {
  const value = useMemo(
    () => ({
      language,
      t: content[language],
      path: (p) => localizePath(p, language),
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage, LanguageProvider içinde kullanılmalı');
  return ctx;
}
