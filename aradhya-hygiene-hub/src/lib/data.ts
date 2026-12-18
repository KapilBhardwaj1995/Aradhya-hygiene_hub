import { db } from "@/db";
import { categories, products, packages, packageItems, offers, offerItems, settings } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import type { PublicData } from "./types";
import { packageStatus, offerStatus } from "./pricing";
import { ensureCatalog } from "./seed";
export { ensureCatalog } from "./seed";

export async function getCatalogRecords(): Promise<PublicData> {
  await ensureCatalog();
  const [productRows, packageRows, packageLines, offerRows, offerLines, categoryRows, settingRows] = await Promise.all([
    db.select().from(products), db.select().from(packages).orderBy(asc(packages.sortOrder), asc(packages.name)),
    db.select().from(packageItems).orderBy(asc(packageItems.position)),
    db.select().from(offers).orderBy(asc(offers.sortOrder), asc(offers.name)), db.select().from(offerItems).orderBy(asc(offerItems.position)),
    db.select().from(categories), db.select().from(settings).where(eq(settings.id, "business")),
  ]);
  if (!settingRows[0]) throw new Error("Business settings have not been initialized");
  return {
    products: productRows, categories: categoryRows, settings: settingRows[0],
    packages: packageRows.map(pack => ({ ...pack, updatedAt: pack.updatedAt.toISOString(), items: packageLines.filter(line => line.packageId === pack.id).map(({ packageId, ...item }) => { void packageId; return item; }) })),
    offers: offerRows.map(offer => ({ ...offer, updatedAt: offer.updatedAt.toISOString(), items: offerLines.filter(line => line.offerId === offer.id).map(({ offerId, ...item }) => { void offerId; return item; }) })),
  };
}
export async function getPublicData(): Promise<PublicData> {
  const data = await getCatalogRecords();
  const visibleProducts = data.products.filter(product => product.active);
  const ids = new Set(visibleProducts.map(product => product.id));
  return {
    ...data, products: visibleProducts,
    packages: data.packages.map(pack => ({ ...pack, items: pack.items.filter(item => ids.has(item.productId)) })).filter(pack => ["Active", "On request"].includes(packageStatus(pack)) && pack.items.length > 0),
    offers: data.offers.map(offer => ({ ...offer, items: offer.items.filter(item => ids.has(item.productId)) })).filter(offer => offerStatus(offer) === "Active" && offer.items.length > 0),
  };
}
