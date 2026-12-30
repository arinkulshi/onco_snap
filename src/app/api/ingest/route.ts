import { NextResponse } from "next/server";
import { getPatientById } from "@/data/patients";
import {
  AUTH_COOKIE_NAME,
  readCookieFromHeader,
  verifySessionCookie,
} from "@/lib/auth";
import { ingestNoteWithGemini } from "@/lib/llm";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const cookieVal = readCookieFromHeader(
    req.headers.get("cookie"),
    AUTH_COOKIE_NAME,
  );
  if (!(await verifySessionCookie(cookieVal))) {
    return NextResponse.json(
      { error: "Unauthorized — demo passcode required" },
      { status: 401 },
    );
  }

  let body: {
    patientId?: unknown;
    title?: unknown;
    date?: unknown;
    origin?: unknown;
    facility?: unknown;
    author?: unknown;
    rawText?: unknown;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const patientId = typeof body.patientId === "string" ? body.patientId : "";
  const chart = getPatientById(patientId);
  if (!chart) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 });
  }

  const rawText = typeof body.rawText === "string" ? body.rawText.trim() : "";
  if (rawText.length < 20) {
    return NextResponse.json(
      { error: "Please paste at least 20 characters of clinical note text." },
      { status: 400 },
    );
  }
  if (rawText.length > 15000) {
    return NextResponse.json(
      { error: "Note text exceeds 15,000 character limit." },
      { status: 400 },
    );
  }

  const extraction = await ingestNoteWithGemini(chart, {
    title: typeof body.title === "string" ? body.title : undefined,
    date: typeof body.date === "string" ? body.date : undefined,
    origin: body.origin === "COMMUNITY_CARE" ? "COMMUNITY_CARE" : "VA_CPRS",
    facility: typeof body.facility === "string" ? body.facility : undefined,
    author: typeof body.author === "string" ? body.author : undefined,
    rawText,
  });

  return NextResponse.json(extraction);
}
