import type { LabPoint, LabSeries, PatientChart } from "@/types/oncology";
import { formatShortDate } from "@/lib/timeline";

export type LabSummaryStats = {
  baseline: LabPoint | null;
  latest: LabPoint | null;
  minPoint: LabPoint | null;
  maxPoint: LabPoint | null;
};

export function computeLabSummaryStats(series: LabSeries): LabSummaryStats {
  if (series.points.length === 0) {
    return { baseline: null, latest: null, minPoint: null, maxPoint: null };
  }

  const sorted = [...series.points].sort((a, b) =>
    a.date.localeCompare(b.date),
  );

  let minPoint = sorted[0];
  let maxPoint = sorted[0];
  for (const pt of sorted) {
    if (pt.value < minPoint.value) minPoint = pt;
    if (pt.value > maxPoint.value) maxPoint = pt;
  }

  return {
    baseline: sorted[0],
    latest: sorted[sorted.length - 1],
    minPoint,
    maxPoint,
  };
}

export function formatCprsSummary(chart: PatientChart): string {
  const s = chart.snapshot;
  const lines: string[] = [];

  lines.push(
    `ONCOLOGY SUMMARY [SYNTHETIC DEMO] — ${s.name} (${s.age}${s.sex}, ${s.mrnLast4})`,
  );
  lines.push(
    `Diagnosis: ${s.cancerType} | ${s.stage} | ${s.histology} (Dx ${formatShortDate(s.dxDate)})`,
  );
  lines.push(
    `Current Line: ${s.currentLine} | ECOG ${s.ecog} | Intent: ${s.treatmentIntent}`,
  );

  if (s.biomarkers.length > 0) {
    lines.push(
      `Biomarkers: ${s.biomarkers.map((b) => `${b.name}: ${b.result}`).join(", ")}`,
    );
  }

  if (s.safetyFlags.length > 0) {
    lines.push(
      `Key Flags: ${s.safetyFlags.map((f) => f.label).join(", ")}`,
    );
  }

  lines.push("");
  lines.push("Treatment History:");
  for (const tx of chart.treatments) {
    const parts: string[] = [
      `- ${tx.regimenName} (${formatShortDate(tx.startDate)} to ${
        tx.endDate ? formatShortDate(tx.endDate) : "Ongoing"
      })`,
    ];
    if (tx.origin === "COMMUNITY_CARE") {
      parts[0] += " [CommCare]";
    }
    if (tx.cyclesOrFractions) {
      parts.push(tx.cyclesOrFractions);
    }
    if (tx.stopReason) {
      parts.push(`Stopped: ${tx.stopReason}`);
    }
    if (tx.doseModifications.length > 0) {
      const mods = tx.doseModifications
        .map((m) => `${m.change} (${formatShortDate(m.date)})`)
        .join(", ");
      parts.push(`Dose Mods: ${mods}`);
    }
    lines.push(parts.join("; "));
  }

  if (chart.labSeries.length > 0) {
    const latestLabs = chart.labSeries
      .map((series) => {
        const latest = computeLabSummaryStats(series).latest;
        if (!latest) return null;
        return `${series.metric} ${latest.value} ${series.unit} (${formatShortDate(latest.date)})`;
      })
      .filter((x): x is string => x !== null);
    if (latestLabs.length > 0) {
      lines.push("");
      lines.push(`Latest Labs: ${latestLabs.join(" | ")}`);
    }
  }

  if (chart.diseaseEvents.length > 0) {
    const latestScan = [...chart.diseaseEvents].sort((a, b) =>
      b.date.localeCompare(a.date),
    )[0];
    lines.push(
      `Latest Scan/Path: ${formatShortDate(latestScan.date)} ${latestScan.modality}: ${latestScan.oneLineImpression}`,
    );
  }

  return lines.join("\n");
}
