import { db } from "@/db";
import { categories, products, packages, packageItems, offers, offerItems, settings, catalogMigrations, activity, enquiries } from "@/db/schema";
import { initialData } from "./catalog";
import { and, eq } from "drizzle-orm";

let initialization: Promise<void> | null = null;
export function ensureCatalog() {
  if (!initialization) initialization = db.transaction(async tx => {
    const inserted = await tx.insert(settings).values(initialData.settings).onConflictDoNothing().returning({ id: settings.id });
    if (inserted.length) {
      await tx.insert(categories).values(initialData.categories).onConflictDoNothing();
      await tx.insert(products).values(initialData.products).onConflictDoNothing();
      await tx.insert(packages).values(initialData.packages).onConflictDoNothing();
    }
    const marker = await tx.insert(catalogMigrations).values({ id: "aradhya-relational-catalog-v1" }).onConflictDoNothing().returning();
    if (!marker.length) return;
    await tx.update(settings).set({ companyName: "Aradhya Enterprises" }).where(and(eq(settings.id, "business"), eq(settings.companyName, "Aradhya Enterprise")));
    // Initial illustrative rates are written once, then exclusively managed by the owner.
    const rates: [string, number, string, string][] = [
      ["floor-cleaner", 350, "5 L can", "5 लीटर कैन"], ["toilet-cleaner", 120, "1 L bottle", "1 लीटर बोतल"],
      ["bathroom-cleaner", 180, "1 L bottle", "1 लीटर बोतल"], ["phenyl", 180, "5 L can", "5 लीटर कैन"],
      ["air-freshener", 150, "250 ml spray", "250 मिली स्प्रे"], ["dishwashing-liquid", 300, "5 L can", "5 लीटर कैन"],
      ["handwash", 250, "5 L refill", "5 लीटर रिफ़िल"], ["tissue-rolls", 80, "4-roll pack", "4 रोल का पैक"],
      ["garbage-bags", 150, "30-bag roll", "30 थैलियों का रोल"], ["cleaning-tools", 180, "1 tool set", "1 औज़ार सेट"],
      ["other-housekeeping", 200, "1 assorted pack", "1 मिश्रित पैक"], ["hand-sanitizer", 350, "1 L bottle", "1 लीटर बोतल"],
      ["surface-disinfectant", 450, "5 L can", "5 लीटर कैन"], ["medical-hygiene", 250, "1 assorted pack", "1 मिश्रित पैक"],
      ["disposable-sheets", 300, "10-sheet pack", "10 चादरों का पैक"], ["clinic-cleaning", 350, "1 supply pack", "1 सामग्री पैक"],
    ];
    for (const [id, price, unit, unitHi] of rates) await tx.update(products).set({ price, unit, unitHi }).where(and(eq(products.id, id), eq(products.price, 0)));
    const productRows = await tx.select().from(products);
    const existing = new Set(productRows.map(p => p.id));
    const packageRows = await tx.select().from(packages);
    const startingPlans = [
      { id: "basic", image: "/images/cleaners.png", types: ["PG", "Hostel"], en: "A simple monthly supply routine for smaller shared spaces. Adjust every quantity to your actual needs.", hi: "छोटी साझा जगहों के लिए आसान मासिक आपूर्ति। हर उत्पाद की मात्रा अपनी ज़रूरत के अनुसार बदलवाएं।", items: [["handwash", 2], ["floor-cleaner", 2], ["toilet-cleaner", 2], ["garbage-bags", 2], ["cleaning-tools", 1]] as [string, number][] },
      { id: "standard", image: "/images/housekeeping.png", types: ["PG", "Hostel"], en: "All your daily essentials, with extra bathroom care and housekeeping supplies for a growing property.", hi: "रोज़मर्रा की सभी ज़रूरी चीज़ें, साथ में बढ़ते व्यवसाय के लिए अतिरिक्त बाथरूम और हाउसकीपिंग सामग्री।", items: [["handwash", 4], ["floor-cleaner", 3], ["toilet-cleaner", 4], ["garbage-bags", 4], ["cleaning-tools", 1], ["bathroom-cleaner", 2], ["tissue-rolls", 4]] as [string, number][] },
      { id: "clinic", image: "/images/clinic.png", types: ["Clinic", "MedicalCentre", "Hospital"], en: "A flexible monthly supply of clinic cleaning and disposable hygiene essentials. Product specifications are confirmed with your quote.", hi: "क्लिनिक की सफ़ाई और डिस्पोज़ेबल स्वच्छता सामग्री की नियमित आपूर्ति। उत्पाद की जानकारी कोटेशन के साथ तय होगी।", items: [["hand-sanitizer", 3], ["surface-disinfectant", 3], ["clinic-cleaning", 1], ["medical-hygiene", 2], ["disposable-sheets", 2]] as [string, number][] },
    ];
    for (const [index, plan] of startingPlans.entries()) {
      if (!packageRows.some(p => p.id === plan.id)) continue;
      await tx.update(packages).set({ image: plan.image, description: plan.en, descriptionHi: plan.hi, businessTypes: plan.types, sortOrder: (index + 1) * 10 }).where(eq(packages.id, plan.id));
      const lines = plan.items.filter(([id]) => existing.has(id)).map(([productId, quantity], position) => ({ packageId: plan.id, productId, quantity, position }));
      if (lines.length) await tx.insert(packageItems).values(lines).onConflictDoNothing();
    }
    const now = Date.now(); const startsAt = new Date(now).toISOString(); const endsAt = new Date(now + 30 * 86400_000).toISOString();
    const startingOffers = [
      { id: "pg-essentials-combo", name: "The shared-space starter", nameHi: "पीजी की ज़रूरी सामग्री का कॉम्बो", description: "Floor care, handwash, and everyday waste essentials. One practical combo for your next monthly delivery.", descriptionHi: "फ़र्श की सफ़ाई, हैंडवॉश और कचरे की थैलियाँ। आपकी अगली मासिक डिलीवरी के लिए एक काम का कॉम्बो।", image: "/images/cleaners.png", kind: "combo", businessTypes: ["PG", "Hostel"], discountType: "percentage", discountValue: 10, lines: [["floor-cleaner", 2], ["handwash", 2], ["garbage-bags", 2]] as [string, number][] },
      { id: "clinic-essentials-combo", name: "The clinic essentials combo", nameHi: "क्लिनिक की ज़रूरी सामग्री का कॉम्बो", description: "A thoughtfully grouped supply of sanitizer, surface cleaning, and disposable sheets for your clinic.", descriptionHi: "आपके क्लिनिक के लिए सैनिटाइज़र, सतह की सफ़ाई और डिस्पोज़ेबल चादरों का उपयोगी कॉम्बो।", image: "/images/clinic.png", kind: "monthly", businessTypes: ["Clinic", "MedicalCentre", "Hospital"], discountType: "fixed", discountValue: 200, lines: [["hand-sanitizer", 2], ["surface-disinfectant", 1], ["disposable-sheets", 2]] as [string, number][] },
    ];
    for (const [index, seed] of startingOffers.entries()) {
      const { lines, ...offer } = seed;
      const available = lines.filter(([id]) => existing.has(id));
      if (!available.length) continue;
      const added = await tx.insert(offers).values({ ...offer, startsAt, endsAt, active: true, sortOrder: index * 10 }).onConflictDoNothing().returning();
      if (!added.length) continue;
      await tx.insert(offerItems).values(available.map(([productId, quantity], position) => ({ offerId: offer.id, productId, quantity, position })));
    }
    const oldEnquiries = await tx.select().from(enquiries).where(eq(enquiries.enquiryType, "general"));
    for (const enquiry of oldEnquiries) {
      const referenced = packageRows.find(p => enquiry.source === `package:${p.id}` || enquiry.source === `whatsapp:${p.id}`);
      if (referenced) await tx.update(enquiries).set({ enquiryType: "package", packageId: referenced.id, selectionName: referenced.name, selectionNameHi: referenced.nameHi }).where(eq(enquiries.id, enquiry.id));
    }
    await tx.insert(activity).values({ resource: "catalog", entityId: "aradhya-relational-catalog-v1", name: "Aradhya Enterprise catalog", nameHi: "आराध्या एंटरप्राइज़ कैटलॉग", action: "initialized", changes: ["products", "packages", "offers"], actor: "System" });
  }).catch(error => { initialization = null; throw error; });
  return initialization;
}
