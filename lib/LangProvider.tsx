"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { content, Lang, Content } from "./content";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Content };
const LangCtx = createContext<Ctx>({ lang: "fr", setLang: () => {}, t: content.fr });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");
  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved === "fr" || saved === "en") setLangState(saved);
    else if (navigator.language.startsWith("en")) setLangState("en");
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (l: Lang) => { setLangState(l); localStorage.setItem("lang", l); };
  return <LangCtx.Provider value={{ lang, setLang, t: content[lang] }}>{children}</LangCtx.Provider>;
}
export const useLang = () => useContext(LangCtx);
