import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getPublicData } from "./data";
const titles: Record<string, [string, string]> = {
  home: ["Monthly Hygiene & Cleaning Supplies in India", "भारत में मासिक स्वच्छता और सफ़ाई सामग्री"],
  products: ["Bulk Hygiene & Housekeeping Products", "थोक स्वच्छता और हाउसकीपिंग उत्पाद"],
  offers: ["Special Offers & Monthly Cleaning Supply Combos", "विशेष ऑफर और मासिक सफ़ाई सामग्री कॉम्बो"],
  packages: ["Monthly Cleaning Supply Subscription Packages", "मासिक सफ़ाई सामग्री सदस्यता पैकेज"],
  "who-we-serve": ["Supplies for PGs, Hostels, Clinics & Offices", "पीजी, हॉस्टल, क्लिनिक और ऑफ़िस की सामग्री"],
  "how-it-works": ["How Our Monthly Hygiene Subscription Works", "मासिक स्वच्छता सामग्री सेवा कैसे काम करती है"],
  contact: ["Get a Free Monthly Supply Quote", "मासिक सामग्री का मुफ़्त कोटेशन पाएं"],
  privacy: ["Privacy Policy", "गोपनीयता नीति"],
};
export async function pageMetadata(page: string): Promise<Metadata> {
  const hi = (await cookies()).get("nirmal-language")?.value === "hi";
  let brand = "Aradhya Enterprises";
  try {
    brand = (await getPublicData()).settings.companyName;
  } catch {
    // Use default brand when database is unavailable during build.
  }
  const title = (titles[page] || titles.home)[hi ? 1 : 0];
  const description = hi ? "पीजी, हॉस्टल, क्लिनिक और व्यवसायों के लिए हर महीने स्वच्छता और सफ़ाई सामग्री। ज़रूरत के अनुसार पैकेज, थोक कीमत और तय समय पर डिलीवरी। मुफ़्त कोटेशन पाएं।" : "Your monthly hygiene supply partner in India. Customized cleaning and housekeeping supplies for PGs, hostels, clinics, and businesses. Explore bulk supply packages and get a free quote.";
  return { title: `${title} | ${brand}`, description, keywords: hi ? ["मासिक सफ़ाई सामग्री", "स्वच्छता उत्पाद सप्लायर", "पीजी हाउसकीपिंग सामग्री", "हॉस्टल सफ़ाई उत्पाद", "क्लिनिक सफ़ाई सामग्री", "थोक सफ़ाई उत्पाद"] : ["Monthly Cleaning Supplies in India", "Hygiene Products Supplier", "PG Housekeeping Supplies", "Hostel Cleaning Products Supplier", "Clinic Cleaning Supplies", "Monthly Hygiene Products Subscription", "Housekeeping Material Supplier", "Bulk Cleaning Products"], alternates: { canonical: page === "home" ? "/" : `/${page}` }, openGraph: { title: `${title} | ${brand}`, description, type: "website", locale: hi ? "hi_IN" : "en_IN", alternateLocale: hi ? "en_IN" : "hi_IN", siteName: brand, images: [{ url: "/images/aradhya-supplies.png", width: 1152, height: 864, alt: hi ? "मासिक स्वच्छता और सफ़ाई सामग्री" : "Monthly hygiene and cleaning supplies" }] } };
}
