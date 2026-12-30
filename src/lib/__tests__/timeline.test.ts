import { describe, expect, it } from "vitest";
import { jamesMillerChart } from "@/data/patients/james-miller";
import { robertVanceChart } from "@/data/patients/robert-vance";
import {
  assignCollisionRows,
  computeTimelineWindow,
  dateToPercent,
  filterChartByOrigin,
  formatShortDate,
  generateAxisTicks,
  getBarGeometry,
  parseIsoDate,
} from "@/lib/timeline";

describe("timeline utilities", () => {
  it("parses ISO dates in UTC consistently and formats short dates", () => {
    const ms = parseIsoDate("2025-09-12");
    expect(ms).toBe(Date.UTC(2025, 8, 12));
    expect(formatShortDate("2025-09-12")).toBe("Sep 12, 2025");
  });

  it("computes zoom windows in increasing span order (6M < 1Y < 3Y < ALL-padded)", () => {
    const range = robertVanceChart.timelineRange;
    const w6 = computeTimelineWindow(range, "6M");
    const w12 = computeTimelineWindow(range, "1Y");
    const w36 = computeTimelineWindow(range, "3Y");
    const wAll = computeTimelineWindow(range, "ALL");

    const span = (w: { startMs: number; endMs: number }) => w.endMs - w.startMs;
    expect(span(w6)).toBeLessThan(span(w12));
    expect(span(w12)).toBeLessThan(span(w36));
    expect(wAll.startMs).toBeLessThan(parseIsoDate(range.start));
    expect(wAll.endMs).toBeGreaterThan(parseIsoDate(range.end));
  });

  it("maps dates accurately to percentages inside the window", () => {
    const win = {
      startMs: parseIsoDate("2025-01-01"),
      endMs: parseIsoDate("2025-01-11"),
      startIso: "2025-01-01",
      endIso: "2025-01-11",
    };
    expect(dateToPercent("2025-01-01", win)).toBe(0);
    expect(dateToPercent("2025-01-06", win)).toBe(50);
    expect(dateToPercent("2025-01-11", win)).toBe(100);
  });

  it("computes bar geometry for ongoing, out-of-range, left-clipped, and short SBRT bars", () => {
    const win = computeTimelineWindow(
      { start: "2024-03-15", end: "2026-12-15" },
      "ALL",
    );

    // Ongoing bar extends to 100%
    const ongoing = getBarGeometry("2026-05-07", null, win);
    expect(ongoing.visible).toBe(true);
    expect(ongoing.leftPct + ongoing.widthPct).toBeCloseTo(100, 5);
    expect(ongoing.clippedRight).toBe(false);

    // Out-of-range bar is hidden
    const hidden = getBarGeometry("2020-01-01", "2020-06-01", win);
    expect(hidden.visible).toBe(false);

    // Left-clipped bar inside 1Y zoom
    const win1Y = computeTimelineWindow(
      { start: "2024-03-15", end: "2026-12-15" },
      "1Y",
    );
    const clipped = getBarGeometry("2025-01-01", "2026-06-01", win1Y);
    expect(clipped.visible).toBe(true);
    expect(clipped.clippedLeft).toBe(true);
    expect(clipped.leftPct).toBe(0);

    // 3-day SBRT course enforces minimum clickable width >= 2.5%
    const sbrt = getBarGeometry("2024-11-11", "2024-11-14", win);
    expect(sbrt.visible).toBe(true);
    expect(sbrt.widthPct).toBeGreaterThanOrEqual(2.5);
    expect(sbrt.leftPct + sbrt.widthPct).toBeLessThanOrEqual(100);
  });

  it("generates sorted calendar month ticks within 0..100% across presets", () => {
    for (const preset of ["6M", "1Y", "3Y", "ALL"] as const) {
      const win = computeTimelineWindow(robertVanceChart.timelineRange, preset);
      const ticks = generateAxisTicks(win);
      expect(ticks.length).toBeGreaterThanOrEqual(3);
      for (let i = 0; i < ticks.length; i++) {
        expect(ticks[i].pct).toBeGreaterThanOrEqual(0);
        expect(ticks[i].pct).toBeLessThanOrEqual(100);
        if (i > 0) {
          expect(ticks[i].ms).toBeGreaterThan(ticks[i - 1].ms);
        }
      }
    }
  });

  it("separates same-date clinical events onto distinct collision rows", () => {
    const win = computeTimelineWindow(jamesMillerChart.timelineRange, "ALL");
    const rows = assignCollisionRows(jamesMillerChart.clinicalEvents, win, 16);
    const june18 = rows.filter((r) => r.item.date === "2026-06-18");
    expect(june18).toHaveLength(2);
    expect(new Set(june18.map((r) => r.row)).size).toBe(2);
  });

  it("filters treatments, disease events, clinical events, and lab points by origin", () => {
    const ccOnly = filterChartByOrigin(robertVanceChart, {
      vaCprs: false,
      communityCare: true,
    });
    expect(ccOnly.treatments.length).toBe(1);
    expect(ccOnly.treatments[0].origin).toBe("COMMUNITY_CARE");
    expect(ccOnly.diseaseEvents.every((e) => e.origin === "COMMUNITY_CARE")).toBe(true);
    expect(ccOnly.clinicalEvents).toHaveLength(0);
    const ccCeaPoints = ccOnly.labSeries.find((s) => s.metric === "CEA")?.points ?? [];
    expect(ccCeaPoints.length).toBe(2);

    const vaOnly = filterChartByOrigin(robertVanceChart, {
      vaCprs: true,
      communityCare: false,
    });
    expect(vaOnly.treatments.every((t) => t.origin === "VA_CPRS")).toBe(true);
    expect(vaOnly.diseaseEvents.every((e) => e.origin === "VA_CPRS")).toBe(true);
    const vaCeaPoints = vaOnly.labSeries.find((s) => s.metric === "CEA")?.points ?? [];
    expect(vaCeaPoints.length).toBe(6);

    const none = filterChartByOrigin(robertVanceChart, {
      vaCprs: false,
      communityCare: false,
    });
    expect(none.treatments).toHaveLength(0);
    expect(none.diseaseEvents).toHaveLength(0);
    expect(none.clinicalEvents).toHaveLength(0);
    expect(none.labSeries.every((s) => s.points.length === 0)).toBe(true);
  });
});
