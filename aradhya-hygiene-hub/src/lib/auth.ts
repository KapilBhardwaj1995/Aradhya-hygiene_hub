import { cookies } from "next/headers";
import { randomBytes, scryptSync, createHash, timingSafeEqual } from "node:crypto";
import { db } from "@/db";
import { admins, sessions } from "@/db/schema";
import { and, eq, gt } from "drizzle-orm";

export const SESSION_COOKIE = "nirmal_admin";
export function hashPassword(password: string) { const salt = randomBytes(24).toString("hex"); return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`; }
export function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":"); if (!salt || !hash) return false;
  const expected = Buffer.from(hash, "hex"); const actual = scryptSync(password, salt, 64);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
export const tokenHash = (token: string) => createHash("sha256").update(token).digest("hex");
export async function getAdmin() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const [admin] = await db.select({ id: admins.id, email: admins.email }).from(sessions).innerJoin(admins, eq(sessions.adminId, admins.id)).where(and(eq(sessions.tokenHash, tokenHash(token)), gt(sessions.expiresAt, new Date()))).limit(1);
  return admin || null;
}
export async function createSession(adminId: string) {
  const token = randomBytes(32).toString("hex");
  await db.insert(sessions).values({ tokenHash: tokenHash(token), adminId, expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000) });
  (await cookies()).set(SESSION_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 12 * 60 * 60 });
}
