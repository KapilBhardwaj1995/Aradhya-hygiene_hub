import type { BundleItem, Product, SpecialOffer, SupplyPackage } from "./types";
export const BUSINESS_TYPES = ["PG", "Hostel", "Clinic", "MedicalCentre", "Hospital", "Office", "Gym", "Salon", "Coaching", "Other"] as const;
export const roundMoney = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
export function money(value: number) { return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(value); }
export function isInWindow(start = "", end = "", now = Date.now()) { return (!start || Date.parse(start) <= now) && (!end || now < Date.parse(end)); }
export function offerStatus(offer: Pick<SpecialOffer, "active" | "startsAt" | "endsAt">, now = Date.now()) {
  if (offer.endsAt && Date.parse(offer.endsAt) <= now) return "Expired";
  if (!offer.active) return "Inactive";
  if (offer.startsAt && Date.parse(offer.startsAt) > now) return "Scheduled";
  return "Active";
}
export function packageStatus(pack: Pick<SupplyPackage, "active" | "availability" | "availableFrom" | "availableUntil">, now = Date.now()) {
  if (!pack.active) return "Inactive";
  if (pack.availableUntil && Date.parse(pack.availableUntil) <= now) return "Expired";
  if (pack.availableFrom && Date.parse(pack.availableFrom) > now) return "Scheduled";
  return pack.availability === "unavailable" ? "Unavailable" : pack.availability === "on-request" ? "On request" : "Active";
}
export function applyDiscount(amount: number, type: string, value: number) { return roundMoney(Math.max(0, type === "percentage" ? amount * (1 - Math.min(100, value) / 100) : type === "fixed" ? amount - value : amount)); }
export function resolveItems(items: BundleItem[], products: Product[]) {
  return items.flatMap(item => {
    const product = products.find(p => p.id === item.productId && p.active);
    if (!product) return [];
    const regularUnitPrice = item.unitPrice ?? product.price;
    const currentUnitPrice = Math.min(regularUnitPrice, item.salePrice ?? product.salePrice ?? regularUnitPrice);
    return [{ ...item, product, regularUnitPrice, currentUnitPrice, regularTotal: roundMoney(regularUnitPrice * item.quantity), total: roundMoney(currentUnitPrice * item.quantity) }];
  });
}
export function itemTotals(items: BundleItem[], products: Product[]) {
  const resolved = resolveItems(items, products);
  return { items: resolved, regular: roundMoney(resolved.reduce((sum, item) => sum + item.regularTotal, 0)), current: roundMoney(resolved.reduce((sum, item) => sum + item.total, 0)) };
}
export function packagePricing(pack: SupplyPackage, products: Product[], now = Date.now()) {
  const totals = itemTotals(pack.items, products);
  const regularMin = pack.pricingMode === "items" ? totals.regular : pack.priceMin;
  const regularMax = pack.pricingMode === "items" ? totals.regular : pack.priceMax;
  const baseMin = pack.pricingMode === "items" ? totals.current : pack.priceMin;
  const baseMax = pack.pricingMode === "items" ? totals.current : pack.priceMax;
  const type = isInWindow(pack.discountStartsAt, pack.discountEndsAt, now) ? pack.discountType : "none";
  const priceMin = applyDiscount(baseMin, type, pack.discountValue);
  const priceMax = applyDiscount(baseMax, type, pack.discountValue);
  return { ...totals, regularMin, regularMax, priceMin, priceMax, savings: roundMoney(regularMax - priceMax), discountActive: type !== "none" && pack.discountValue > 0 };
}
export function offerPricing(offer: SpecialOffer, products: Product[]) {
  const totals = itemTotals(offer.items, products);
  const price = applyDiscount(totals.current, offer.discountType, offer.discountValue);
  return { ...totals, price, savings: roundMoney(totals.regular - price) };
}
export function toIndiaInput(iso: string) { return iso && !Number.isNaN(Date.parse(iso)) ? new Date(Date.parse(iso) + 330 * 60_000).toISOString().slice(0, 16) : ""; }
export function fromIndiaInput(local: string) { return local ? new Date(`${local}:00+05:30`).toISOString() : ""; }
export function formatDateTime(iso: string, language = "en") { return iso ? new Intl.DateTimeFormat(language === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date(iso)) : ""; }
