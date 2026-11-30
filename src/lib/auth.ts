import crypto from "node:crypto";
import { cookies } from "next/headers";

export type UserRole = "OWNER" | "ADMIN";

export interface SessionPayload {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
  exp: number;
}

export const SESSION_COOKIE_NAME = "juwa_admin_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 12; // 12 hours

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "ADMIN_SESSION_SECRET is missing or too short (min 32 chars). " +
          "Set it in Vercel Environment Variables before deploying."
      );
    }
    // Dev-only fallback — never used in production
    return "dev-only-juwa-speaking-fallback-secret-change-in-prod";
  }
  return secret;
}

export function getOwnerCredentials(): {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "OWNER";
} {
  const email = process.env.OWNER_EMAIL?.trim().toLowerCase();
  const password = process.env.OWNER_PASSWORD;

  if (!email || !password) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "OWNER_EMAIL and OWNER_PASSWORD must be set in Vercel Environment Variables."
      );
    }
    // Dev-only fallback — never used in production
    return {
      id: "owner-primary",
      name: "Academy Owner",
      email: "owner@juwaspeaking.com",
      password: "JuwaOwner#2026!",
      role: "OWNER",
    };
  }

  return {
    id: "owner-primary",
    name: "Academy Owner",
    email,
    password,
    role: "OWNER",
  };
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;

  const keyBuf = Buffer.from(keyHex, "hex");
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

export function signSessionToken(
  user: Omit<SessionPayload, "exp">
): { token: string; exp: number } {
  const exp = Date.now() + SESSION_DURATION_MS;
  const payload: SessionPayload = { ...user, exp };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return { token: `${encoded}.${sig}`, exp };
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    const [encoded, sig] = parts;
    if (!encoded || !sig) return null;

    const expectedSig = crypto
      .createHmac("sha256", getSessionSecret())
      .update(encoded)
      .digest("base64url");

    const sigBuf = Buffer.from(sig, "utf8");
    const expectedBuf = Buffer.from(expectedSig, "utf8");
    if (sigBuf.length !== expectedBuf.length) return null;
    if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;

    if (!payload.userId || !payload.email || !payload.role || !payload.exp) {
      return null;
    }
    if (Date.now() > payload.exp) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function getSessionFromCookies(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

// In-memory brute-force protection for login attempts.
// Note: on serverless, this is per-instance and ephemeral, which is acceptable
// for basic protection. For stronger guarantees, use a persistent store.
const loginAttempts = new Map<
  string,
  { count: number; lockedUntil: number }
>();
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 1000 * 60 * 15; // 15 minutes

export function checkLoginRateLimit(key: string): {
  allowed: boolean;
  retryAfterSeconds?: number;
} {
  const record = loginAttempts.get(key);
  if (!record) return { allowed: true };
  if (Date.now() < record.lockedUntil) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((record.lockedUntil - Date.now()) / 1000),
    };
  }
  if (record.lockedUntil > 0 && Date.now() >= record.lockedUntil) {
    loginAttempts.delete(key);
  }
  return { allowed: true };
}

export function recordLoginFailure(key: string): void {
  const current = loginAttempts.get(key) ?? { count: 0, lockedUntil: 0 };
  const nextCount = current.count + 1;
  loginAttempts.set(key, {
    count: nextCount,
    lockedUntil: nextCount >= MAX_FAILED_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0,
  });
}

export function clearLoginFailures(key: string): void {
  loginAttempts.delete(key);
}
