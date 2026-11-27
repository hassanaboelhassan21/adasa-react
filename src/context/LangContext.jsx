import { createContext, useContext, useEffect, useState } from "react";
import { translations, categoryNamesEn } from "../i18n/translations";

const LangContext = createContext(null);

export function LangProvider({ children }) {
  // Read the saved language from localStorage, default is Arabic
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "ar");

  // Whenever the language changes, update <html> direction and save it
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === "ar" ? "en" : "ar"));

  // Category names come in Arabic from the JSON, so we translate them here
  const catLabel = (name) =>
    lang === "ar" ? name : categoryNamesEn[name] || name;

  return (
    <LangContext.Provider
      value={{ lang, t: translations[lang], toggleLang, catLabel }}
    >
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
