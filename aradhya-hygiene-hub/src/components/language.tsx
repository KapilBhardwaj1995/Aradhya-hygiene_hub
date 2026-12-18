"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Language } from "@/lib/types";

const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void; t: (en: string, hi: string) => string }>({ language: "en", setLanguage: () => {}, t: en => en });
export function LanguageProvider({ children, initialLanguage = "en" }: { children: ReactNode; initialLanguage?: Language }) {
  const [language, updateLanguage] = useState<Language>(initialLanguage);
  const router = useRouter();
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  function setLanguage(value: Language) {
    updateLanguage(value);
    try { localStorage.setItem("nirmal-language", value); } catch {}
    document.cookie = `nirmal-language=${value}; path=/; max-age=31536000; SameSite=Lax`;
    document.documentElement.lang = value;
    router.refresh();
  }
  return <LanguageContext.Provider value={{ language, setLanguage, t: (en, hi) => language === "hi" ? hi : en }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);
export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  return <div className="language-switch" aria-label={t("Choose language", "भाषा चुनें")}><button type="button" className={language === "en" ? "selected" : ""} onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button><span /><button type="button" lang="hi" className={language === "hi" ? "selected" : ""} onClick={() => setLanguage("hi")} aria-pressed={language === "hi"}>हिंदी</button></div>;
}
