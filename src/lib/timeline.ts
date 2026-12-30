import type {
  ClinicalEvent,
  DiseaseEvent,
  EvidenceRef,
  LabSeries,
  PatientChart,
  TreatmentEvent,
} from "@/types/oncology";

export type ZoomPreset = "6M" | "1Y" | "3Y" | "ALL";

export type OriginFilter = {
  vaCprs: boolean;
  communityCare: boolean;
};

export type TimelineWindow = {
  startMs: number;
  endMs: number;
  startIso: string;
  endIso: string;
};

export type EvidenceSelection = {
  key: string;
  title: string;
  subtitle?: string;
  evidence: EvidenceRef;
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function parseIsoDate(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

function toIsoDate(ms: number): string {
  const dt = new Date(ms);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(dt.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatShortDate(iso: string): string {
  const dt = new Date(parseIsoDate(iso));
  return `${SHORT_MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}, ${dt.getUTCFullYear()}`;
}

export function formatMonthTick(ms: number): string {
  const dt = new Date(ms);
  const yy = String(dt.getUTCFullYear()).slice(-2);
  return `${SHORT_MONTHS[dt.getUTCMonth()]} '${yy}`;
}

function subtractUtcMonths(ms: number, months: number): number {
  const dt = new Date(ms);
  const targetYear = dt.getUTCFullYear();
  const targetMonth = dt.getUTCMonth() - months;
  const targetDay = dt.getUTCDate();
  const firstOfTarget = new Date(Date.UTC(targetYear, targetMonth, 1));
  const daysInTargetMonth = new Date(
    Date.UTC(
      firstOfTarget.getUTCFullYear(),
      firstOfTarget.getUTCMonth() + 1,
      0,
    ),
  ).getUTCDate();
  return Date.UTC(
    firstOfTarget.getUTCFullYear(),
    firstOfTarget.getUTCMonth(),
    Math.min(targetDay, daysInTargetMonth),
  );
}

export function computeTimelineWindow(
  range: { start: string; end: string },
  zoom: ZoomPreset,
): TimelineWindow {
  const rangeStartMs = parseIsoDate(range.start);
  const rangeEndMs = parseIsoDate(range.end);

  let startMs: number;
  let endMs: number;

  if (zoom === "ALL") {
    startMs = rangeStartMs - 14 * MS_PER_DAY;
    endMs = rangeEndMs + 14 * MS_PER_DAY;
  } else {
    const months = zoom === "6M" ? 6 : zoom === "1Y" ? 12 : 36;
    startMs = subtractUtcMonths(rangeEndMs, months);
    endMs = rangeEndMs + 10 * MS_PER_DAY;
  }

  return {
    startMs,
    endMs,
    startIso: toIsoDate(startMs),
    endIso: toIsoDate(endMs),
  };
}

export function dateToPercent(isoDate: string, window: TimelineWindow): number {
  const span = window.endMs - window.startMs;
  if (span <= 0) return 0;
  return ((parseIsoDate(isoDate) - window.startMs) / span) * 100;
}

export function getBarGeometry(
  startDate: string,
  endDate: string | null,
  window: TimelineWindow,
): {
  leftPct: number;
  widthPct: number;
  visible: boolean;
  clippedLeft: boolean;
  clippedRight: boolean;
} {
  const span = window.endMs - window.startMs;
  if (span <= 0) {
    return {
      leftPct: 0,
      widthPct: 0,
      visible: false,
      clippedLeft: false,
      clippedRight: false,
    };
  }

  const rawStart = parseIsoDate(startDate);
  const rawEnd = endDate === null ? window.endMs : parseIsoDate(endDate);

  if (rawEnd < window.startMs || rawStart > window.endMs) {
    return {
      leftPct: 0,
      widthPct: 0,
      visible: false,
      clippedLeft: false,
      clippedRight: false,
    };
  }

  const clippedLeft = rawStart < window.startMs;
  const clippedRight = endDate !== null && rawEnd > window.endMs;
  const clampedStart = Math.max(rawStart, window.startMs);
  const clampedEnd = Math.min(rawEnd, window.endMs);

  let leftPct = ((clampedStart - window.startMs) / span) * 100;
  let widthPct = ((clampedEnd - clampedStart) / span) * 100;

  const MIN_WIDTH = 2.5;
  if (widthPct < MIN_WIDTH) {
    widthPct = MIN_WIDTH;
    if (leftPct + widthPct > 100) {
      leftPct = 100 - widthPct;
    }
  }

  return {
    leftPct,
    widthPct,
    visible: true,
    clippedLeft,
    clippedRight,
  };
}

export function generateAxisTicks(
  window: TimelineWindow,
): Array<{ ms: number; label: string; pct: number }> {
  const span = window.endMs - window.startMs;
  if (span <= 0) return [];

  const approxMonths = span / (30.4375 * MS_PER_DAY);
  const stepMonths =
    approxMonths <= 7
      ? 1
      : approxMonths <= 14
        ? 2
        : approxMonths <= 28
          ? 3
          : 4;

  const startDt = new Date(window.startMs);
  let cursorYear = startDt.getUTCFullYear();
  let cursorMonth = startDt.getUTCMonth();

  // Advance to the next calendar month start if not exactly on day 1
  if (startDt.getUTCDate() > 1) {
    cursorMonth += 1;
    if (cursorMonth > 11) {
      cursorMonth = 0;
      cursorYear += 1;
    }
  }

  const ticks: Array<{ ms: number; label: string; pct: number }> = [];
  let cursorMs = Date.UTC(cursorYear, cursorMonth, 1);

  while (cursorMs <= window.endMs) {
    const pct = ((cursorMs - window.startMs) / span) * 100;
    if (pct >= 0 && pct <= 100) {
      ticks.push({ ms: cursorMs, label: formatMonthTick(cursorMs), pct });
    }
    cursorMonth += stepMonths;
    while (cursorMonth > 11) {
      cursorMonth -= 12;
      cursorYear += 1;
    }
    cursorMs = Date.UTC(cursorYear, cursorMonth, 1);
  }

  return ticks;
}

export function assignCollisionRows<T extends { date: string }>(
  items: T[],
  window: TimelineWindow,
  minGapPct = 13,
): Array<{ item: T; pct: number; row: number }> {
  const positioned = items
    .map((item) => ({ item, rawPct: dateToPercent(item.date, window) }))
    .filter((entry) => entry.rawPct >= -2 && entry.rawPct <= 102)
    .map((entry) => ({
      item: entry.item,
      pct: Math.min(99, Math.max(1, entry.rawPct)),
    }))
    .sort((a, b) => a.pct - b.pct);

  const lastPctByRow: number[] = [];

  return positioned.map((entry) => {
    let assignedRow = -1;
    for (let r = 0; r < lastPctByRow.length; r++) {
      if (entry.pct - lastPctByRow[r] >= minGapPct) {
        assignedRow = r;
        lastPctByRow[r] = entry.pct;
        break;
      }
    }
    if (assignedRow === -1) {
      assignedRow = lastPctByRow.length;
      lastPctByRow.push(entry.pct);
    }
    return { item: entry.item, pct: entry.pct, row: assignedRow };
  });
}

export function filterChartByOrigin(
  chart: PatientChart,
  filter: OriginFilter,
): {
  treatments: TreatmentEvent[];
  diseaseEvents: DiseaseEvent[];
  clinicalEvents: ClinicalEvent[];
  labSeries: LabSeries[];
} {
  const allowed = (origin: "VA_CPRS" | "COMMUNITY_CARE") =>
    origin === "VA_CPRS" ? filter.vaCprs : filter.communityCare;

  const docOriginMap = new Map(chart.documents.map((d) => [d.id, d.origin]));

  return {
    treatments: chart.treatments.filter((t) => allowed(t.origin)),
    diseaseEvents: chart.diseaseEvents.filter((e) => allowed(e.origin)),
    clinicalEvents: chart.clinicalEvents.filter((e) => allowed(e.origin)),
    labSeries: chart.labSeries.map((series) => ({
      ...series,
      points: series.points.filter((pt) => {
        const origin = docOriginMap.get(pt.evidence.docId);
        return origin ? allowed(origin) : true;
      }),
    })),
  };
}
