"use client";
import Link from "next/link";
import { ArrowLeft, Leaf } from "lucide-react";
import { useLanguage, LanguageSwitcher } from "@/components/language";
import { Brand } from "@/components/site";
export default function NotFound() {
  const { t } = useLanguage();
  return <main className="auth-page"><header className="auth-header"><Brand /><LanguageSwitcher /></header><div className="empty-state" style={{ margin: "auto", width: "100%", maxWidth: 640, padding: "65px 30px", background: "white" }}><Leaf size={42} strokeWidth={1.3} /><span className="eyebrow">404 · {t("A LITTLE OFF THE BEATEN PATH", "आप रास्ते से थोड़ा भटक गए हैं")}</span><h1 style={{ fontSize: 36, letterSpacing: -1 }}>{t("Let’s get you back on track.", "चलिए सही पेज पर वापस चलें।")}</h1><p>{t("This page isn’t on our supply list. Your next hassle-free month is still just a click away.", "यह पेज हमारी सूची में नहीं है। आपका बेफ़िक्र महीना बस एक क्लिक दूर है।")}</p><Link className="button button-primary" href="/"><ArrowLeft size={17} />{t("Back to home", "होम पर वापस जाएं")}</Link></div></main>;
}
