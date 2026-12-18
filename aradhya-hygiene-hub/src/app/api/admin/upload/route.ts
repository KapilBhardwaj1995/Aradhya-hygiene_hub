import { db } from "@/db";
import { media } from "@/db/schema";
import { getAdmin } from "@/lib/auth";
import { sameOrigin, rateLimit } from "@/lib/security";

export async function POST(request: Request) {
  if (!sameOrigin(request)) return Response.json({ error: "origin" }, { status: 403 });
  if (!await getAdmin()) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!rateLimit(request, "uploads", 20)) return Response.json({ error: "rate_limit" }, { status: 429 });
  if (Number(request.headers.get("content-length")) > 3_200_000) return Response.json({ error: "too_large" }, { status: 413 });
  try {
    const file = (await request.formData()).get("file");
    if (!(file instanceof File) || file.size > 3_000_000 || file.size < 12) return Response.json({ error: "invalid_image" }, { status: 400 });
    const buffer = Buffer.from(await file.arrayBuffer());
    const signature = buffer.subarray(0, 4).toString("hex");
    const mime = signature === "89504e47" ? "image/png" : signature.startsWith("ffd8ff") ? "image/jpeg" : buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP" ? "image/webp" : null;
    if (!mime) return Response.json({ error: "invalid_image" }, { status: 400 });
    const [image] = await db.insert(media).values({ mime, data: buffer.toString("base64") }).returning({ id: media.id });
    return Response.json({ url: `/api/media/${image.id}` });
  } catch { return Response.json({ error: "upload_failed" }, { status: 500 }); }
}
