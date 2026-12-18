import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aradhya Hygiene | Complete Hygiene & Facility Supplies",
  description: "Reliable monthly hygiene, cleaning and facility supply solutions for businesses, clinics, hostels, offices and institutions."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
