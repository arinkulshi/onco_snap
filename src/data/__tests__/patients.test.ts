import { describe, expect, it } from "vitest";
import {
  SYNTHETIC_PATIENTS,
  collectAllEventIds,
  collectAllEvidenceRefs,
  getPatientById,
} from "@/data/patients";

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

describe("Synthetic VA Oncology Patient Charts", () => {
  it("exposes unique patients retrievable by getPatientById", () => {
    expect(SYNTHETIC_PATIENTS.length).toBeGreaterThanOrEqual(2);
    const ids = SYNTHETIC_PATIENTS.map((p) => p.snapshot.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const patient of SYNTHETIC_PATIENTS) {
      expect(getPatientById(patient.snapshot.id)).toBe(patient);
    }
    expect(getPatientById("non-existent-id")).toBeUndefined();
  });

  for (const chart of SYNTHETIC_PATIENTS) {
    describe(`chart: ${chart.snapshot.name} (${chart.snapshot.id})`, () => {
      it("has valid unique source documents with ISO dates and both VA/Community Care origins", () => {
        const docIds = new Set<string>();
        const docOrigins = new Set<string>();

        for (const doc of chart.documents) {
          expect(docIds.has(doc.id), `duplicate docId ${doc.id}`).toBe(false);
          docIds.add(doc.id);
          expect(doc.date).toMatch(ISO_DATE_RE);
          expect(doc.title.trim().length).toBeGreaterThan(0);
          expect(doc.rawText.trim().length).toBeGreaterThan(50);
          docOrigins.add(doc.origin);
        }

        expect(docOrigins.has("VA_CPRS")).toBe(true);
        expect(docOrigins.has("COMMUNITY_CARE")).toBe(true);

        const hasCommCareEvent =
          chart.treatments.some((t) => t.origin === "COMMUNITY_CARE") ||
          chart.diseaseEvents.some((e) => e.origin === "COMMUNITY_CARE") ||
          chart.clinicalEvents.some((e) => e.origin === "COMMUNITY_CARE");
        expect(hasCommCareEvent).toBe(true);
      });

      it("matches 100% of EvidenceRef quotes verbatim inside their referenced SourceDocument", () => {
        const docMap = new Map(chart.documents.map((d) => [d.id, d]));
        const refs = collectAllEvidenceRefs(chart);

        expect(refs.length).toBeGreaterThanOrEqual(20);

        for (const { path, ref } of refs) {
          const doc = docMap.get(ref.docId);
          expect(
            doc,
            `[${chart.snapshot.id}] ${path} references missing docId "${ref.docId}"`,
          ).toBeDefined();
          expect(
            ref.quote.trim().length,
            `[${chart.snapshot.id}] ${path} has empty quote`,
          ).toBeGreaterThan(0);
          expect(
            doc!.rawText.includes(ref.quote),
            `[${chart.snapshot.id}] ${path} quote not found verbatim in "${ref.docId}": ${JSON.stringify(ref.quote)}`,
          ).toBe(true);
        }
      });

      it("has chronologically sorted lab series with at least one primary marker", () => {
        expect(chart.labSeries.some((s) => s.isPrimaryMarker)).toBe(true);
        for (const series of chart.labSeries) {
          expect(series.points.length).toBeGreaterThanOrEqual(3);
          for (let i = 0; i < series.points.length; i++) {
            expect(series.points[i].date).toMatch(ISO_DATE_RE);
            if (i > 0) {
              expect(
                series.points[i].date >= series.points[i - 1].date,
                `[${chart.snapshot.id}] ${series.id} out of order at index ${i}`,
              ).toBe(true);
            }
          }
        }
      });

      it("references only valid event IDs inside quickPrompts.highlightedEventIds", () => {
        const validIds = collectAllEventIds(chart);
        expect(chart.quickPrompts.length).toBeGreaterThanOrEqual(3);

        for (const qa of chart.quickPrompts) {
          expect(qa.citations.length).toBeGreaterThanOrEqual(1);
          for (const id of qa.highlightedEventIds) {
            expect(
              validIds.has(id),
              `[${chart.snapshot.id}] quickPrompt "${qa.id}" references unknown event id "${id}"`,
            ).toBe(true);
          }
        }
      });
    });
  }
});
