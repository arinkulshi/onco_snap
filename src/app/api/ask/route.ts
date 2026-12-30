import { NextResponse } from "next/server";
import { getPatientById } from "@/data/patients";
import {
  AUTH_COOKIE_NAME,
  readCookieFromHeader,
  verifySessionCookie,
} from "@/lib/auth";
import { askChartWithGemini } from "@/lib/llm";
import type { SourceDocument } from "@/types/oncology";

export const dynamic = "force-dynamic";

function sanitizeExtraDocuments(raw: unknown): SourceDocument[] {
  if (!Array.isArray(raw)) return [];
  const valid: SourceDocument[] = [];
  for (const item of raw.slice(0, 10)) {
    if (!item || typeof item !== "object") continue;
    const d = item as Record<string, unknown>;
    if (
      typeof d.id === "string" &&
      typeof d.date === "string" &&
      typeof d.title === "string" &&
      typeof d.rawText === "string"
    ) {
      valid.push({
        id: d.id.slice(0, 80),
        docType: "progress_note",
        origin: d.origin === "COMMUNITY_CARE" ? "COMMUNITY_CARE" : "VA_CPRS",
        date: d.date.slice(0, 10),
        title: d.title.slice(0, 160),
        author: typeof d.author === "string" ? d.author.slice(0, 120) : "Ingested Note",
        facility: typeof d.facility === "string" ? d.facility.slice(0, 160) : "VA / External",
        rawText: d.rawText.slice(0, 15000),
      });
    }
  }
  return valid;
}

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
    question?: unknown;
    extraDocuments?: unknown;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const patientId = typeof body.patientId === "string" ? body.patientId : "";
  const baseChart = getPatientById(patientId);
  if (!baseChart) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 });
  }

  const question = typeof body.question === "string" ? body.question.trim() : "";
  if (!question) {
    return NextResponse.json(
      { error: "Question must not be empty" },
      { status: 400 },
    );
  }
  if (question.length > 1000) {
    return NextResponse.json(
      { error: "Question is too long (max 1000 characters)" },
      { status: 400 },
    );
  }

  const extraDocs = sanitizeExtraDocuments(body.extraDocuments);
  const existingIds = new Set(baseChart.documents.map((d) => d.id));
  const mergedChart =
    extraDocs.length > 0
      ? {
          ...baseChart,
          documents: [
            ...baseChart.documents,
            ...extraDocs.filter((d) => !existingIds.has(d.id)),
          ],
        }
      : baseChart;

  const result = await askChartWithGemini(mergedChart, question);
  return NextResponse.json(result);
}
