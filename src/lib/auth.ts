export const AUTH_COOKIE_NAME = "oncosnap_demo_auth";
export const AUTH_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

const SESSION_MESSAGE = "oncosnap-demo-session-v1";
const encoder = new TextEncoder();

export function isPasswordProtectionEnabled(
  env: Record<string, string | undefined> = process.env,
): boolean {
  return Boolean(env.DEMO_PASSWORD?.trim());
}

export function timingSafeEqualStrings(a: string, b: string): boolean {
  const bytesA = encoder.encode(a);
  const bytesB = encoder.encode(b);
  const maxLen = Math.max(bytesA.length, bytesB.length);
  let diff = bytesA.length ^ bytesB.length;
  for (let i = 0; i < maxLen; i++) {
    const byteA = i < bytesA.length ? bytesA[i] : 0;
    const byteB = i < bytesB.length ? bytesB[i] : 0;
    diff |= byteA ^ byteB;
  }
  return diff === 0;
}

export async function deriveExpectedToken(password: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(SESSION_MESSAGE),
  );
  const bytes = new Uint8Array(sig);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function verifyPassword(
  candidate: string,
  env: Record<string, string | undefined> = process.env,
): boolean {
  const configured = env.DEMO_PASSWORD?.trim() ?? "";
  if (!configured) return true;
  return timingSafeEqualStrings(candidate, configured);
}

export async function verifySessionCookie(
  cookieValue: string | undefined,
  env: Record<string, string | undefined> = process.env,
): Promise<boolean> {
  const configured = env.DEMO_PASSWORD?.trim() ?? "";
  if (!configured) return true;
  if (!cookieValue) return false;
  const expected = await deriveExpectedToken(configured);
  return timingSafeEqualStrings(cookieValue, expected);
}

export function readCookieFromHeader(
  cookieHeader: string | null,
  name: string,
): string | undefined {
  if (!cookieHeader) return undefined;
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const eqIdx = part.indexOf("=");
    if (eqIdx === -1) continue;
    const key = part.slice(0, eqIdx).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(eqIdx + 1).trim());
    }
  }
  return undefined;
}

export function sanitizeNextPath(rawNext: string | null | undefined): string {
  if (!rawNext) return "/";
  const trimmed = rawNext.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return "/";
  }
  return trimmed;
}

export function isHttpsRequest(req: Request): boolean {
  const forwardedProto = req.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0].trim().toLowerCase() === "https";
  }
  return req.url.startsWith("https://");
}
