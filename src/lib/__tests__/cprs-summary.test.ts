import { describe, expect, it } from "vitest";
import { charlesBennettChart } from "@/data/patients/heme-malignancies";
import { robertVanceChart } from "@/data/patients/robert-vance";
import { davidKowalskiChart } from "@/data/patients/solid-tumors-a";
import { computeLabSummaryStats, formatCprsSummary } from "@/lib/cprs-summary";

describe("cprs-summary utilities", () => {
  it("computes baseline, latest, min, and max stats accurately", () => {
    const cea = robertVanceChart.labSeries.find((s) => s.metric === "CEA")!;
    const stats = computeLabSummaryStats(cea);
    expect(stats.baseline?.value).toBe(42.5);
    expect(stats.latest?.value).toBe(11.8);
    expect(stats.minPoint?.value).toBe(5.8);
    expect(stats.maxPoint?.value).toBe(42.5);

    const empty = computeLabSummaryStats({
      id: "empty",
      metric: "Test",
      unit: "u",
      isPrimaryMarker: false,
      points: [],
    });
    expect(empty.baseline).toBeNull();
    expect(empty.latest).toBeNull();
  });

  it("formats a structured CPRS summary including CommCare tags, dose mods, and stop reasons", () => {
    const rv = formatCprsSummary(robertVanceChart);
    expect(rv).toContain("ONCOLOGY SUMMARY [SYNTHETIC DEMO] — Robert Vance");
    expect(rv).toContain("PD-L1 (TPS): 60% (High)");
    expect(rv).toContain("[CommCare]");
    expect(rv).toContain("Stopped: Gr3 immune-mediated pneumonitis");
    expect(rv).toContain("Dose Mods: Docetaxel -20%");
    expect(rv).toContain("Latest Labs:");
    expect(rv).toContain("Latest Scan/Path:");

    const dk = formatCprsSummary(davidKowalskiChart);
    expect(dk).toContain("David Kowalski");
    expect(dk).toContain("Oxaliplatin stopped after C8");

    const cb = formatCprsSummary(charlesBennettChart);
    expect(cb).toContain("Charles Bennett");
    expect(cb).toContain("t(11;14)");
    expect(cb).toContain("M-Spike");
  });
});
