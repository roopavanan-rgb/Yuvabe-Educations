/**
 * Server-side check of a reCAPTCHA v2 token. Returns true only when Google
 * confirms the token. Fails closed: a missing secret or network error counts
 * as "not verified".
 */
export async function verifyRecaptcha(token: unknown, remoteIp?: string | null): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    console.error("reCAPTCHA: RECAPTCHA_SECRET_KEY is not set");
    return false;
  }
  if (typeof token !== "string" || !token) return false;

  const params = new URLSearchParams({ secret, response: token });
  if (remoteIp) params.set("remoteip", remoteIp);

  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
      cache: "no-store",
    });
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!data.success) console.warn("reCAPTCHA: verification failed", data["error-codes"]);
    return data.success === true;
  } catch (err) {
    console.error("reCAPTCHA: verify request failed", err);
    return false;
  }
}

/** Best-effort client IP from proxy headers (Vercel sets x-forwarded-for). */
export function clientIp(req: Request): string | null {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null;
}
