import { describe, expect, it, vi } from "vitest";
import { robertVanceChart } from "@/data/patients/robert-vance";
import {
  askChartWithGemini,
  extractJsonObject,
  extractNoteOffline,
  filterValidEventIds,
  ingestNoteWithGemini,
  verifyCitationsAgainstDocs,
} from "@/lib/llm";

describe("LLM JSON & quote verification helpers", () => {
  it("parses plain JSON and fenced markdown JSON blocks", () => {
    expect(extractJsonObject('{"a":1}')).toEqual({ a: 1 });
    expect(extractJsonObject("```json\n{\"b\": \"ok\"}\n```")).toEqual({
      b: "ok",
    });
    expect(() => extractJsonObject("no json here")).toThrow();
  });

  it("verifies verbatim quotes and drops hallucinated quotes or unknown docIds", () => {
    const verified = verifyCitationsAgainstDocs(
      [
        {
          docId: "rv-doc-echo",
          quote:
            "left ventricular ejection fraction (lvef) estimated at 52% by simpson biplane.",
          label: "Echo",
        },
        {
          docId: "rv-doc-echo",
          quote: "This completely fabricated sentence never appeared in the chart.",
        },
        {
          docId: "does-not-exist",
          quote: "PD-L1 Tumor Proportion Score (TPS): 60%",
        },
      ],
      robertVanceChart.documents,
    );

    expect(verified).toHaveLength(1);
    expect(verified[0].docId).toBe("rv-doc-echo");
    // Original casing restored from source document
    expect(verified[0].quote).toBe(
      "Left ventricular ejection fraction (LVEF) estimated at 52% by Simpson biplane.",
    );
  });

  it("filters highlightedEventIds strictly to real chart event IDs", () => {
    const valid = filterValidEventIds(
      ["rv-tx-1l-maint", "fake-id-123", "rv-flag-lvef", "rv-tx-1l-maint"],
      robertVanceChart,
    );
    expect(valid).toEqual(["rv-tx-1l-maint", "rv-flag-lvef"]);
  });
});

describe("askChartWithGemini", () => {
  it("uses x-goog-api-key header, keeps only verified citations & valid IDs", async () => {
    const mockFetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      expect(String(input)).not.toContain("my-secret-key");
      const headers = init?.headers as Record<string, string>;
      expect(headers["x-goog-api-key"]).toBe("my-secret-key");

      return new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      answer:
                        "Baseline LVEF was 52% [1], and pembrolizumab was stopped for Grade 3 pneumonitis [2].",
                      citations: [
                        {
                          docId: "rv-doc-echo",
                          quote:
                            "Left ventricular ejection fraction (LVEF) estimated at 52% by Simpson biplane.",
                          label: "Echo 04/2024",
                        },
                        {
                          docId: "rv-doc-disch-pneum",
                          quote: "FABRICATED HALLUCINATION QUOTE",
                          label: "Fake",
                        },
                      ],
                      highlightedEventIds: ["rv-flag-lvef", "invented-id"],
                    }),
                  },
                ],
              },
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }) as unknown as typeof fetch;

    const result = await askChartWithGemini(
      robertVanceChart,
      "What was his baseline echo?",
      {
        env: {
          GEMINI_API_KEY: "my-secret-key",
          GEMINI_MODEL: "gemini-2.5-flash-lite",
          LLM_MODE: "auto",
        },
        fetchImpl: mockFetch,
      },
    );

    expect(result.source).toBe("gemini");
    expect(result.verifiedCitationCount).toBe(1);
    expect(result.citations).toHaveLength(1);
    expect(result.highlightedEventIds).toEqual(["rv-flag-lvef"]);
  });

  it("falls back cleanly to offline answer on HTTP 429", async () => {
    const mockFetch = vi.fn(
      async () => new Response("rate limited", { status: 429 }),
    ) as unknown as typeof fetch;

    const result = await askChartWithGemini(
      robertVanceChart,
      "Why were prior therapies stopped?",
      {
        env: { GEMINI_API_KEY: "k", LLM_MODE: "auto" },
        fetchImpl: mockFetch,
      },
    );

    expect(result.source).toBe("quick_prompt");
    expect(result.fallbackReason).toContain("offline fallback");
    expect(result.citations.length).toBeGreaterThanOrEqual(1);
  });

  it("skips network call when LLM_MODE=offline", async () => {
    const mockFetch = vi.fn() as unknown as typeof fetch;
    const result = await askChartWithGemini(robertVanceChart, "sotorasib", {
      env: { GEMINI_API_KEY: "k", LLM_MODE: "offline" },
      fetchImpl: mockFetch,
    });
    expect(mockFetch).not.toHaveBeenCalled();
    expect(result.source).toBe("local_search");
  });
});

