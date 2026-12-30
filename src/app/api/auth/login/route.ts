import { NextResponse } from "next/server";
import {
  AUTH_COOKIE_MAX_AGE_SECONDS,
  AUTH_COOKIE_NAME,
  deriveExpectedToken,
  isHttpsRequest,
  isPasswordProtectionEnabled,
  verifyPassword,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!isPasswordProtectionEnabled()) {
    return NextResponse.json({ ok: true, protected: false });
  }

  let body: { password?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const candidate = typeof body.password === "string" ? body.password : "";
  if (!verifyPassword(candidate)) {
    return NextResponse.json(
      { error: "Invalid demo passcode. Please try again." },
      { status: 401 },
    );
  }

  const token = await deriveExpectedToken(process.env.DEMO_PASSWORD!.trim());
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: AUTH_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(req),
    path: "/",
    maxAge: AUTH_COOKIE_MAX_AGE_SECONDS,
  });
  return response;
}
