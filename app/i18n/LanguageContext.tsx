import { createContext, useContext, useState } from "react";
import enHome from "./English/home.json";
import enTopbar from "./English/topbar.json";
import esHome from "./Spanish (Latin)/home.json";
import esTopbar from "./Spanish (Latin)/topbar.json";
import svHome from "./Swedish/home.json";
import svTopbar from "./Swedish/topbar.json";

const translations = {
  es: { home: esHome, topbar: esTopbar },
  sv: { home: svHome, topbar: svTopbar },
  en: { home: enHome, topbar: enTopbar },
};

export type Lang = keyof typeof translations;
export const LANGS = Object.keys(translations) as Lang[];

const LanguageContext = createContext({
  lang: "es" as Lang,
  setLang: (_lang: Lang) => {},
  t: translations.es,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("es");

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
