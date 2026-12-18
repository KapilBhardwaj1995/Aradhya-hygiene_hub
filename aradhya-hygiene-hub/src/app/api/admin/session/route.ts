import { cookies } from "next/headers";
import { db } from "@/db";
import { admins, sessions } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { createSession, getAdmin, hashPassword, SESSION_COOKIE, tokenHash, verifyPassword } from "@/lib/auth";
import { rateLimit, safeEqual, sameOrigin } from "@/lib/security";
import { z } from "zod";

export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const user = await getAdmin();
    const existing = await db.select({ id: admins.id }).from(admins).limit(1);
    return Response.json({ user, needsSetup: !existing.length, setupEnabled: Boolean(process.env.ADMIN_SETUP_KEY) });
  } catch { return Response.json({ error: "unavailable" }, { status: 503 }); }
}
export async function POST(request: Request) {
  if (!sameOrigin(request)) return Response.json({ error: "origin" }, { status: 403 });
  if (!rateLimit(request, "admin-auth", 8, 300_000)) return Response.json({ error: "rate_limit" }, { status: 429 });
  try {
    const body = await request.json();
    if (body.action === "logout") {
      const token = (await cookies()).get(SESSION_COOKIE)?.value;
      if (token) await db.delete(sessions).where(eq(sessions.tokenHash, tokenHash(token)));
      (await cookies()).delete(SESSION_COOKIE);
      return Response.json({ ok: true });
    }
    const input = z.object({ action: z.enum(["login", "setup"]), email: z.string().email().max(200).transform(v => v.toLowerCase()), password: z.string().min(10).max(128), setupKey: z.string().max(200).optional() }).safeParse(body);
    if (!input.success) return Response.json({ error: "validation" }, { status: 400 });
    const { action, email, password, setupKey } = input.data;
    let adminId: string;
    if (action === "setup") {
      if (!process.env.ADMIN_SETUP_KEY || !safeEqual(setupKey || "", process.env.ADMIN_SETUP_KEY)) return Response.json({ error: "setup_key" }, { status: 403 });
      adminId = await db.transaction(async tx => {
        await tx.execute(sql`select pg_advisory_xact_lock(902108)`);
        if ((await tx.select({ id: admins.id }).from(admins).limit(1)).length) throw new Error("already_setup");
        const [admin] = await tx.insert(admins).values({ email, passwordHash: hashPassword(password) }).returning({ id: admins.id });
        return admin.id;
      });
    } else {
      const [admin] = await db.select().from(admins).where(eq(admins.email, email)).limit(1);
      if (!admin) { hashPassword(password); return Response.json({ error: "credentials" }, { status: 401 }); }
      if (!verifyPassword(password, admin.passwordHash)) return Response.json({ error: "credentials" }, { status: 401 });
      adminId = admin.id;
    }
    await createSession(adminId);
    return Response.json({ ok: true, user: { id: adminId, email } });
  } catch { return Response.json({ error: "unavailable" }, { status: 400 }); }
}
