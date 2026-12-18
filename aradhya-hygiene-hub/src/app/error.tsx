"use client";
import { RefreshCw, Sprout } from "lucide-react";
import { useLanguage } from "@/components/language";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useLanguage();
  return <main className="auth-page"><div className="empty-state" style={{ margin: "auto", maxWidth: 600, width: "100%", background: "white" }}><Sprout size={42} strokeWidth={1.3} /><h1 style={{ fontSize: 29 }}>{t("A small pause in the routine.", "दिनचर्या में छोटा सा विराम।")}</h1><p>{t("We couldn’t load this page right now. Please try again in a moment — your saved enquiries are safe.", "अभी यह पेज लोड नहीं हो पाया। थोड़ी देर में फिर कोशिश करें — आपकी सेव हुई पूछताछ सुरक्षित है।")}</p><button className="button button-primary" onClick={reset}><RefreshCw size={17} />{t("Try again", "फिर कोशिश करें")}</button></div></main>;
}
