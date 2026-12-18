"use client";
import Link from "next/link";
import { useLanguage } from "./language";

export function WhatsAppIcon({ size = 21 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.4 3.6a11.7 11.7 0 0 0-18.3 14L.6 23.4l5.9-1.5A11.7 11.7 0 0 0 20.4 3.6ZM12 21a9 9 0 0 1-4.6-1.2l-.3-.2-3.4.9.9-3.3-.2-.3A9 9 0 1 1 12 21Z" fill="currentColor"/><path d="M8.2 6.7c-.2-.5-.5-.5-.8-.5H6.9c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.3s1 2.6 1.2 2.8c.1.2 2 3.1 4.8 4.3 2.3 1 2.8.8 3.3.7.5 0 1.7-.7 1.9-1.4.3-.6.3-1.2.2-1.4-.1-.1-.3-.2-.7-.4l-2-1c-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.7-1.7-2-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.5l-.9-2.1Z" fill="currentColor"/></svg>;
}

function AradhyaMark({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className="aradhya-mark">
      <rect width="64" height="64" rx="18" fill="#1F2D5C" />
      <path d="M32 14L18 48H25.2L28.3 40.2H35.7L38.8 48H46L32 14Z" fill="white" fillOpacity="0.96"/>
      <path d="M32 24.5L28.8 34H35.2L32 24.5Z" fill="#1F2D5C"/>
      <path d="M22 50H42" stroke="#D9A441" strokeWidth="2.4" strokeLinecap="round"/>
    </svg>
  );
}

export function Brand({ companyName = "Aradhya Enterprises", inverse = false }: { companyName?: string; inverse?: boolean }) {
  const { t } = useLanguage();
  const isAradhya = companyName === "Aradhya Enterprise" || companyName === "Aradhya Enterprises";
  return (
    <Link href="/" className={`brand brand-logo ${inverse ? "brand-inverse" : ""}`} aria-label={t(`${companyName} home`, `${companyName} होम`)}>
      {isAradhya ? (
        <>
          <AradhyaMark />
          <span className="brand-type brand-type-aradhya">
            <span className="brand-name-aradhya">ARADHYA</span>
            <span className="brand-enterprise brand-enterprise-gold"><span className="brand-line" />ENTERPRISES<span className="brand-line" /></span>
          </span>
        </>
      ) : (
        <>
          <span className="brand-mark-fallback"><AradhyaMark size={42} /></span>
          <span className="brand-type">
            <span className="brand-word custom-brand">{companyName}</span>
            <span className="brand-tagline">{t("CLEANLINESS, ON REPEAT.", "स्वच्छता, हर महीने।")}</span>
          </span>
        </>
      )}
    </Link>
  );
}
