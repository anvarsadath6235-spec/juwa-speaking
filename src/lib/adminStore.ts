import "server-only";
import crypto from "node:crypto";
import {
  getOwnerCredentials,
  getSessionFromCookies,
  hashPassword,
  verifyPassword,
  type SessionPayload,
  type UserRole,
} from "./auth";
import { getSupabaseAdmin } from "./supabaseAdmin";

export const MAX_ADMIN_ACCOUNTS = 2;

export interface StoredAdminUser {
  id: string;
  name: string;
  email: string;
  role: "ADMIN";
  active: boolean;
  password_hash: string;
  created_at: string;
}

export type PublicAdminUser = Omit<StoredAdminUser, "password_hash">;

export function sanitizeAdmin(user: StoredAdminUser): PublicAdminUser {
  const { password_hash: _, ...rest } = user;
  void _;
  return rest;
}

// ---------------------------------------------------------------------------
// Authentication
// ---------------------------------------------------------------------------

export async function authenticateAdminOrOwner(
  emailInput: string,
  passwordInput: string
): Promise<{
  userId: string;
  email: string;
  name: string;
  role: UserRole;
} | null> {
  const email = emailInput.trim().toLowerCase();
  const owner = getOwnerCredentials();

  // Check owner first
  if (email === owner.email) {
    const a = Buffer.from(passwordInput, "utf8");
    const b = Buffer.from(owner.password, "utf8");
    if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
      return {
        userId: owner.id,
        email: owner.email,
        name: owner.name,
        role: "OWNER",
      };
    }
    return null;
  }

  // Check admin accounts in Supabase
  const sb = getSupabaseAdmin();
  const { data, error } = await sb
    .from("admin_users")
    .select("*")
    .eq("email", email)
    .eq("active", true)
    .single();

  if (error || !data) return null;

  const admin = data as StoredAdminUser;
  if (!verifyPassword(passwordInput, admin.password_hash)) {
    return null;
  }

  return {
    userId: admin.id,
    email: admin.email,
    name: admin.name,
    role: "ADMIN",
  };
}

// ---------------------------------------------------------------------------
// Session validation
// ---------------------------------------------------------------------------

async function isSessionUserValid(session: SessionPayload): Promise<boolean> {
  if (session.role === "OWNER") {
    const owner = getOwnerCredentials();
    return session.userId === owner.id && session.email === owner.email;
  }

  const sb = getSupabaseAdmin();
  const { data, error } = await sb
    .from("admin_users")
    .select("id, active")
    .eq("id", session.userId)
    .single();

  if (error || !data) return false;
  return (data as { id: string; active: boolean }).active;
}

export async function requireAdminSession(): Promise<SessionPayload | null> {
  const session = await getSessionFromCookies();
  if (!session) return null;
  if (!(await isSessionUserValid(session))) return null;
  return session;
}

export async function requireOwnerSession(): Promise<SessionPayload | null> {
  const session = await requireAdminSession();
  if (!session || session.role !== "OWNER") return null;
  return session;
}

// ---------------------------------------------------------------------------
// Admin CRUD
// ---------------------------------------------------------------------------

export async function listAdminAccounts(): Promise<PublicAdminUser[]> {
  const sb = getSupabaseAdmin();
  const { data, error } = await sb
    .from("admin_users")
    .select("id, name, email, role, active, created_at")
    .order("created_at", { ascending: true });

  if (error || !data) return [];
  return data as PublicAdminUser[];
}

export async function createAdminAccount(input: {
  name: string;
  email: string;
  password: string;
}): Promise<{ ok: true; admin: PublicAdminUser } | { ok: false; error: string }> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const password = input.password;

  if (!name || !email || !password) {
    return { ok: false, error: "Name, email, and password are required." };
  }
  if (password.length < 8) {
    return {
      ok: false,
      error: "Admin password must be at least 8 characters.",
    };
  }

  const owner = getOwnerCredentials();
  if (email === owner.email) {
    return { ok: false, error: "Cannot reuse the Owner email address." };
  }

  const sb = getSupabaseAdmin();

  // Check current count
  const { count, error: countError } = await sb
    .from("admin_users")
    .select("id", { count: "exact", head: true });

  if (countError) {
    return { ok: false, error: "Database error checking admin count." };
  }

  if ((count ?? 0) >= MAX_ADMIN_ACCOUNTS) {
    return {
      ok: false,
      error: `Maximum limit of ${MAX_ADMIN_ACCOUNTS} Admin accounts reached. Remove an existing Admin first.`,
    };
  }

  // Check duplicate email
  const { data: existing } = await sb
    .from("admin_users")
    .select("id")
    .eq("email", email)
    .maybeSingle();

  if (existing) {
    return { ok: false, error: "An Admin with this email already exists." };
  }

  const newAdmin: StoredAdminUser = {
    id: `adm-${crypto.randomUUID().slice(0, 8)}`,
    name,
    email,
    role: "ADMIN",
    active: true,
    password_hash: hashPassword(password),
    created_at: new Date().toISOString(),
  };

  const { error: insertError } = await sb.from("admin_users").insert(newAdmin);
  if (insertError) {
    return { ok: false, error: "Database error creating admin account." };
  }

  return { ok: true, admin: sanitizeAdmin(newAdmin) };
}

export async function updateAdminAccount(
  id: string,
  updates: { name?: string; active?: boolean; password?: string }
): Promise<{ ok: true; admin: PublicAdminUser } | { ok: false; error: string }> {
  const sb = getSupabaseAdmin();

  const { data: existing, error: fetchError } = await sb
    .from("admin_users")
    .select("*")
    .eq("id", id)
    .single();

  if (fetchError || !existing) {
    return { ok: false, error: "Admin account not found." };
  }

  const updateFields: Record<string, unknown> = {};

  if (updates.password !== undefined) {
    if (updates.password.length < 8) {
      return {
        ok: false,
        error: "New password must be at least 8 characters.",
      };
    }
    updateFields.password_hash = hashPassword(updates.password);
  }
  if (updates.name !== undefined && updates.name.trim()) {
    updateFields.name = updates.name.trim();
  }
  if (typeof updates.active === "boolean") {
    updateFields.active = updates.active;
  }

  if (Object.keys(updateFields).length > 0) {
    const { error: updateError } = await sb
      .from("admin_users")
      .update(updateFields)
      .eq("id", id);

    if (updateError) {
      return { ok: false, error: "Database error updating admin account." };
    }
  }

  // Fetch updated record
  const { data: updated, error: refetchError } = await sb
    .from("admin_users")
    .select("id, name, email, role, active, created_at")
    .eq("id", id)
    .single();

  if (refetchError || !updated) {
    return { ok: false, error: "Failed to retrieve updated admin." };
  }

  return { ok: true, admin: updated as PublicAdminUser };
}

export async function deleteAdminAccount(id: string): Promise<boolean> {
  const sb = getSupabaseAdmin();
  const { error } = await sb.from("admin_users").delete().eq("id", id);
  return !error;
}