describe("ingestNoteWithGemini & offline fallback", () => {
  it("extracts structured scan, lab point, and safety flag with verbatim quotes", async () => {
    const sampleText =
      "BRAIN MRI WITH CONTRAST (11/28/2026):\nNew 1.1 cm right frontal lobe enhancing metastasis.\nCEA: 19.4 ng/mL (H)\nRecommend stereotactic radiosurgery (SRS).";

    const mockFetch = vi.fn(async () => {
      return new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      summary: "Extracted new brain metastasis and rising CEA 19.4.",
                      treatments: [],
                      diseaseEvents: [
                        {
                          type: "imaging",
                          modality: "Brain MRI",
                          date: "2026-11-28",
                          response: "progression",
                          oneLineImpression: "New 1.1 cm R frontal brain met",
                          quote: "New 1.1 cm right frontal lobe enhancing metastasis.",
                        },
                      ],
                      clinicalEvents: [],
                      labPoints: [
                        {
                          labId: "rv-lab-cea",
                          date: "2026-11-28",
                          value: 19.4,
                          flag: "H",
                          note: "Rising with brain met",
                          quote: "CEA: 19.4 ng/mL (H)",
                        },
                      ],
                      safetyFlags: [
                        {
                          label: "New Brain Met (1.1 cm)",
                          detail: "Right frontal lobe; SRS recommended.",
                          severity: "critical",
                          date: "2026-11-28",
                          quote: "New 1.1 cm right frontal lobe enhancing metastasis.",
                        },
                      ],
                    }),
                  },
                ],
              },
            },
          ],
        }),
        { status: 200 },
      );
    }) as unknown as typeof fetch;

    const extraction = await ingestNoteWithGemini(
      robertVanceChart,
      {
        origin: "COMMUNITY_CARE",
        date: "2026-11-28",
        title: "OUTSIDE BRAIN MRI",
        rawText: sampleText,
      },
      {
        env: { GEMINI_API_KEY: "k", LLM_MODE: "auto" },
        fetchImpl: mockFetch,
      },
    );

    expect(extraction.source).toBe("gemini");
    expect(extraction.addedDiseaseEvents).toHaveLength(1);
    expect(extraction.addedLabPoints).toHaveLength(1);
    expect(extraction.addedSafetyFlags).toHaveLength(1);
    expect(
      extraction.document.rawText.includes(
        extraction.addedDiseaseEvents[0].evidence.quote,
      ),
    ).toBe(true);
    expect(
      extraction.document.rawText.includes(
        extraction.addedLabPoints[0].point.evidence.quote,
      ),
    ).toBe(true);
  });

  it("extracts labs, imaging, and toxicities offline via extractNoteOffline", () => {
    const rawText =
      "VA ONCOLOGY NOTE\nBrain MRI shows new 1.1 cm metastasis.\nGrade 3 neutropenia noted.\nANC: 0.8 K/uL (CRITICAL)\nCEA: 19.4 ng/mL (H)";
    const res = extractNoteOffline(robertVanceChart, {
      id: "test-off-1",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-12-08",
      title: "TEST NOTE",
      author: "Dr. Test",
      facility: "VA",
      rawText,
    });
    expect(res.source).toBe("local_fallback");
    expect(res.addedDiseaseEvents.length).toBeGreaterThanOrEqual(1);
    expect(res.addedClinicalEvents.length).toBeGreaterThanOrEqual(1);
    expect(res.addedLabPoints.length).toBe(2);
    expect(res.addedSafetyFlags.length).toBe(1);
  });
});
