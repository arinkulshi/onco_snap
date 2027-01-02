import type { EvidenceRef, PatientChart } from "@/types/oncology";
import {
  charlesBennettChart,
  walterNguyenChart,
} from "@/data/patients/heme-malignancies";
import { jamesMillerChart } from "@/data/patients/james-miller";
import { robertVanceChart } from "@/data/patients/robert-vance";
import {
  davidKowalskiChart,
  patriciaMoralesChart,
  raymondCarterChart,
} from "@/data/patients/solid-tumors-a";
import {
  evelynBrooksChart,
  marcusBellChart,
  thomasWashingtonChart,
} from "@/data/patients/solid-tumors-b";
import {
  gregoryAlvarezChart,
  kennethOConnorChart,
} from "@/data/patients/solid-tumors-c";

export const SYNTHETIC_PATIENTS: PatientChart[] = [
  robertVanceChart,
  jamesMillerChart,
  patriciaMoralesChart,
  davidKowalskiChart,
  raymondCarterChart,
  thomasWashingtonChart,
  evelynBrooksChart,
  marcusBellChart,
  gregoryAlvarezChart,
  kennethOConnorChart,
  charlesBennettChart,
  walterNguyenChart,
];

export function getPatientById(id: string): PatientChart | undefined {
  return SYNTHETIC_PATIENTS.find((patient) => patient.snapshot.id === id);
}

export type IndexedEvidenceRef = {
  path: string;
  ref: EvidenceRef;
};

export function collectAllEvidenceRefs(
  chart: PatientChart,
): IndexedEvidenceRef[] {
  const refs: IndexedEvidenceRef[] = [];

  for (const bm of chart.snapshot.biomarkers) {
    refs.push({ path: `snapshot.biomarkers[${bm.id}]`, ref: bm.evidence });
  }
  for (const flag of chart.snapshot.safetyFlags) {
    refs.push({ path: `snapshot.safetyFlags[${flag.id}]`, ref: flag.evidence });
  }
  for (const tx of chart.treatments) {
    refs.push({ path: `treatments[${tx.id}]`, ref: tx.evidence });
    for (const mod of tx.doseModifications) {
      refs.push({
        path: `treatments[${tx.id}].doseModifications[${mod.id}]`,
        ref: mod.evidence,
      });
    }
  }
  for (const series of chart.labSeries) {
    for (const pt of series.points) {
      refs.push({
        path: `labSeries[${series.id}].points[${pt.id}]`,
        ref: pt.evidence,
      });
    }
  }
  for (const ev of chart.diseaseEvents) {
    refs.push({ path: `diseaseEvents[${ev.id}]`, ref: ev.evidence });
  }
  for (const ev of chart.clinicalEvents) {
    refs.push({ path: `clinicalEvents[${ev.id}]`, ref: ev.evidence });
  }
  for (const qa of chart.quickPrompts) {
    qa.citations.forEach((citation, index) => {
      refs.push({
        path: `quickPrompts[${qa.id}].citations[${index}]`,
        ref: citation,
      });
    });
  }

  return refs;
}

export function collectAllEventIds(chart: PatientChart): Set<string> {
  const ids = new Set<string>();
  for (const bm of chart.snapshot.biomarkers) ids.add(bm.id);
  for (const flag of chart.snapshot.safetyFlags) ids.add(flag.id);
  for (const tx of chart.treatments) ids.add(tx.id);
  for (const ev of chart.diseaseEvents) ids.add(ev.id);
  for (const ev of chart.clinicalEvents) ids.add(ev.id);
  return ids;
}
