import { db } from "@/db";
import { categories, products, packages, packageItems, offers, offerItems, activity, settings, enquiries, customers, subscriptions, orders } from "@/db/schema";
import { getAdmin } from "@/lib/auth";
import { ensureCatalog, getCatalogRecords } from "@/lib/data";
import { sameOrigin } from "@/lib/security";
import { categorySchema, productSchema, packageSchema, offerSchema, settingsSchema, customerSchema, subscriptionSchema, orderSchema } from "@/lib/validation";
import { offerStatus, packageStatus, itemTotals } from "@/lib/pricing";
import { desc, eq, inArray } from "drizzle-orm";
import { z, ZodError } from "zod";
import type { BundleItem } from "@/lib/types";

type Context = { params: Promise<{ resource: string }> };
type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
export const dynamic = "force-dynamic";
const denied = () => Response.json({ error: "unauthorized" }, { status: 401 });
function fail(error: unknown) {
  if (error instanceof ZodError) return Response.json({ error: "validation", fields: error.flatten().fieldErrors }, { status: 400 });
  if (error instanceof SyntaxError) return Response.json({ error: "validation" }, { status: 400 });
  const e = error as { code?: string; cause?: { code?: string } };
  if ([e.code, e.cause?.code].some(c => c === "23503" || c === "23505")) return Response.json({ error: "conflict" }, { status: 409 });
  console.error("Admin operation failed", error);
  return Response.json({ error: "unavailable" }, { status: 500 });
}
const diff = (previous: Record<string, unknown> | undefined, next: Record<string, unknown>) => Object.keys(next).filter(key => !["id", "updatedAt"].includes(key) && JSON.stringify(previous?.[key]) !== JSON.stringify(next[key]));
async function log(tx: Tx, resource: string, entity: { id: string; name: string; nameHi: string }, action: string, changes: string[], actor: string) { await tx.insert(activity).values({ resource, entityId: entity.id, name: entity.name, nameHi: entity.nameHi, action, changes, actor }); }
async function validateLines(tx: Tx, lines: BundleItem[], discountType: string, discountValue: number, checkDiscount: boolean) {
  const found = lines.length ? await tx.select().from(products).where(inArray(products.id, lines.map(item => item.productId))) : [];
  const problems: z.core.$ZodIssue[] = [];
  if (found.length !== lines.length) problems.push({ code: "custom", path: ["items"], message: "A selected product no longer exists" });
  for (const [index, line] of lines.entries()) {
    const product = found.find(p => p.id === line.productId);
    if (product && line.salePrice !== null && line.salePrice > (line.unitPrice ?? product.price)) problems.push({ code: "custom", path: ["items", index, "salePrice"], message: "Offer price cannot exceed regular price" });
  }
  if (checkDiscount && discountType === "fixed" && discountValue > itemTotals(lines, found).current) problems.push({ code: "custom", path: ["discountValue"], message: "Discount exceeds the current bundle subtotal" });
  if (problems.length) throw new ZodError(problems);
}
export async function GET(_request: Request, context: Context) {
  try {
    if (!await getAdmin()) return denied();
    await ensureCatalog();
    const { resource } = await context.params;
    switch (resource) {
      case "dashboard": {
        const [customerRows, subscriptionRows, orderRows, enquiryRows, catalog, recentActivity] = await Promise.all([
          db.select().from(customers), db.select().from(subscriptions), db.select().from(orders).orderBy(desc(orders.createdAt)), db.select().from(enquiries).orderBy(desc(enquiries.createdAt)), getCatalogRecords(), db.select().from(activity).orderBy(desc(activity.createdAt)).limit(12),
        ]);
        const month = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }).slice(0, 7);
        return Response.json({ stats: {
          customers: customerRows.length, subscriptions: subscriptionRows.filter(s => s.status === "Active").length,
          revenue: orderRows.filter(o => o.status === "Delivered" && o.deliveryDate.startsWith(month)).reduce((sum, o) => sum + o.amount, 0),
          deliveries: orderRows.filter(o => !["Delivered", "Cancelled"].includes(o.status)).length, enquiries: enquiryRows.filter(e => e.status === "New").length,
          totalPackages: catalog.packages.length, activePackages: catalog.packages.filter(p => p.active).length, inactivePackages: catalog.packages.filter(p => !p.active).length,
          availablePackages: catalog.packages.filter(p => ["Active", "On request"].includes(packageStatus(p)) && itemTotals(p.items, catalog.products).items.length > 0).length,
          totalOffers: catalog.offers.length, activeOffers: catalog.offers.filter(o => offerStatus(o) === "Active" && itemTotals(o.items, catalog.products).items.length > 0).length,
          expiredOffers: catalog.offers.filter(o => offerStatus(o) === "Expired").length, scheduledOffers: catalog.offers.filter(o => offerStatus(o) === "Scheduled").length,
          inactiveOffers: catalog.offers.filter(o => offerStatus(o) === "Inactive").length,
          packageProducts: new Set(catalog.packages.flatMap(p => p.items.map(i => i.productId))).size,
          packageEnquiries: enquiryRows.filter(e => e.enquiryType === "package").length, offerEnquiries: enquiryRows.filter(e => e.enquiryType === "offer").length,
        }, enquiries: enquiryRows.slice(0, 5), orders: orderRows.slice(0, 5), customers: customerRows, activity: recentActivity });
      }
      case "products": return Response.json({ items: await db.select().from(products), categories: await db.select().from(categories) });
      case "packages": case "offers": { const catalog = await getCatalogRecords(); return Response.json({ items: resource === "packages" ? catalog.packages : catalog.offers, productCatalog: catalog.products, categories: catalog.categories }); }
      case "activity": return Response.json({ items: await db.select().from(activity).orderBy(desc(activity.createdAt)).limit(100) });
      case "categories": return Response.json({ items: await db.select().from(categories) });
      case "enquiries": return Response.json({ items: await db.select().from(enquiries).orderBy(desc(enquiries.createdAt)), productCatalog: await db.select().from(products) });
      case "customers": return Response.json({ items: await db.select().from(customers).orderBy(desc(customers.createdAt)) });
      case "subscriptions": return Response.json({ items: await db.select().from(subscriptions).orderBy(desc(subscriptions.createdAt)), customers: await db.select().from(customers), packages: await db.select().from(packages) });
      case "orders": return Response.json({ items: await db.select().from(orders).orderBy(desc(orders.createdAt)), customers: await db.select().from(customers), subscriptions: await db.select().from(subscriptions) });
      case "settings": return Response.json({ item: (await db.select().from(settings).where(eq(settings.id, "business")))[0] });
      default: return Response.json({ error: "not_found" }, { status: 404 });
    }
  } catch (error) { return fail(error); }
}
async function save(request: Request, context: Context, updating: boolean) {
  try {
    if (!sameOrigin(request)) return Response.json({ error: "origin" }, { status: 403 });
    const admin = await getAdmin(); if (!admin) return denied();
    await ensureCatalog();
    if (Number(request.headers.get("content-length")) > 131072) return Response.json({ error: "too_large" }, { status: 413 });
    const { resource } = await context.params; const body = await request.json();
    const id = updating && resource !== "settings" ? z.string().min(1).max(100).parse(body.id) : "";
    let result: unknown[] = [];
    switch (resource) {
      case "products": {
        const values = productSchema.parse(body);
        result = await db.transaction(async tx => {
          const previous = updating ? (await tx.select().from(products).where(eq(products.id, id)))[0] : undefined;
          const rows = updating ? await tx.update(products).set(values).where(eq(products.id, id)).returning() : await tx.insert(products).values(values).returning();
          if (rows[0]) await log(tx, resource, rows[0], updating ? "updated" : "created", diff(previous, values), admin.email);
          return rows;
        }); break;
      }
      case "packages": {
        const parsed = packageSchema.parse(body); const { items, ...values } = parsed;
        result = await db.transaction(async tx => {
          const previous = updating ? (await tx.select().from(packages).where(eq(packages.id, id)))[0] : undefined;
          if (updating && !previous) return [];
          await validateLines(tx, items, values.discountType, values.discountValue, values.pricingMode === "items");
          const rows = updating ? await tx.update(packages).set({ ...values, updatedAt: new Date() }).where(eq(packages.id, id)).returning() : await tx.insert(packages).values(values).returning();
          const saved = rows[0];
          await tx.delete(packageItems).where(eq(packageItems.packageId, saved.id));
          if (items.length) await tx.insert(packageItems).values(items.map((item, position) => ({ ...item, packageId: saved.id, position })));
          await log(tx, resource, saved, updating ? "updated" : "created", [...diff(previous, values), "items"], admin.email);
          return [{ ...saved, items }];
        }); break;
      }
      case "offers": {
        const parsed = offerSchema.parse(body); const { items, ...values } = parsed;
        result = await db.transaction(async tx => {
          const previous = updating ? (await tx.select().from(offers).where(eq(offers.id, id)))[0] : undefined;
          if (updating && !previous) return [];
          await validateLines(tx, items, values.discountType, values.discountValue, true);
          const rows = updating ? await tx.update(offers).set({ ...values, updatedAt: new Date() }).where(eq(offers.id, id)).returning() : await tx.insert(offers).values(values).returning();
          const saved = rows[0];
          await tx.delete(offerItems).where(eq(offerItems.offerId, saved.id));
          if (items.length) await tx.insert(offerItems).values(items.map((item, position) => ({ ...item, offerId: saved.id, position })));
          await log(tx, resource, saved, updating ? "updated" : "created", [...diff(previous, values), "items"], admin.email);
          return [{ ...saved, items }];
        }); break;
      }
      case "categories": { const values = categorySchema.parse(body); result = updating ? await db.update(categories).set(values).where(eq(categories.id, id)).returning() : await db.insert(categories).values(values).returning(); break; }
      case "settings": { const values = settingsSchema.parse(body); result = await db.update(settings).set(values).where(eq(settings.id, "business")).returning(); break; }
      case "enquiries": {
        const values = z.object({ id: z.string().uuid(), status: z.enum(["New", "Contacted", "Converted", "Rejected"]) }).parse(body);
        result = await db.transaction(async tx => {
          const rows = await tx.update(enquiries).set({ status: values.status }).where(eq(enquiries.id, values.id)).returning(); const row = rows[0];
          if (row && values.status === "Converted") await tx.insert(customers).values({ enquiryId: row.id, businessName: row.businessName, contactName: row.contactName, phone: row.phone, whatsapp: row.whatsapp, email: row.email, businessType: row.businessType, address: row.address }).onConflictDoNothing();
          return rows;
        }); break;
      }
      case "customers": { const values = customerSchema.parse(body); result = updating ? await db.update(customers).set(values).where(eq(customers.id, z.string().uuid().parse(id))).returning() : await db.insert(customers).values(values).returning(); break; }
      case "subscriptions": {
        const values = subscriptionSchema.parse(body);
        result = await db.transaction(async tx => {
          const previous = updating ? (await tx.select().from(subscriptions).where(eq(subscriptions.id, z.string().uuid().parse(id))))[0] : null;
          const rows = updating ? await tx.update(subscriptions).set(values).where(eq(subscriptions.id, id)).returning() : await tx.insert(subscriptions).values(values).returning();
          for (const customerId of new Set([values.customerId, ...(previous ? [previous.customerId] : [])])) {
            const active = await tx.select().from(subscriptions).where(eq(subscriptions.customerId, customerId));
            await tx.update(customers).set({ subscriptionStatus: active.some(s => s.status === "Active") ? "Active" : active.some(s => s.status === "Paused") ? "Paused" : "Inactive" }).where(eq(customers.id, customerId));
          } return rows;
        }); break;
      }
      case "orders": {
        const values = orderSchema.parse(body);
        if (values.subscriptionId) { const [subscription] = await db.select().from(subscriptions).where(eq(subscriptions.id, values.subscriptionId)); if (!subscription || subscription.customerId !== values.customerId) return Response.json({ error: "validation" }, { status: 400 }); }
        result = updating ? await db.update(orders).set(values).where(eq(orders.id, z.string().uuid().parse(id))).returning() : await db.insert(orders).values(values).returning(); break;
      }
      default: return Response.json({ error: "not_found" }, { status: 404 });
    }
    if (!result.length) return Response.json({ error: "not_found" }, { status: 404 });
    return Response.json({ ok: true, item: result[0] }, { status: updating ? 200 : 201 });
  } catch (error) { return fail(error); }
}
export const POST = (r: Request, c: Context) => save(r, c, false);
export const PATCH = (r: Request, c: Context) => save(r, c, true);
export async function DELETE(request: Request, context: Context) {
  try {
    if (!sameOrigin(request)) return Response.json({ error: "origin" }, { status: 403 });
    const admin = await getAdmin(); if (!admin) return denied();
    const { resource } = await context.params; const { id } = z.object({ id: z.string().min(1).max(100) }).parse(await request.json());
    if (!["products", "packages", "offers", "categories"].includes(resource)) return Response.json({ error: "not_allowed" }, { status: 405 });
    const result = await db.transaction(async tx => {
      let rows: { id: string; name: string; nameHi: string }[];
      if (resource === "products") rows = await tx.delete(products).where(eq(products.id, id)).returning();
      else if (resource === "packages") rows = await tx.delete(packages).where(eq(packages.id, id)).returning();
      else if (resource === "offers") rows = await tx.delete(offers).where(eq(offers.id, id)).returning();
      else rows = await tx.delete(categories).where(eq(categories.id, id)).returning();
      if (rows[0]) await log(tx, resource, rows[0], "deleted", [], admin.email);
      return rows;
    });
    return Response.json({ ok: Boolean(result.length) }, { status: result.length ? 200 : 404 });
  } catch (error) { return fail(error); }
}
