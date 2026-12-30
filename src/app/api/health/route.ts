import { NextResponse } from "next/server";
import { getLlmRuntimeStatus } from "@/lib/llm-config";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    ok: true,
    app: "onco-snap",
    llm: getLlmRuntimeStatus(),
  });
}
