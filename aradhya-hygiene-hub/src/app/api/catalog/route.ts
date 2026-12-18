import { getPublicData } from "@/lib/data";
export const dynamic = "force-dynamic";
export async function GET() {
  try { return Response.json(await getPublicData(), { headers: { "Cache-Control": "no-store, max-age=0" } }); }
  catch { return Response.json({ error: "unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } }); }
}
