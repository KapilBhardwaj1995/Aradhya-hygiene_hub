import { z } from "zod";
import { BUSINESS_TYPES } from "./pricing";
const short = z.string().trim().min(2).max(160);
const optional = z.string().trim().max(500).default("");
const validDate = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
const phone = z.string().trim().transform(v => v.replace(/[\s()-]/g, "")).refine(v => /^(?:\+?91)?[6-9]\d{9}$/.test(v), "Enter a valid Indian mobile number");
const amount = z.coerce.number().int().min(0).max(1000000);
const nullableAmount = amount.nullable().default(null);
const timestamp = z.union([z.literal(""), z.string().datetime({ offset: true })]).default("");
const image = z.string().max(1500).refine(v => /^\/images\/[a-zA-Z0-9._-]+$/.test(v) || /^\/api\/media\/[a-f0-9-]+$/.test(v) || /^https:\/\/[^\s]+$/.test(v));
const id = z.string().regex(/^[a-z0-9-]+$/).max(100);
const count = z.string().trim().refine(v => !v || (/^\d{1,6}$/.test(v) && Number(v) > 0)).default("");
export const quoteSchema = z.object({
  businessName: short, contactName: short, phone, whatsapp: z.union([z.literal(""), phone]).default(""),
  email: z.union([z.literal(""), z.string().trim().email().max(200)]).default(""), businessType: z.enum(BUSINESS_TYPES),
  capacity: optional, bedCount: count, dailyPatients: count, budget: optional, products: z.array(z.string().max(180)).max(100).default([]),
  deliveryDate: z.string().refine(v => !v || (validDate(v) && v >= new Date().toISOString().slice(0, 10))).default(""),
  address: z.string().trim().min(5).max(1000), notes: z.string().trim().max(2500).default(""),
  source: z.string().max(200).default("website"), language: z.enum(["en", "hi"]).default("en"),
  packageId: id.nullable().default(null), offerId: id.nullable().default(null),
  consent: z.literal(true), website: z.string().max(0).optional(),
}).refine(v => !(v.packageId && v.offerId), { path: ["offerId"], message: "Choose a package or an offer, not both" });
export const categorySchema = z.object({ id, name: short, nameHi: short });
export const productSchema = z.object({
  id, name: short, nameHi: short, description: z.string().trim().min(5).max(1500), descriptionHi: z.string().trim().min(5).max(1500),
  category: z.string().min(1), image, unit: z.string().min(1).max(100), unitHi: z.string().min(1).max(100), active: z.boolean(),
  price: amount, salePrice: nullableAmount,
}).refine(v => v.salePrice === null || v.salePrice <= v.price, { path: ["salePrice"], message: "Offer price cannot exceed regular price" });
export const bundleItemSchema = z.object({ productId: id, quantity: z.coerce.number().int().min(1).max(10000), unitPrice: nullableAmount, salePrice: nullableAmount }).refine(v => v.salePrice === null || v.unitPrice === null || v.salePrice <= v.unitPrice, { path: ["salePrice"], message: "Offer price cannot exceed regular price" });
const discountFields = { discountType: z.enum(["none", "fixed", "percentage"]).default("none"), discountValue: amount.default(0) };
const bundleFields = { id, name: short, nameHi: short, description: z.string().trim().min(5).max(1500), descriptionHi: z.string().trim().min(5).max(1500), image, businessTypes: z.array(z.enum(BUSINESS_TYPES)).min(1).max(10), active: z.boolean(), sortOrder: z.coerce.number().int().min(0).max(10000).default(0), items: z.array(bundleItemSchema).max(100), ...discountFields };
export const packageSchema = z.object({
  ...bundleFields, target: short, targetHi: short, priceMin: amount, priceMax: amount,
  pricingMode: z.enum(["range", "items"]), availability: z.enum(["available", "on-request", "unavailable"]),
  availableFrom: timestamp, availableUntil: timestamp, discountStartsAt: timestamp, discountEndsAt: timestamp,
  popular: z.boolean(), features: z.array(z.string().max(200)).max(20).default([]), featuresHi: z.array(z.string().max(200)).max(20).default([]),
}).superRefine((v, ctx) => {
  if (v.priceMax < v.priceMin) ctx.addIssue({ code: "custom", path: ["priceMax"], message: "Upper price must be at least starting price" });
  if (v.discountType === "percentage" && v.discountValue > 100) ctx.addIssue({ code: "custom", path: ["discountValue"], message: "Percentage must be between 0 and 100" });
  if (v.discountType === "fixed" && v.pricingMode === "range" && v.discountValue > v.priceMin) ctx.addIssue({ code: "custom", path: ["discountValue"], message: "Discount exceeds the package price" });
  if (v.active && !v.items.length) ctx.addIssue({ code: "custom", path: ["items"], message: "An active package needs at least one product" });
  if (new Set(v.items.map(i => i.productId)).size !== v.items.length) ctx.addIssue({ code: "custom", path: ["items"], message: "A product may only appear once" });
  for (const [start, end] of [["availableFrom", "availableUntil"], ["discountStartsAt", "discountEndsAt"]] as const) if (v[start] && v[end] && Date.parse(v[end]) <= Date.parse(v[start])) ctx.addIssue({ code: "custom", path: [end], message: "End must be after start" });
});
export const offerSchema = z.object({ ...bundleFields, kind: z.enum(["combo", "festival", "seasonal", "monthly"]), startsAt: z.string().datetime({ offset: true }), endsAt: z.string().datetime({ offset: true }) }).superRefine((v, ctx) => {
  if (Date.parse(v.endsAt) <= Date.parse(v.startsAt)) ctx.addIssue({ code: "custom", path: ["endsAt"], message: "End must be after start" });
  if (v.discountType === "percentage" && v.discountValue > 100) ctx.addIssue({ code: "custom", path: ["discountValue"], message: "Percentage must be between 0 and 100" });
  if (v.active && !v.items.length) ctx.addIssue({ code: "custom", path: ["items"], message: "An active offer needs at least one product" });
  if (new Set(v.items.map(i => i.productId)).size !== v.items.length) ctx.addIssue({ code: "custom", path: ["items"], message: "A product may only appear once" });
});
export const settingsSchema = z.object({ companyName: short, phone: z.union([z.literal(""), phone]), whatsapp: z.string().refine(v => !v || /^\+?[1-9]\d{9,14}$/.test(v)), email: z.union([z.literal(""), z.string().email().max(200)]), address: optional, addressHi: optional, deliveryNote: z.string().min(3).max(500), deliveryNoteHi: z.string().min(3).max(500) });
export const customerSchema = z.object({ businessName: short, contactName: short, phone, whatsapp: z.union([z.literal(""), phone]).default(""), email: z.union([z.literal(""), z.string().email()]).default(""), businessType: z.enum(BUSINESS_TYPES), address: z.string().min(5).max(1000), subscriptionStatus: z.enum(["Active", "Paused", "Inactive"]) });
export const subscriptionSchema = z.object({ customerId: z.string().uuid(), packageId: z.string().nullable(), monthlyAmount: amount, status: z.enum(["Active", "Paused", "Cancelled"]), nextDelivery: z.string().refine(validDate) });
export const orderSchema = z.object({ customerId: z.string().uuid(), subscriptionId: z.string().uuid().nullable().optional(), amount, deliveryDate: z.string().refine(validDate), status: z.enum(["Pending", "Preparing", "Dispatched", "Delivered", "Cancelled"]), notes: z.string().max(2000).default("") });
