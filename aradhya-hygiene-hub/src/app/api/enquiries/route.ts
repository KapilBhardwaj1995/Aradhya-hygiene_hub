import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { quoteSchema } from "@/lib/validation";
import { getPublicData } from "@/lib/data";
import { packagePricing, offerPricing, offerStatus, packageStatus } from "@/lib/pricing";
import { rateLimit, sameOrigin } from "@/lib/security";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return Response.json({ error: "origin" }, { status: 403 });
  if (!rateLimit(request, "enquiry", 5, 60_000)) return Response.json({ error: "rate_limit" }, { status: 429 });
  try {
    if (Number(request.headers.get("content-length")) > 32768) return Response.json({ error: "too_large" }, { status: 413 });
    const input = quoteSchema.safeParse(await request.json());
    if (!input.success) return Response.json({ error: "validation", fields: input.error.flatten().fieldErrors }, { status: 400 });
    const { consent, website, ...values } = input.data; void consent; void website;
    const catalog = await getPublicData();
    let enquiryType = "general", selectionName = "", selectionNameHi = "";
    let selectionSnapshot: Record<string, unknown> | null = null;
    if (values.packageId) {
      const pack = catalog.packages.find(p => p.id === values.packageId);
      if (!pack || !["Active", "On request"].includes(packageStatus(pack))) return Response.json({ error: "selection_unavailable" }, { status: 410 });
      enquiryType = "package"; selectionName = pack.name; selectionNameHi = pack.nameHi;
      selectionSnapshot = { kind: "package", id: pack.id, name: pack.name, nameHi: pack.nameHi, pricing: packagePricing(pack, catalog.products), recordedAt: new Date().toISOString(), indicative: true };
    }
    if (values.offerId) {
      const offer = catalog.offers.find(o => o.id === values.offerId);
      if (!offer || offerStatus(offer) !== "Active") return Response.json({ error: "selection_unavailable" }, { status: 410 });
      if (!offer.businessTypes.includes(values.businessType)) return Response.json({ error: "business_not_eligible" }, { status: 400 });
      enquiryType = "offer"; selectionName = offer.name; selectionNameHi = offer.nameHi;
      selectionSnapshot = { kind: "offer", id: offer.id, name: offer.name, nameHi: offer.nameHi, pricing: offerPricing(offer, catalog.products), endsAt: offer.endsAt, recordedAt: new Date().toISOString(), indicative: true };
    }
    if (values.products.some(id => !catalog.products.some(product => product.id === id))) return Response.json({ error: "product_unavailable" }, { status: 409 });
    const [row] = await db.insert(enquiries).values({ ...values, enquiryType, selectionName, selectionNameHi, selectionSnapshot }).returning({ id: enquiries.id });
    return Response.json({ ok: true, reference: row.id.slice(0, 8).toUpperCase() }, { status: 201 });
  } catch { return Response.json({ error: "unavailable" }, { status: 503 }); }
}
