import crypto from "crypto";
import { cookies } from "next/headers";
import { db } from "@/db";
import { profiles, type Profile } from "@/db/schema";
import { eq } from "drizzle-orm";

const SESSION_COOKIE_NAME = "nexora_admin_session";
const SESSION_SECRET = process.env.SESSION_SECRET || "nexora_super_secret_auth_token_key_2025_prod";

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  try {
    const [salt, key] = storedHash.split(":");
    if (!salt || !key) return false;
    const keyBuffer = Buffer.from(key, "hex");
    const derivedKey = crypto.scryptSync(password, salt, 64);
    return crypto.timingSafeEqual(keyBuffer, derivedKey);
  } catch {
    return false;
  }
}

interface SessionPayload {
  userId: string;
  email: string;
  role: string;
  exp: number;
}

export function createSessionToken(profile: Pick<Profile, "id" | "email" | "role">): string {
  const payload: SessionPayload = {
    userId: profile.id,
    email: profile.email,
    role: profile.role,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
  };

  const payloadStr = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payloadStr)
    .digest("base64url");

  return `${payloadStr}.${signature}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const [payloadStr, signature] = token.split(".");
    if (!payloadStr || !signature) return null;

    const expectedSignature = crypto
      .createHmac("sha256", SESSION_SECRET)
      .update(payloadStr)
      .digest("base64url");

    if (expectedSignature !== signature) return null;

    const payload: SessionPayload = JSON.parse(
      Buffer.from(payloadStr, "base64url").toString("utf-8")
    );

    if (Date.now() > payload.exp) return null;

    return payload;
  } catch {
    return null;
  }
}

export async function getCurrentAdmin(): Promise<Profile | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;

    const payload = verifySessionToken(token);
    if (!payload || payload.role !== "admin") return null;

    const [user] = await db
      .select()
      .from(profiles)
      .where(eq(profiles.id, payload.userId))
      .limit(1);

    return user ?? null;
  } catch {
    return null;
  }
}

export { SESSION_COOKIE_NAME };
