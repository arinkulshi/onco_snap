import { describe, expect, it } from "vitest";
import {
  deriveExpectedToken,
  isPasswordProtectionEnabled,
  readCookieFromHeader,
  sanitizeNextPath,
  verifyPassword,
  verifySessionCookie,
} from "@/lib/auth";

describe("auth helpers", () => {
  it("detects when DEMO_PASSWORD protection is enabled", () => {
    expect(isPasswordProtectionEnabled({})).toBe(false);
    expect(isPasswordProtectionEnabled({ DEMO_PASSWORD: "" })).toBe(false);
    expect(isPasswordProtectionEnabled({ DEMO_PASSWORD: "   " })).toBe(false);
    expect(isPasswordProtectionEnabled({ DEMO_PASSWORD: "secret" })).toBe(true);
  });

  it("derives a deterministic 64-char hex HMAC token without exposing plaintext", async () => {
    const t1 = await deriveExpectedToken("va-demo-2026");
    const t2 = await deriveExpectedToken("va-demo-2026");
    const t3 = await deriveExpectedToken("different-password");

    expect(t1).toMatch(/^[a-f0-9]{64}$/);
    expect(t1).toBe(t2);
    expect(t1).not.toBe(t3);
    expect(t1).not.toContain("va-demo-2026");
  });

  it("verifies passwords strictly when DEMO_PASSWORD is set", () => {
    const env = { DEMO_PASSWORD: "MyStrongPass123" };
    expect(verifyPassword("MyStrongPass123", env)).toBe(true);
    expect(verifyPassword("MyStrongPass12", env)).toBe(false);
    expect(verifyPassword("MyStrongPass1234", env)).toBe(false);
    expect(verifyPassword("", env)).toBe(false);
    expect(verifyPassword("anything", {})).toBe(true);
  });

  it("verifies signed session cookies and rejects tampered values", async () => {
    const env = { DEMO_PASSWORD: "va-demo-2026" };
    const validToken = await deriveExpectedToken("va-demo-2026");
    const wrongToken = await deriveExpectedToken("other-pass");

    expect(await verifySessionCookie(undefined, {})).toBe(true);
    expect(await verifySessionCookie(undefined, env)).toBe(false);
    expect(await verifySessionCookie("va-demo-2026", env)).toBe(false);
    expect(await verifySessionCookie(wrongToken, env)).toBe(false);
    expect(await verifySessionCookie(validToken, env)).toBe(true);
  });

  it("parses a named cookie from Cookie header", () => {
    const header = "foo=bar; oncosnap_demo_auth=abc123; baz=qux";
    expect(readCookieFromHeader(header, "oncosnap_demo_auth")).toBe("abc123");
    expect(readCookieFromHeader(header, "missing")).toBeUndefined();
    expect(readCookieFromHeader(null, "oncosnap_demo_auth")).toBeUndefined();
  });

  it("sanitizes redirect next paths to prevent open redirects", () => {
    expect(sanitizeNextPath(undefined)).toBe("/");
    expect(sanitizeNextPath("/")).toBe("/");
    expect(sanitizeNextPath("/?patient=james-miller")).toBe(
      "/?patient=james-miller",
    );
    expect(sanitizeNextPath("https://evil.example")).toBe("/");
    expect(sanitizeNextPath("//evil.example")).toBe("/");
  });
});
