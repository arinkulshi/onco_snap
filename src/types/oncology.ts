export type DataOrigin = "VA_CPRS" | "COMMUNITY_CARE";

export type SourceDocType =
  | "progress_note"
  | "pathology"
  | "radiology"
  | "outside_pdf"
  | "discharge_summary"
  | "radiation_summary"
  | "lab_report"
  | "cardiology";

export type EvidenceRef = {
  docId: string;
  quote: string;
  label?: string;
};

export type SourceDocument = {
  id: string;
  docType: SourceDocType;
  origin: DataOrigin;
  date: string;
  title: string;
  author: string;
  facility: string;
  rawText: string;
};

export type Biomarker = {
  id: string;
  name: string;
  result: string;
  status: "positive" | "negative" | "actionable" | "info";
  date: string;
  assay: string;
  evidence: EvidenceRef;
};

export type SafetyFlag = {
  id: string;
  label: string;
  detail: string;
  severity: "critical" | "warning" | "info";
  date: string;
  evidence: EvidenceRef;
};

export type PatientSnapshot = {
  id: string;
  name: string;
  age: number;
  sex: "M" | "F";
  mrnLast4: string;
  vaSite: string;
  cancerType: string;
  shortCancerLabel: string;
  histology: string;
  dxDate: string;
  stage: string;
  metastaticSites: string[];
  currentLine: string;
  ecog: number;
  treatmentIntent: "Palliative" | "Curative";
  biomarkers: Biomarker[];
  safetyFlags: SafetyFlag[];
};

export type DoseModification = {
  id: string;
  date: string;
  change: string;
  reason: string;
  evidence: EvidenceRef;
};

export type TreatmentEvent = {
  id: string;
  category: "systemic" | "radiation" | "surgery";
  regimenName: string;
  shortLabel: string;
  lineOfTherapy?: string;
  origin: DataOrigin;
  startDate: string;
  endDate: string | null;
  status: "active" | "completed" | "held" | "discontinued";
  cyclesOrFractions?: string;
  stopReason?: string;
  doseModifications: DoseModification[];
  evidence: EvidenceRef;
};

export type LabPoint = {
  id: string;
  date: string;
  value: number;
  flag?: "H" | "L" | "CRITICAL" | "NORMAL";
  note?: string;
  evidence: EvidenceRef;
};

export type LabSeries = {
  id: string;
  metric: string;
  unit: string;
  referenceHigh?: number;
  referenceLow?: number;
  isPrimaryMarker: boolean;
  points: LabPoint[];
};

export type DiseaseEvent = {
  id: string;
  type: "imaging" | "pathology";
  modality: string;
  date: string;
  origin: DataOrigin;
  response: "baseline" | "response" | "stable" | "mixed" | "progression";
  oneLineImpression: string;
  measurements?: string;
  evidence: EvidenceRef;
};

export type ClinicalEvent = {
  id: string;
  type: "toxicity" | "er_visit" | "hospitalization" | "procedure";
  date: string;
  origin: DataOrigin;
  label: string;
  ctcaeGrade?: 1 | 2 | 3 | 4;
  intervention: string;
  evidence: EvidenceRef;
};

export type PrecomputedQa = {
  id: string;
  promptLabel: string;
  question: string;
  keywords: string[];
  answer: string;
  citations: EvidenceRef[];
  highlightedEventIds: string[];
};

export type PatientChart = {
  snapshot: PatientSnapshot;
  timelineRange: {
    start: string;
    end: string;
  };
  documents: SourceDocument[];
  treatments: TreatmentEvent[];
  labSeries: LabSeries[];
  diseaseEvents: DiseaseEvent[];
  clinicalEvents: ClinicalEvent[];
  quickPrompts: PrecomputedQa[];
};
