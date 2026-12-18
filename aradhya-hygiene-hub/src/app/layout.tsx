import type { Metadata } from "next";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { LanguageProvider } from "@/components/language";
import Analytics from "@/components/analytics";
import "./globals.css";
import "./commerce.css";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Aradhya Enterprises | Your Monthly Hygiene Supply Partner",
  description: "Clean spaces. Hassle-free supplies. Every month. Monthly cleaning and hygiene supplies for PGs, hostels, clinics, and businesses in India.",
};
export default async function RootLayout({ children }: { children: ReactNode }) {
  const language = (await cookies()).get("nirmal-language")?.value === "hi" ? "hi" : "en";
  return <html lang={language}><head><link rel="stylesheet" href="/fonts/fonts.css" /></head><body><LanguageProvider initialLanguage={language}>{children}<Analytics /></LanguageProvider></body></html>;
}
