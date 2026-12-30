import { describe, expect, it } from "vitest";
import { jamesMillerChart } from "@/data/patients/james-miller";
import { robertVanceChart } from "@/data/patients/robert-vance";
import {
  answerChartOffline,
  splitTextForHighlight,
  tokenizeClinicalQuery,
} from "@/lib/search";

describe("splitTextForHighlight", () => {
  it("slices an exact single-line match accurately", () => {
    const res = splitTextForHighlight("Alpha Beta Gamma", "Beta");
    expect(res).toEqual({
      before: "Alpha ",
      match: "Beta",
      after: " Gamma",
      found: true,
    });
  });

  it("handles multiline and case-insensitive matches preserving original text", () => {
    const raw = "Line 1\nPD-L1 TPS: 60% (High)\nLine 3";
    const res = splitTextForHighlight(raw, "pd-l1 tps: 60%");
    expect(res.found).toBe(true);
    expect(res.match).toBe("PD-L1 TPS: 60%");
    expect(res.before + res.match + res.after).toBe(raw);
  });

  it("returns found=false safely for empty or missing quotes", () => {
    expect(splitTextForHighlight("Hello world", "").found).toBe(false);
    expect(splitTextForHighlight("Hello world", "missing text")).toEqual({
      before: "Hello world",
      match: "",
      after: "",
      found: false,
    });
  });
});

describe("tokenizeClinicalQuery", () => {
  it("expands clinical shorthand and removes stop words", () => {
    const tokens = tokenizeClinicalQuery("What about his kidney and echo?");
    expect(tokens).toContain("kidney");
    expect(tokens).toContain("renal");
    expect(tokens).toContain("creatinine");
    expect(tokens).toContain("echo");
    expect(tokens).toContain("lvef");
    expect(tokens).not.toContain("what");
    expect(tokens).not.toContain("his");
  });
});

describe("answerChartOffline", () => {
  it("matches exact quick-prompt labels and returns precomputed citations & highlights", () => {
    const res = answerChartOffline(
      robertVanceChart,
      "Why were prior therapies stopped?",
    );
    expect(res.source).toBe("quick_prompt");
    expect(res.citations.length).toBeGreaterThanOrEqual(2);
    expect(res.highlightedEventIds.length).toBeGreaterThanOrEqual(2);

    const cc = answerChartOffline(jamesMillerChart, "All Community Care records");
    expect(cc.source).toBe("quick_prompt");
    expect(cc.citations.length).toBe(2);
  });

  it("matches paraphrased clinical questions accurately", () => {
    const pembro = answerChartOffline(robertVanceChart, "Why did we stop pembro?");
    expect(pembro.citations.length).toBeGreaterThanOrEqual(1);
    expect(pembro.answer.toLowerCase()).toContain("pneumonitis");

    const echo = answerChartOffline(
      robertVanceChart,
      "Does he have a baseline echo?",
    );
    expect(echo.answer).toContain("52%");

    const nadir = answerChartOffline(
      jamesMillerChart,
      "What was his PSA nadir?",
    );
    expect(nadir.answer).toContain("0.8");
  });

  it("finds specific free-form chart details via local_search with 100% verbatim quotes", () => {
    const cases: Array<{
      chart: typeof robertVanceChart;
      query: string;
      expectedDocId: string;
    }> = [
      { chart: robertVanceChart, query: "sotorasib", expectedDocId: "rv-doc-2l-fu" },
      { chart: robertVanceChart, query: "Vitamin B12", expectedDocId: "rv-doc-1l-start" },
      { chart: jamesMillerChart, query: "Agent Orange", expectedDocId: "jm-doc-onc-init" },
      { chart: jamesMillerChart, query: "eplerenone", expectedDocId: "jm-doc-abi-nadir" },
      { chart: jamesMillerChart, query: "proctitis", expectedDocId: "jm-doc-cc-ebrt" },
      { chart: jamesMillerChart, query: "apixaban", expectedDocId: "jm-doc-echo" },
    ];

    for (const { chart, query, expectedDocId } of cases) {
      const res = answerChartOffline(chart, query);
      expect(res.source, `query "${query}" source`).toBe("local_search");
      expect(res.citations.length, `query "${query}" citations`).toBeGreaterThanOrEqual(1);
      expect(res.citations.some((c) => c.docId === expectedDocId)).toBe(true);

      const docMap = new Map(chart.documents.map((d) => [d.id, d]));
      for (const c of res.citations) {
        const doc = docMap.get(c.docId);
        expect(doc).toBeDefined();
        expect(doc!.rawText.includes(c.quote)).toBe(true);
      }
    }
  });

  it("uses synonym expansion for organ-level queries like kidney", () => {
    const res = answerChartOffline(jamesMillerChart, "kidney");
    expect(res.citations.length).toBeGreaterThanOrEqual(1);
    const combinedQuotes = res.citations.map((c) => c.quote).join(" ").toLowerCase();
    expect(
      combinedQuotes.includes("ckd") ||
        combinedQuotes.includes("creatinine") ||
        combinedQuotes.includes("egfr") ||
        combinedQuotes.includes("renal"),
    ).toBe(true);
  });

  it("returns honest empty response for unmatched queries", () => {
    const res = answerChartOffline(robertVanceChart, "xyzzy_no_match_999");
    expect(res.citations).toHaveLength(0);
    expect(res.highlightedEventIds).toHaveLength(0);
    expect(res.answer).toContain("No matching records found");
  });
});
