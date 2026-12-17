import crypto from "crypto";
import fs from "fs";
import os from "os";
import path from "path";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "adunni_admin_session";

const AUTH_STORE_PATH = process.env.VERCEL
  ? path.join(os.tmpdir(), "adunnis-data", "admin-auth.json")
  : path.join(process.cwd(), "data", "admin-auth.json");

interface AdminAuthStore {
  passwordHash?: string;
  passwordSalt?: string;
  resetCode?: string;
  resetExpiresAt?: number;
}

function readAuthStore(): AdminAuthStore {
  try {
    if (!fs.existsSync(AUTH_STORE_PATH)) return {};
    return JSON.parse(fs.readFileSync(AUTH_STORE_PATH, "utf-8")) as AdminAuthStore;
  } catch {
    return {};
  }
}

function writeAuthStore(data: AdminAuthStore) {
  const dir = path.dirname(AUTH_STORE_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(AUTH_STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    "adunnis-essentials-dev-secret-change-in-production"
  );
}

export function getAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || "admin@adunnisessentials.com")
    .trim()
    .toLowerCase();
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const expectedEmail = getAdminEmail();
  if (email.trim().toLowerCase() !== expectedEmail) return false;

  const store = readAuthStore();
  if (store.passwordHash && store.passwordSalt) {
    const candidateHash = hashPassword(password, store.passwordSalt);
    return crypto.timingSafeEqual(
      Buffer.from(candidateHash, "hex"),
      Buffer.from(store.passwordHash, "hex")
    );
  }

  const envPassword = process.env.ADMIN_PASSWORD || "Adunni@2026";
  return password === envPassword;
}

export function generatePasswordResetCode(): string {
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const store = readAuthStore();
  store.resetCode = code;
  store.resetExpiresAt = Date.now() + 1000 * 60 * 15; // 15 minutes
  writeAuthStore(store);
  return code;
}

export function resetAdminPasswordWithCode(
  code: string,
  newPassword: string
): { ok: boolean; error?: string } {
  const store = readAuthStore();
  if (!store.resetCode || !store.resetExpiresAt) {
    return { ok: false, error: "No active reset code. Please request a new one." };
  }
  if (Date.now() > store.resetExpiresAt) {
    return { ok: false, error: "Reset code has expired. Please request a new one." };
  }
  if (code.trim() !== store.resetCode) {
    return { ok: false, error: "Invalid 6-digit reset code." };
  }
  if (newPassword.length < 6) {
    return { ok: false, error: "New password must be at least 6 characters." };
  }

  const salt = crypto.randomBytes(16).toString("hex");
  const passwordHash = hashPassword(newPassword, salt);
  writeAuthStore({
    passwordHash,
    passwordSalt: salt,
  });
  return { ok: true };
}

export function createSessionToken(email: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      email,
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
    })
  ).toString("base64url");

  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");

  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token || !token.includes(".")) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");

  if (sig !== expectedSig) return false;

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf-8")
    ) as { email?: string; exp?: number };
    return Boolean(decoded.exp && decoded.exp > Date.now());
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
