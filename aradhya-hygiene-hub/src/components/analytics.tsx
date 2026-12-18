"use client";
import Script from "next/script";
import { useEffect, useState } from "react";
import { useLanguage } from "./language";
export default function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  const { t } = useLanguage(); const [consent, setConsent] = useState<string | null>("loading");
  useEffect(() => { try { setConsent(localStorage.getItem("nirmal-analytics")); } catch { setConsent(null); } }, []);
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;
  function choose(value: string) { try { localStorage.setItem("nirmal-analytics", value); } catch {} setConsent(value); }
  return <>{consent === "accepted" && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" /><Script id="google-analytics" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${id}', { anonymize_ip: true });`}</Script></>}{consent === null && <div className="cookie-banner" role="region" aria-label={t("Analytics preferences", "एनालिटिक्स की पसंद")}><h3>{t("A little insight, with your permission.", "आपकी अनुमति से थोड़ी जानकारी।")}</h3><p>{t("Optional analytics help us improve this website. Essential language and login cookies work without accepting analytics.", "वैकल्पिक एनालिटिक्स वेबसाइट बेहतर बनाने में मदद करते हैं। भाषा और लॉगिन की ज़रूरी कुकीज़ बिना इसे स्वीकार किए काम करती हैं।")}</p><div><button className="button button-primary" onClick={() => choose("accepted")}>{t("Accept analytics", "एनालिटिक्स स्वीकार करें")}</button><button className="button button-outline" onClick={() => choose("declined")}>{t("No thanks", "नहीं, धन्यवाद")}</button></div></div>}</>;
}
