import "server-only";
import crypto from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { query } from "@/lib/db";

const scrypt = promisify(crypto.scrypt) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

const COOKIE = "yb_admin";
const SESSION_DAYS = 7;

export type Admin = { id: number; email: string; name: string };

/** Format shared with scripts/create-admin.mjs: scrypt$<salt b64>$<hash b64> */
export async function hashPassword(password: string) {
  const salt = crypto.randomBytes(16);
  const hash = await scrypt(password.normalize("NFKC"), salt, 64);
  return `scrypt$${salt.toString("base64")}$${hash.toString("base64")}`;
}

export async function verifyPassword(password: string, stored: string) {
  const [scheme, saltB64, hashB64] = stored.split("$");
  if (scheme !== "scrypt" || !saltB64 || !hashB64) return false;
  const expected = Buffer.from(hashB64, "base64");
  const actual = await scrypt(password.normalize("NFKC"), Buffer.from(saltB64, "base64"), expected.length);
  return crypto.timingSafeEqual(actual, expected);
}

const sha256 = (s: string) => crypto.createHash("sha256").update(s).digest("hex");

// Used when the email doesn't exist, so a failed login takes the same time either way
const DUMMY_HASH = `scrypt$${Buffer.alloc(16).toString("base64")}$${Buffer.alloc(64).toString("base64")}`;

const MAX_FAILURES = 5; // per email, and 20 per IP, within the window
const FAILURE_WINDOW = "15 minutes";

export type SignInResult = "ok" | "invalid" | "locked";

/** Checks email + password and starts a session. */
export async function signIn(email: string, password: string, ip: string | null): Promise<SignInResult> {
  email = email.trim().toLowerCase();

  const [recent] = await query<{ by_email: number; by_ip: number }>(
    `SELECT count(*) FILTER (WHERE email = $1)::int AS by_email,
            count(*) FILTER (WHERE ip = $2)::int AS by_ip
       FROM admin_login_failures WHERE created_at > now() - $3::interval`,
    [email, ip, FAILURE_WINDOW]
  );
  if (recent.by_email >= MAX_FAILURES || recent.by_ip >= MAX_FAILURES * 4) return "locked";

  const [user] = await query<{ id: number; password_hash: string }>(
    "SELECT id, password_hash FROM admin_users WHERE email = $1",
    [email]
  );
  const ok = await verifyPassword(password, user?.password_hash ?? DUMMY_HASH);
  if (!user || !ok) {
    await query("INSERT INTO admin_login_failures (email, ip) VALUES ($1, $2)", [email, ip]);
    return "invalid";
  }
  await query("DELETE FROM admin_login_failures WHERE email = $1 OR created_at < now() - interval '1 day'", [email]);

  const token = crypto.randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_DAYS * 86_400_000);
  await query("INSERT INTO admin_sessions (token_hash, user_id, expires_at) VALUES ($1, $2, $3)", [
    sha256(token),
    user.id,
    expires,
  ]);
  // Housekeeping: drop expired sessions
  await query("DELETE FROM admin_sessions WHERE expires_at < now()");

  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires,
  });
  return "ok";
}

export async function signOut() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await query("DELETE FROM admin_sessions WHERE token_hash = $1", [sha256(token)]);
  jar.delete(COOKIE);
}

/** The signed-in admin, or null. */
export async function getAdmin(): Promise<Admin | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const [admin] = await query<Admin>(
    `SELECT u.id, u.email, u.name FROM admin_sessions s
       JOIN admin_users u ON u.id = s.user_id
      WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [sha256(token)]
  );
  return admin ?? null;
}

/** Use at the top of every admin page and server action. */
export async function requireAdmin(): Promise<Admin> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
