import type { PatientChart } from "@/types/oncology";

export const thomasWashingtonChart: PatientChart = {
  snapshot: {
    id: "thomas-washington",
    name: "Thomas Washington",
    age: 70,
    sex: "M",
    mrnLast4: "V-8842",
    vaSite: "VA Atlanta HCS (Synthetic)",
    cancerType: "Stage IV Clear Cell Renal Cell Carcinoma",
    shortCancerLabel: "Stage IV ccRCC",
    histology: "Clear Cell RCC (Grade 3)",
    dxDate: "2024-01-22",
    stage: "IV (Lung & Mediastinal Nodes)",
    metastaticSites: ["Bilateral Pulmonary Nodules", "Hilar Lymph Nodes"],
    currentLine: "2L: Cabozantinib 40 mg daily (reduced)",
    ecog: 1,
    treatmentIntent: "Palliative",
    biomarkers: [
      {
        id: "tw-bm-imdc",
        name: "IMDC Risk",
        result: "Intermediate (1 pt)",
        status: "info",
        date: "2024-07-09",
        assay: "Clinical Criteria",
        evidence: { docId: "tw-doc-1l-start", quote: "IMDC Risk Group: Intermediate (1 point: time from diagnosis to systemic therapy < 1 year)." },
      },
      {
        id: "tw-bm-hist",
        name: "Histology",
        result: "Clear Cell",
        status: "actionable",
        date: "2024-01-28",
        assay: "Surgical Path",
        evidence: { docId: "tw-doc-cc-neph", quote: "Pathology: Clear cell renal cell carcinoma, ISUP Grade 3, 7.2 cm." },
      },
      {
        id: "tw-bm-sarc",
        name: "Sarcomatoid",
        result: "Absent",
        status: "negative",
        date: "2024-01-28",
        assay: "Surgical Path",
        evidence: { docId: "tw-doc-cc-neph", quote: "Sarcomatoid / rhabdoid features: Absent." },
      },
    ],
    safetyFlags: [
      {
        id: "tw-flag-hep",
        label: "Prior Gr3 IO Hepatitis",
        detail: "ALT peaked 312 U/L on Pembro; steroids given, Pembro permanently stopped.",
        severity: "critical",
        date: "2025-02-14",
        evidence: { docId: "tw-doc-hep", quote: "Grade 3 immune-mediated hepatitis (ALT 312 U/L). Pembrolizumab permanently discontinued; initiated prednisone 1 mg/kg with 6-week taper." },
      },
      {
        id: "tw-flag-ckd",
        label: "Solitary Kidney / CKD 3a",
        detail: "Prior R nephrectomy; baseline Cr ~1.5 mg/dL, protect renal function.",
        severity: "warning",
        date: "2024-01-28",
        evidence: { docId: "tw-doc-cc-neph", quote: "Underwent robotic radical right nephrectomy on 01/22/2024 (now solitary left kidney)." },
      },
      {
        id: "tw-flag-ppe",
        label: "Cabo 60 → 40 mg (PPE)",
        detail: "Dose reduced for Grade 2 palmar-plantar erythrodysesthesia.",
        severity: "warning",
        date: "2026-03-19",
        evidence: { docId: "tw-doc-2l-fu", quote: "Cabozantinib reduced from 60 mg daily to 40 mg daily due to Grade 2 palmar-plantar erythrodysesthesia (hand-foot soreness)." },
      },
    ],
  },
  timelineRange: { start: "2024-01-01", end: "2026-12-15" },
  documents: [
    {
      id: "tw-doc-cc-neph",
      docType: "outside_pdf",
      origin: "COMMUNITY_CARE",
      date: "2024-01-28",
      title: "OUTSIDE RECORD: RADICAL RIGHT NEPHRECTOMY",
      author: "Dr. M. Turner, MD (Urologic Oncology)",
      facility: "Peachtree Urology Associates (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL SURGICAL SUMMARY ***
FACILITY: Peachtree Urology Associates, Atlanta, GA
DATE: 01/28/2024
PATIENT: WASHINGTON, THOMAS (70M) | SYNTHETIC | LAST4: V-8842

PROCEDURE:
Underwent robotic radical right nephrectomy on 01/22/2024 (now solitary left kidney).
Pathology: Clear cell renal cell carcinoma, ISUP Grade 3, 7.2 cm.
Sarcomatoid / rhabdoid features: Absent.

LABS (01/28/2024):
- ALT: 24 U/mL
- Creatinine: 1.48 mg/dL (H)
- Hemoglobin: 12.2 g/dL (L)
/es/ M. Turner, MD`,
    },
    {
      id: "tw-doc-1l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2024-07-09",
      title: "VA ONCOLOGY — RELAPSE & 1L PEMBRO + AXITINIB",
      author: "Dr. E. Carter, MD (Medical Oncology)",
      facility: "VA Atlanta HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY CONSULT
DATE: 07/09/2024
IMAGING (07/03/2024): Multiple new bilateral pulmonary nodules (largest 1.8 cm) and right hilar adenopathy.
- IMDC Risk Group: Intermediate (1 point: time from diagnosis to systemic therapy < 1 year).

PLAN: Start 1L Pembrolizumab 200 mg IV q21d + Axitinib 5 mg PO BID.

LABS (07/09/2024):
- ALT: 28 U/mL
- Creatinine: 1.52 mg/dL (H)
- Hemoglobin: 12.6 g/dL (L)
/es/ E. Carter, MD`,
    },
    {
      id: "tw-doc-hep",
      docType: "discharge_summary",
      origin: "VA_CPRS",
      date: "2025-02-14",
      title: "VA ONCOLOGY — GR3 IO HEPATITIS (PEMBRO STOPPED)",
      author: "Dr. E. Carter, MD (Medical Oncology)",
      facility: "VA Atlanta HCS",
      rawText: `TITLE: ONCOLOGY URGENT TOXICITY NOTE
DATE: 02/14/2025
LABS (02/14/2025):
- ALT: 312 U/mL (CRITICAL)
- AST: 228 U/L | Total Bilirubin: 1.1 mg/dL | Viral hepatitis panel negative.
- Creatinine: 1.55 mg/dL (H)
- Hemoglobin: 12.1 g/dL (L)

ASSESSMENT:
Grade 3 immune-mediated hepatitis (ALT 312 U/L). Pembrolizumab permanently discontinued; initiated prednisone 1 mg/kg with 6-week taper.
Axitinib also held pending LFT normalization.
/es/ E. Carter, MD`,
    },
    {
      id: "tw-doc-prog",
      docType: "radiology",
      origin: "VA_CPRS",
      date: "2025-10-22",
      title: "CT CHEST — PULMONARY PROGRESSION OFF IO",
      author: "Dr. H. Diaz, MD (Radiology)",
      facility: "VA Atlanta HCS",
      rawText: `TITLE: CT CHEST WITH CONTRAST
DATE: 10/22/2025
FINDINGS: Lung nodules enlarged (index RLL 1.8 cm -> 2.7 cm) and 2 new subcentimeter nodules.
IMPRESSION: Radiographic progression off systemic therapy following 02/2025 IO hepatitis.

LABS (10/22/2025):
- ALT: 31 U/mL
- Creatinine: 1.50 mg/dL (H)
- Hemoglobin: 11.9 g/dL (L)
/es/ H. Diaz, MD`,
    },
    {
      id: "tw-doc-2l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2025-11-11",
      title: "VA ONCOLOGY — START 2L CABOZANTINIB",
      author: "Dr. E. Carter, MD (Medical Oncology)",
      facility: "VA Atlanta HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY PROGRESS NOTE
DATE: 11/11/2025
PLAN: Start 2L Cabozantinib 60 mg PO daily (no checkpoint inhibitor re-challenge given prior Gr3 hepatitis).

LABS (11/11/2025):
- ALT: 27 U/mL
- Creatinine: 1.54 mg/dL (H)
- Hemoglobin: 12.0 g/dL (L)
/es/ E. Carter, MD`,
    },
    {
      id: "tw-doc-2l-fu",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-03-19",
      title: "VA ONCOLOGY — CABO RESPONSE & PPE DOSE MOD",
      author: "Dr. E. Carter, MD (Medical Oncology)",
      facility: "VA Atlanta HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 03/19/2026
IMAGING (03/16/2026): Index RLL lung nodule decreased 2.7 cm -> 1.6 cm (Partial Response).
TOXICITY: Cabozantinib reduced from 60 mg daily to 40 mg daily due to Grade 2 palmar-plantar erythrodysesthesia (hand-foot soreness).

LABS (03/19/2026):
- ALT: 34 U/mL
- Creatinine: 1.58 mg/dL (H)
- Hemoglobin: 11.5 g/dL (L)
/es/ E. Carter, MD`,
    },
  ],
  treatments: [
    {
      id: "tw-tx-neph",
      category: "surgery",
      regimenName: "Robotic Radical Right Nephrectomy",
      shortLabel: "R Nephrectomy",
      origin: "COMMUNITY_CARE",
      startDate: "2024-01-22",
      endDate: "2024-01-22",
      status: "completed",
      doseModifications: [],
      evidence: { docId: "tw-doc-cc-neph", quote: "Underwent robotic radical right nephrectomy on 01/22/2024 (now solitary left kidney)." },
    },
    {
      id: "tw-tx-1l",
      category: "systemic",
      regimenName: "1L: Pembrolizumab + Axitinib",
      shortLabel: "1L Pembro/Axitinib",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2024-07-09",
      endDate: "2025-02-14",
      status: "discontinued",
      stopReason: "Gr3 immune-mediated hepatitis (ALT 312)",
      doseModifications: [],
      evidence: { docId: "tw-doc-hep", quote: "Grade 3 immune-mediated hepatitis (ALT 312 U/L). Pembrolizumab permanently discontinued; initiated prednisone 1 mg/kg with 6-week taper." },
    },
    {
      id: "tw-tx-2l",
      category: "systemic",
      regimenName: "2L: Cabozantinib (oral TKI)",
      shortLabel: "2L Cabozantinib",
      lineOfTherapy: "2L",
      origin: "VA_CPRS",
      startDate: "2025-11-11",
      endDate: null,
      status: "active",
      cyclesOrFractions: "40 mg daily",
      doseModifications: [
        {
          id: "tw-mod-cabo",
          date: "2026-03-19",
          change: "Reduced 60 → 40 mg daily",
          reason: "Gr2 palmar-plantar erythrodysesthesia",
          evidence: { docId: "tw-doc-2l-fu", quote: "Cabozantinib reduced from 60 mg daily to 40 mg daily due to Grade 2 palmar-plantar erythrodysesthesia (hand-foot soreness)." },
        },
      ],
      evidence: { docId: "tw-doc-2l-start", quote: "Start 2L Cabozantinib 60 mg PO daily (no checkpoint inhibitor re-challenge given prior Gr3 hepatitis)." },
    },
  ],
  labSeries: [
    {
      id: "tw-lab-alt",
      metric: "ALT",
      unit: "U/mL",
      referenceHigh: 40,
      isPrimaryMarker: true,
      points: [
        { id: "tw-alt-1", date: "2024-01-28", value: 24, flag: "NORMAL", evidence: { docId: "tw-doc-cc-neph", quote: "ALT: 24 U/mL" } },
        { id: "tw-alt-2", date: "2024-07-09", value: 28, flag: "NORMAL", evidence: { docId: "tw-doc-1l-start", quote: "ALT: 28 U/mL" } },
        { id: "tw-alt-3", date: "2025-02-14", value: 312, flag: "CRITICAL", note: "Gr3 IO hepatitis", evidence: { docId: "tw-doc-hep", quote: "ALT: 312 U/mL (CRITICAL)" } },
        { id: "tw-alt-4", date: "2025-10-22", value: 31, flag: "NORMAL", note: "Normalized off IO", evidence: { docId: "tw-doc-prog", quote: "ALT: 31 U/mL" } },
        { id: "tw-alt-5", date: "2025-11-11", value: 27, flag: "NORMAL", evidence: { docId: "tw-doc-2l-start", quote: "ALT: 27 U/mL" } },
        { id: "tw-alt-6", date: "2026-03-19", value: 34, flag: "NORMAL", evidence: { docId: "tw-doc-2l-fu", quote: "ALT: 34 U/mL" } },
      ],
    },
    {
      id: "tw-lab-cr",
      metric: "Creatinine",
      unit: "mg/dL",
      referenceHigh: 1.3,
      isPrimaryMarker: false,
      points: [
        { id: "tw-cr-1", date: "2024-01-28", value: 1.48, flag: "H", evidence: { docId: "tw-doc-cc-neph", quote: "Creatinine: 1.48 mg/dL (H)" } },
        { id: "tw-cr-2", date: "2024-07-09", value: 1.52, flag: "H", evidence: { docId: "tw-doc-1l-start", quote: "Creatinine: 1.52 mg/dL (H)" } },
        { id: "tw-cr-3", date: "2025-02-14", value: 1.55, flag: "H", evidence: { docId: "tw-doc-hep", quote: "Creatinine: 1.55 mg/dL (H)" } },
        { id: "tw-cr-4", date: "2025-10-22", value: 1.5, flag: "H", evidence: { docId: "tw-doc-prog", quote: "Creatinine: 1.50 mg/dL (H)" } },
        { id: "tw-cr-5", date: "2026-03-19", value: 1.58, flag: "H", evidence: { docId: "tw-doc-2l-fu", quote: "Creatinine: 1.58 mg/dL (H)" } },
      ],
    },
    {
      id: "tw-lab-hgb",
      metric: "Hemoglobin",
      unit: "g/dL",
      referenceLow: 13.0,
      isPrimaryMarker: false,
      points: [
        { id: "tw-hgb-1", date: "2024-01-28", value: 12.2, flag: "L", evidence: { docId: "tw-doc-cc-neph", quote: "Hemoglobin: 12.2 g/dL (L)" } },
        { id: "tw-hgb-2", date: "2024-07-09", value: 12.6, flag: "L", evidence: { docId: "tw-doc-1l-start", quote: "Hemoglobin: 12.6 g/dL (L)" } },
        { id: "tw-hgb-3", date: "2025-02-14", value: 12.1, flag: "L", evidence: { docId: "tw-doc-hep", quote: "Hemoglobin: 12.1 g/dL (L)" } },
        { id: "tw-hgb-4", date: "2025-10-22", value: 11.9, flag: "L", evidence: { docId: "tw-doc-prog", quote: "Hemoglobin: 11.9 g/dL (L)" } },
        { id: "tw-hgb-5", date: "2026-03-19", value: 11.5, flag: "L", evidence: { docId: "tw-doc-2l-fu", quote: "Hemoglobin: 11.5 g/dL (L)" } },
      ],
    },
  ],
  diseaseEvents: [
    {
      id: "tw-dis-path",
      type: "pathology",
      modality: "Nephrectomy",
      date: "2024-01-28",
      origin: "COMMUNITY_CARE",
      response: "baseline",
      oneLineImpression: "7.2 cm Clear Cell RCC, Grade 3, no sarcomatoid",
      evidence: { docId: "tw-doc-cc-neph", quote: "Pathology: Clear cell renal cell carcinoma, ISUP Grade 3, 7.2 cm." },
    },
    {
      id: "tw-dis-ct0",
      type: "imaging",
      modality: "CT Chest",
      date: "2024-07-03",
      origin: "VA_CPRS",
      response: "progression",
      oneLineImpression: "Relapse: bilateral lung nodules (1.8 cm) + hilar nodes",
      evidence: { docId: "tw-doc-1l-start", quote: "Multiple new bilateral pulmonary nodules (largest 1.8 cm) and right hilar adenopathy." },
    },
    {
      id: "tw-dis-ct1",
      type: "imaging",
      modality: "CT Chest",
      date: "2025-10-22",
      origin: "VA_CPRS",
      response: "progression",
      oneLineImpression: "RLL nodule 1.8 → 2.7 cm + 2 new nodules off IO",
      evidence: { docId: "tw-doc-prog", quote: "Lung nodules enlarged (index RLL 1.8 cm -> 2.7 cm) and 2 new subcentimeter nodules." },
    },
    {
      id: "tw-dis-ct2",
      type: "imaging",
      modality: "CT Chest",
      date: "2026-03-16",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "RLL nodule 2.7 → 1.6 cm (PR on Cabozantinib)",
      evidence: { docId: "tw-doc-2l-fu", quote: "Index RLL lung nodule decreased 2.7 cm -> 1.6 cm (Partial Response)." },
    },
  ],
  clinicalEvents: [
    {
      id: "tw-clin-hep",
      type: "toxicity",
      date: "2025-02-14",
      origin: "VA_CPRS",
      label: "Gr3 IO Hepatitis (312)",
      ctcaeGrade: 3,
      intervention: "Prednisone 1 mg/kg taper; Pembro permanently stopped",
      evidence: { docId: "tw-doc-hep", quote: "Grade 3 immune-mediated hepatitis (ALT 312 U/L). Pembrolizumab permanently discontinued; initiated prednisone 1 mg/kg with 6-week taper." },
    },
    {
      id: "tw-clin-ppe",
      type: "toxicity",
      date: "2026-03-19",
      origin: "VA_CPRS",
      label: "Gr2 Hand-Foot (PPE)",
      ctcaeGrade: 2,
      intervention: "Cabozantinib reduced 60 → 40 mg daily",
      evidence: { docId: "tw-doc-2l-fu", quote: "Cabozantinib reduced from 60 mg daily to 40 mg daily due to Grade 2 palmar-plantar erythrodysesthesia (hand-foot soreness)." },
    },
  ],
  quickPrompts: [
    {
      id: "tw-qa-stop",
      promptLabel: "Why was Pembro stopped?",
      question: "Why was Pembrolizumab discontinued?",
      keywords: ["stop", "stopped", "discontinued", "pembro", "pembrolizumab", "hepatitis", "alt", "why"],
      answer: "Pembrolizumab was permanently discontinued on 02/14/2025 due to Grade 3 immune-mediated hepatitis with ALT spiking to 312 U/L; he was treated with a 6-week prednisone taper [1].",
      citations: [{ docId: "tw-doc-hep", quote: "Grade 3 immune-mediated hepatitis (ALT 312 U/L). Pembrolizumab permanently discontinued; initiated prednisone 1 mg/kg with 6-week taper.", label: "Toxicity Note 02/2025" }],
      highlightedEventIds: ["tw-flag-hep", "tw-clin-hep", "tw-tx-1l"],
    },
    {
      id: "tw-qa-renal",
      promptLabel: "Kidney / nephrectomy status?",
      question: "What is his baseline kidney status and prior surgery?",
      keywords: ["kidney", "renal", "nephrectomy", "creatinine", "ckd", "community", "outside"],
      answer: "He underwent outside robotic radical right nephrectomy at Peachtree Urology Associates (01/22/2024) and has a solitary left kidney with baseline CKD 3a (Cr ~1.48–1.58 mg/dL) [1].",
      citations: [{ docId: "tw-doc-cc-neph", quote: "Underwent robotic radical right nephrectomy on 01/22/2024 (now solitary left kidney).", label: "CommCare Surg 01/2024" }],
      highlightedEventIds: ["tw-tx-neph", "tw-flag-ckd"],
    },
    {
      id: "tw-qa-cabo",
      promptLabel: "Current Cabozantinib status?",
      question: "How is he responding to Cabozantinib?",
      keywords: ["cabozantinib", "cabo", "2l", "response", "dose", "reduced"],
      answer: "He achieved a Partial Response (index RLL lung nodule 2.7 → 1.6 cm), with Cabozantinib reduced from 60 mg to 40 mg daily for Grade 2 hand-foot soreness [1].",
      citations: [{ docId: "tw-doc-2l-fu", quote: "Index RLL lung nodule decreased 2.7 cm -> 1.6 cm (Partial Response).", label: "Onc Note 03/2026" }],
      highlightedEventIds: ["tw-tx-2l", "tw-flag-ppe", "tw-dis-ct2"],
    },
  ],
};

export const evelynBrooksChart: PatientChart = {
  snapshot: {
    id: "evelyn-brooks",
    name: "Evelyn Brooks",
    age: 58,
    sex: "F",
    mrnLast4: "V-2940",
    vaSite: "VA Boston HCS (Synthetic)",
    cancerType: "Metastatic Triple-Negative Breast Cancer",
    shortCancerLabel: "mTNBC · HER2-low",
    histology: "Triple-Negative IDC (HER2 1+)",
    dxDate: "2024-03-11",
    stage: "IV (Chest Wall, Liver)",
    metastaticSites: ["L Chest Wall", "Hepatic Segment 2/3"],
    currentLine: "2L: Sacituzumab govitecan (25% red)",
    ecog: 1,
    treatmentIntent: "Palliative",
    biomarkers: [
      {
        id: "eb-bm-tn",
        name: "ER / PR",
        result: "Negative (<1%)",
        status: "negative",
        date: "2024-03-11",
        assay: "IHC",
        evidence: { docId: "eb-doc-path", quote: "ER: Negative (<1%). PR: Negative (<1%)." },
      },
      {
        id: "eb-bm-her2",
        name: "HER2",
        result: "IHC 1+ (Low)",
        status: "actionable",
        date: "2024-03-11",
        assay: "IHC 4B5",
        evidence: { docId: "eb-doc-path", quote: "HER2: IHC 1+ (HER2-low; eligible for future T-DXd)." },
      },
      {
        id: "eb-bm-pdl1",
        name: "PD-L1 (CPS)",
        result: "15 (Positive)",
        status: "actionable",
        date: "2024-03-11",
        assay: "IHC 22C3",
        evidence: { docId: "eb-doc-path", quote: "PD-L1 Combined Positive Score (CPS): 15 (Positive)." },
      },
      {
        id: "eb-bm-brca",
        name: "gBRCA1/2",
        result: "Negative",
        status: "negative",
        date: "2024-03-11",
        assay: "Germline Panel",
        evidence: { docId: "eb-doc-path", quote: "Germline BRCA1/2: Negative." },
      },
    ],
    safetyFlags: [
      {
        id: "eb-flag-neut",
        label: "Gr3 Neutropenia (ANC 0.7)",
        detail: "On Sacituzumab govitecan; G-CSF added + 25% dose reduction.",
        severity: "critical",
        date: "2026-04-22",
        evidence: { docId: "eb-doc-sg-mod", quote: "Grade 3 neutropenia (ANC: 0.7 K/uL (CRITICAL)) and Grade 2 diarrhea; initiated pegfilgrastim support and reduced Sacituzumab govitecan by 25%." },
      },
      {
        id: "eb-flag-rt",
        label: "Outside Chest Wall RT",
        detail: "30 Gy / 10 fx palliative RT (New England RadOnc, 10/2024).",
        severity: "info",
        date: "2024-10-28",
        evidence: { docId: "eb-doc-cc-rt", quote: "Completed palliative left chest wall radiation therapy: 30 Gy in 10 fractions (10/14/2024 to 10/25/2024)." },
      },
    ],
  },
  timelineRange: { start: "2024-02-15", end: "2026-12-15" },
  documents: [
    {
      id: "eb-doc-path",
      docType: "pathology",
      origin: "VA_CPRS",
      date: "2024-03-11",
      title: "BIOPSY & BIOMARKER PANEL — mTNBC",
      author: "Dr. C. Ortiz, MD (Pathology)",
      facility: "VA Boston HCS",
      rawText: `TITLE: SURGICAL PATHOLOGY & BIOMARKERS
DATE: 03/11/2024
PATIENT: BROOKS, EVELYN (58F) | SYNTHETIC | LAST4: V-2940
HISTORY: US Navy veteran with recurrent triple-negative breast cancer involving left chest wall and liver.

BIOMARKERS:
- ER: Negative (<1%). PR: Negative (<1%).
- HER2: IHC 1+ (HER2-low; eligible for future T-DXd).
- PD-L1 Combined Positive Score (CPS): 15 (Positive).
- Germline BRCA1/2: Negative.

LABS (03/11/2024):
- CA 15-3: 112 U/mL (H)
- ANC: 4.6 K/uL
- Hemoglobin: 11.8 g/dL (L)
/es/ C. Ortiz, MD`,
    },
    {
      id: "eb-doc-1l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2024-04-02",
      title: "VA ONCOLOGY — 1L PEMBRO + NAB-PACLITAXEL",
      author: "Dr. A. Cohen, MD (Medical Oncology)",
      facility: "VA Boston HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY CONSULT
DATE: 04/02/2024
PLAN: Initiate 1L Pembrolizumab 200 mg q21d + nab-Paclitaxel 100 mg/m2 Days 1, 8, 15 q28d (PD-L1 CPS 15).

LABS (04/02/2024):
- CA 15-3: 108 U/mL (H)
- ANC: 4.2 K/uL
- Hemoglobin: 11.5 g/dL (L)
/es/ A. Cohen, MD`,
    },
    {
      id: "eb-doc-cc-rt",
      docType: "radiation_summary",
      origin: "COMMUNITY_CARE",
      date: "2024-10-28",
      title: "OUTSIDE RECORD: CHEST WALL PALLIATIVE RT",
      author: "Dr. G. Sullivan, MD (Radiation Oncology)",
      facility: "New England Radiation Oncology (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL RADIATION SUMMARY ***
FACILITY: New England Radiation Oncology, Boston, MA
DATE: 10/28/2024
REASON: Painful ulcerating left chest wall plaque.

TREATMENT:
Completed palliative left chest wall radiation therapy: 30 Gy in 10 fractions (10/14/2024 to 10/25/2024).
Skin erythema Grade 1; pain improved substantially.

LABS (10/25/2024):
- CA 15-3: 38 U/mL (H)
- Hemoglobin: 11.1 g/dL (L)
/es/ G. Sullivan, MD`,
    },
    {
      id: "eb-doc-prog",
      docType: "radiology",
      origin: "VA_CPRS",
      date: "2026-01-19",
      title: "CT ABD/PELVIS — HEPATIC PROGRESSION",
      author: "Dr. P. Shah, MD (Radiology)",
      facility: "VA Boston HCS",
      rawText: `TITLE: CT CHEST/ABDOMEN/PELVIS WITH CONTRAST
DATE: 01/19/2026
IMPRESSION: Progression in left hepatic lobe (segment 2/3 lesion 1.6 cm -> 3.5 cm) and new liver satellite lesion.

LABS (01/19/2026):
- CA 15-3: 89 U/mL (H)
- ANC: 3.5 K/uL
- Hemoglobin: 11.0 g/dL (L)
/es/ P. Shah, MD`,
    },
    {
      id: "eb-doc-sg-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-02-09",
      title: "VA ONCOLOGY — START 2L SACITUZUMAB GOVITECAN",
      author: "Dr. A. Cohen, MD (Medical Oncology)",
      facility: "VA Boston HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY PROGRESS NOTE
DATE: 02/09/2026
PLAN:
1. 1L Pembrolizumab + nab-Paclitaxel discontinued 01/23/2026 due to hepatic progression.
2. Start 2L Sacituzumab govitecan (Trodelvy) 10 mg/kg IV Days 1, 8 q21 days.

LABS (02/09/2026):
- CA 15-3: 92 U/mL (H)
- ANC: 3.3 K/uL
- Hemoglobin: 10.9 g/dL (L)
/es/ A. Cohen, MD`,
    },
    {
      id: "eb-doc-sg-mod",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-04-22",
      title: "VA ONCOLOGY — GR3 NEUTROPENIA & 25% DOSE MOD",
      author: "Dr. A. Cohen, MD (Medical Oncology)",
      facility: "VA Boston HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 04/22/2026
TOXICITY:
Grade 3 neutropenia (ANC: 0.7 K/uL (CRITICAL)) and Grade 2 diarrhea; initiated pegfilgrastim support and reduced Sacituzumab govitecan by 25%.

IMAGING (04/20/2026):
Liver segment 2/3 mass decreased from 3.5 cm to 2.1 cm (Partial Response).

LABS (04/22/2026):
- CA 15-3: 34 U/mL (H)
- Hemoglobin: 10.2 g/dL (L)
/es/ A. Cohen, MD`,
    },
  ],
  treatments: [
    {
      id: "eb-tx-1l",
      category: "systemic",
      regimenName: "1L: Pembrolizumab + nab-Paclitaxel",
      shortLabel: "1L Pembro/nab-Pac",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2024-04-02",
      endDate: "2026-01-23",
      status: "discontinued",
      stopReason: "Hepatic progression",
      doseModifications: [],
      evidence: { docId: "eb-doc-sg-start", quote: "1L Pembrolizumab + nab-Paclitaxel discontinued 01/23/2026 due to hepatic progression." },
    },
    {
      id: "eb-tx-rt",
      category: "radiation",
      regimenName: "Palliative L Chest Wall RT (30 Gy / 10 fx)",
      shortLabel: "Chest Wall RT",
      origin: "COMMUNITY_CARE",
      startDate: "2024-10-14",
      endDate: "2024-10-25",
      status: "completed",
      cyclesOrFractions: "30 Gy / 10 fx",
      doseModifications: [],
      evidence: { docId: "eb-doc-cc-rt", quote: "Completed palliative left chest wall radiation therapy: 30 Gy in 10 fractions (10/14/2024 to 10/25/2024)." },
    },
    {
      id: "eb-tx-2l",
      category: "systemic",
      regimenName: "2L: Sacituzumab govitecan (ADC)",
      shortLabel: "2L Sacituzumab",
      lineOfTherapy: "2L",
      origin: "VA_CPRS",
      startDate: "2026-02-09",
      endDate: null,
      status: "active",
      cyclesOrFractions: "7.5 mg/kg (-25%)",
      doseModifications: [
        {
          id: "eb-mod-sg",
          date: "2026-04-22",
          change: "Reduced -25% + G-CSF",
          reason: "Gr3 neutropenia (ANC 0.7) & Gr2 diarrhea",
          evidence: { docId: "eb-doc-sg-mod", quote: "initiated pegfilgrastim support and reduced Sacituzumab govitecan by 25%." },
        },
      ],
      evidence: { docId: "eb-doc-sg-start", quote: "Start 2L Sacituzumab govitecan (Trodelvy) 10 mg/kg IV Days 1, 8 q21 days." },
    },
  ],
  labSeries: [
    {
      id: "eb-lab-ca153",
      metric: "CA 15-3",
      unit: "U/mL",
      referenceHigh: 30,
      isPrimaryMarker: true,
      points: [
        { id: "eb-ca-1", date: "2024-03-11", value: 112, flag: "H", evidence: { docId: "eb-doc-path", quote: "CA 15-3: 112 U/mL (H)" } },
        { id: "eb-ca-2", date: "2024-04-02", value: 108, flag: "H", evidence: { docId: "eb-doc-1l-start", quote: "CA 15-3: 108 U/mL (H)" } },
        { id: "eb-ca-3", date: "2024-10-25", value: 38, flag: "H", evidence: { docId: "eb-doc-cc-rt", quote: "CA 15-3: 38 U/mL (H)" } },
        { id: "eb-ca-4", date: "2026-01-19", value: 89, flag: "H", evidence: { docId: "eb-doc-prog", quote: "CA 15-3: 89 U/mL (H)" } },
        { id: "eb-ca-5", date: "2026-02-09", value: 92, flag: "H", evidence: { docId: "eb-doc-sg-start", quote: "CA 15-3: 92 U/mL (H)" } },
        { id: "eb-ca-6", date: "2026-04-22", value: 34, flag: "H", evidence: { docId: "eb-doc-sg-mod", quote: "CA 15-3: 34 U/mL (H)" } },
      ],
    },
    {
      id: "eb-lab-anc",
      metric: "ANC",
      unit: "K/uL",
      referenceLow: 1.5,
      isPrimaryMarker: false,
      points: [
        { id: "eb-anc-1", date: "2024-03-11", value: 4.6, flag: "NORMAL", evidence: { docId: "eb-doc-path", quote: "ANC: 4.6 K/uL" } },
        { id: "eb-anc-2", date: "2024-04-02", value: 4.2, flag: "NORMAL", evidence: { docId: "eb-doc-1l-start", quote: "ANC: 4.2 K/uL" } },
        { id: "eb-anc-3", date: "2026-01-19", value: 3.5, flag: "NORMAL", evidence: { docId: "eb-doc-prog", quote: "ANC: 3.5 K/uL" } },
        { id: "eb-anc-4", date: "2026-02-09", value: 3.3, flag: "NORMAL", evidence: { docId: "eb-doc-sg-start", quote: "ANC: 3.3 K/uL" } },
        { id: "eb-anc-5", date: "2026-04-22", value: 0.7, flag: "CRITICAL", note: "Gr3 neutropenia", evidence: { docId: "eb-doc-sg-mod", quote: "ANC: 0.7 K/uL (CRITICAL)" } },
      ],
    },
    {
      id: "eb-lab-hgb",
      metric: "Hemoglobin",
      unit: "g/dL",
      referenceLow: 12.0,
      isPrimaryMarker: false,
      points: [
        { id: "eb-hgb-1", date: "2024-03-11", value: 11.8, flag: "L", evidence: { docId: "eb-doc-path", quote: "Hemoglobin: 11.8 g/dL (L)" } },
        { id: "eb-hgb-2", date: "2024-04-02", value: 11.5, flag: "L", evidence: { docId: "eb-doc-1l-start", quote: "Hemoglobin: 11.5 g/dL (L)" } },
        { id: "eb-hgb-3", date: "2024-10-25", value: 11.1, flag: "L", evidence: { docId: "eb-doc-cc-rt", quote: "Hemoglobin: 11.1 g/dL (L)" } },
        { id: "eb-hgb-4", date: "2026-01-19", value: 11.0, flag: "L", evidence: { docId: "eb-doc-prog", quote: "Hemoglobin: 11.0 g/dL (L)" } },
        { id: "eb-hgb-5", date: "2026-04-22", value: 10.2, flag: "L", evidence: { docId: "eb-doc-sg-mod", quote: "Hemoglobin: 10.2 g/dL (L)" } },
      ],
    },
  ],
  diseaseEvents: [
    {
      id: "eb-dis-bx",
      type: "pathology",
      modality: "Biopsy/IHC",
      date: "2024-03-11",
      origin: "VA_CPRS",
      response: "baseline",
      oneLineImpression: "mTNBC, HER2-low (1+), PD-L1 CPS 15, gBRCA neg",
      evidence: { docId: "eb-doc-path", quote: "HER2: IHC 1+ (HER2-low; eligible for future T-DXd)." },
    },
    {
      id: "eb-dis-ct1",
      type: "imaging",
      modality: "CT Abd/Pelvis",
      date: "2026-01-19",
      origin: "VA_CPRS",
      response: "progression",
      oneLineImpression: "Liver seg 2/3 1.6 → 3.5 cm + new satellite",
      evidence: { docId: "eb-doc-prog", quote: "Progression in left hepatic lobe (segment 2/3 lesion 1.6 cm -> 3.5 cm) and new liver satellite lesion." },
    },
    {
      id: "eb-dis-ct2",
      type: "imaging",
      modality: "CT Abd/Pelvis",
      date: "2026-04-20",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Liver mass 3.5 → 2.1 cm (PR on Sacituzumab)",
      evidence: { docId: "eb-doc-sg-mod", quote: "Liver segment 2/3 mass decreased from 3.5 cm to 2.1 cm (Partial Response)." },
    },
  ],
  clinicalEvents: [
    {
      id: "eb-clin-neut",
      type: "toxicity",
      date: "2026-04-22",
      origin: "VA_CPRS",
      label: "Gr3 Neutropenia (0.7)",
      ctcaeGrade: 3,
      intervention: "Pegfilgrastim added + Sacituzumab -25%",
      evidence: { docId: "eb-doc-sg-mod", quote: "Grade 3 neutropenia (ANC: 0.7 K/uL (CRITICAL)) and Grade 2 diarrhea; initiated pegfilgrastim support and reduced Sacituzumab govitecan by 25%." },
    },
  ],
  quickPrompts: [
    {
      id: "eb-qa-next",
      promptLabel: "Future HER2-low option?",
      question: "Is she eligible for T-DXd in a future line?",
      keywords: ["her2", "low", "tdxd", "t-dxd", "future", "biomarker", "brca"],
      answer: "Yes — her pathology confirms HER2 IHC 1+ (HER2-low), making her eligible for future T-DXd [1]; germline BRCA1/2 is negative.",
      citations: [{ docId: "eb-doc-path", quote: "HER2: IHC 1+ (HER2-low; eligible for future T-DXd).", label: "Pathology 03/2024" }],
      highlightedEventIds: ["eb-bm-her2", "eb-bm-brca"],
    },
    {
      id: "eb-qa-tox",
      promptLabel: "Sacituzumab toxicities?",
      question: "What toxicities led to Sacituzumab dose reduction?",
      keywords: ["sacituzumab", "trodelvy", "neutropenia", "diarrhea", "toxicity", "dose", "reduced"],
      answer: "In April 2026 she had Grade 3 neutropenia (ANC 0.7) and Grade 2 diarrhea; pegfilgrastim support was started and Sacituzumab govitecan was reduced by 25% [1].",
      citations: [{ docId: "eb-doc-sg-mod", quote: "Grade 3 neutropenia (ANC: 0.7 K/uL (CRITICAL)) and Grade 2 diarrhea; initiated pegfilgrastim support and reduced Sacituzumab govitecan by 25%.", label: "Onc Note 04/2026" }],
      highlightedEventIds: ["eb-flag-neut", "eb-clin-neut", "eb-tx-2l"],
    },
    {
      id: "eb-qa-cc",
      promptLabel: "Outside radiation summary",
      question: "What outside Community Care radiation did she receive?",
      keywords: ["community", "care", "outside", "radiation", "chest", "wall", "rt"],
      answer: "She completed palliative left chest wall radiation (30 Gy in 10 fractions, 10/14–10/25/2024) at New England Radiation Oncology with strong pain relief [1].",
      citations: [{ docId: "eb-doc-cc-rt", quote: "Completed palliative left chest wall radiation therapy: 30 Gy in 10 fractions (10/14/2024 to 10/25/2024).", label: "CommCare RT 10/2024" }],
      highlightedEventIds: ["eb-tx-rt", "eb-flag-rt"],
    },
  ],
};

export const marcusBellChart: PatientChart = {
  snapshot: {
    id: "marcus-bell",
    name: "Marcus Bell",
    age: 63,
    sex: "M",
    mrnLast4: "V-1197",
    vaSite: "VA San Diego HCS (Synthetic)",
    cancerType: "Recurrent HPV+ Oropharyngeal SCC",
    shortCancerLabel: "HPV+ H&N SCC",
    histology: "Base of Tongue SCC (p16+)",
    dxDate: "2024-02-05",
    stage: "Recurrent / Metastatic (Bilateral Lung)",
    metastaticSites: ["Bilateral Pulmonary Nodules (06/2025)"],
    currentLine: "1L R/M: Pembrolizumab (C12 — PR)",
    ecog: 0,
    treatmentIntent: "Palliative",
    biomarkers: [
      {
        id: "mb-bm-hpv",
        name: "p16 / HPV",
        result: "Positive",
        status: "positive",
        date: "2024-02-05",
        assay: "IHC p16",
        evidence: { docId: "mb-doc-cc-imrt", quote: "Base of tongue squamous cell carcinoma: p16 / HPV Positive." },
      },
      {
        id: "mb-bm-pdl1",
        name: "PD-L1 (CPS)",
        result: "25 (High)",
        status: "actionable",
        date: "2025-07-02",
        assay: "IHC 22C3",
        evidence: { docId: "mb-doc-rec", quote: "PD-L1 Combined Positive Score (CPS): 25 (eligible for single-agent pembrolizumab)." },
      },
    ],
    safetyFlags: [
      {
        id: "mb-flag-thyroid",
        label: "IO Hypothyroidism (TSH 28)",
        detail: "Grade 2 Pembro-induced; on levothyroxine 75 mcg daily.",
        severity: "warning",
        date: "2026-01-14",
        evidence: { docId: "mb-doc-io-fu", quote: "Grade 2 immune-mediated hypothyroidism (TSH: 28.4 uIU/mL (H)); started levothyroxine 75 mcg daily and continued pembrolizumab." },
      },
      {
        id: "mb-flag-peg",
        label: "Prior Gr3 Mucositis / PEG",
        detail: "Temporary PEG during 2024 cisplatin/IMRT; removed post-treatment.",
        severity: "info",
        date: "2024-04-12",
        evidence: { docId: "mb-doc-cc-imrt", quote: "Complicated by Grade 3 mucositis requiring temporary PEG tube placement (subsequently removed 07/2024 after swallowing recovery)." },
      },
      {
        id: "mb-flag-imrt",
        label: "Outside IMRT (70 Gy / 35 fx)",
        detail: "Definitive base of tongue IMRT (Coastal Radiation, 02–04/2024).",
        severity: "info",
        date: "2024-04-12",
        evidence: { docId: "mb-doc-cc-imrt", quote: "Completed definitive IMRT (70 Gy in 35 fractions, 02/19/2024 to 04/09/2024) concurrent with VA weekly cisplatin." },
      },
    ],
  },
  timelineRange: { start: "2024-01-15", end: "2026-12-15" },
  documents: [
    {
      id: "mb-doc-cc-imrt",
      docType: "radiation_summary",
      origin: "COMMUNITY_CARE",
      date: "2024-04-12",
      title: "OUTSIDE RECORD: DEFINITIVE H&N IMRT SUMMARY",
      author: "Dr. T. Baker, MD (Radiation Oncology)",
      facility: "Coastal Radiation Oncology (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL RADIATION SUMMARY ***
FACILITY: Coastal Radiation Oncology, La Jolla, CA
DATE: 04/12/2024
PATIENT: BELL, MARCUS (63M) | SYNTHETIC | LAST4: V-1197

DIAGNOSIS:
Base of tongue squamous cell carcinoma: p16 / HPV Positive.

TREATMENT:
Completed definitive IMRT (70 Gy in 35 fractions, 02/19/2024 to 04/09/2024) concurrent with VA weekly cisplatin.
Complicated by Grade 3 mucositis requiring temporary PEG tube placement (subsequently removed 07/2024 after swallowing recovery).

LABS (04/12/2024):
- TSH: 1.9 uIU/mL
- Creatinine: 1.1 mg/dL
- Hemoglobin: 12.4 g/dL (L)
/es/ T. Baker, MD`,
    },
    {
      id: "mb-doc-rec",
      docType: "pathology",
      origin: "VA_CPRS",
      date: "2025-07-02",
      title: "VA ONCOLOGY — LUNG RECURRENCE & PD-L1",
      author: "Dr. S. Mehta, MD (Medical Oncology)",
      facility: "VA San Diego HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY PROGRESS NOTE
DATE: 07/02/2025
IMAGING & BIOPSY:
CT Chest (06/24/2025) showed 4 new bilateral pulmonary nodules (largest 2.2 cm). Core biopsy confirmed recurrent HPV+ SCC.
- PD-L1 Combined Positive Score (CPS): 25 (eligible for single-agent pembrolizumab).

PLAN: Start 1L R/M Pembrolizumab 200 mg IV q21 days.

LABS (07/02/2025):
- TSH: 2.3 uIU/mL
- Creatinine: 1.0 mg/dL
- Hemoglobin: 13.6 g/dL
/es/ S. Mehta, MD`,
    },
    {
      id: "mb-doc-io-fu",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-01-14",
      title: "VA ONCOLOGY — IO HYPOTHYROIDISM & CT PR",
      author: "Dr. S. Mehta, MD (Medical Oncology)",
      facility: "VA San Diego HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 01/14/2026
INTERVAL HISTORY: Mild fatigue and cold intolerance; no dysphagia.

TOXICITY:
Grade 2 immune-mediated hypothyroidism (TSH: 28.4 uIU/mL (H)); started levothyroxine 75 mcg daily and continued pembrolizumab.

IMAGING (01/10/2026):
Index pulmonary nodule shrunk from 2.2 cm to 0.9 cm (strong Partial Response).

LABS (01/14/2026):
- Creatinine: 1.05 mg/dL
- Hemoglobin: 13.2 g/dL
/es/ S. Mehta, MD`,
    },
    {
      id: "mb-doc-recent",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-09-09",
      title: "VA ONCOLOGY — DEEPENING RESPONSE, EUTHYROID",
      author: "Dr. S. Mehta, MD (Medical Oncology)",
      facility: "VA San Diego HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 09/09/2026
INTERVAL HISTORY: Feeling great on levothyroxine 75 mcg daily; ECOG 0.

IMAGING (09/05/2026): All pulmonary nodules continue to shrink (largest 0.6 cm); sustained Partial Response on Pembrolizumab.

LABS (09/09/2026):
- TSH: 3.1 uIU/mL
- Creatinine: 1.02 mg/dL
- Hemoglobin: 13.8 g/dL
/es/ S. Mehta, MD`,
    },
  ],
  treatments: [
    {
      id: "mb-tx-imrt",
      category: "radiation",
      regimenName: "Definitive IMRT (70 Gy / 35 fx) + Cisplatin",
      shortLabel: "IMRT + Cisplatin",
      origin: "COMMUNITY_CARE",
      startDate: "2024-02-19",
      endDate: "2024-04-09",
      status: "completed",
      cyclesOrFractions: "70 Gy / 35 fx",
      doseModifications: [],
      evidence: { docId: "mb-doc-cc-imrt", quote: "Completed definitive IMRT (70 Gy in 35 fractions, 02/19/2024 to 04/09/2024) concurrent with VA weekly cisplatin." },
    },
    {
      id: "mb-tx-pembro",
      category: "systemic",
      regimenName: "1L R/M: Pembrolizumab Monotherapy",
      shortLabel: "1L Pembrolizumab",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2025-07-02",
      endDate: null,
      status: "active",
      cyclesOrFractions: "C12 ongoing",
      doseModifications: [],
      evidence: { docId: "mb-doc-rec", quote: "Start 1L R/M Pembrolizumab 200 mg IV q21 days." },
    },
  ],
  labSeries: [
    {
      id: "mb-lab-tsh",
      metric: "TSH",
      unit: "uIU/mL",
      referenceHigh: 4.5,
      isPrimaryMarker: true,
      points: [
        { id: "mb-tsh-1", date: "2024-04-12", value: 1.9, flag: "NORMAL", evidence: { docId: "mb-doc-cc-imrt", quote: "TSH: 1.9 uIU/mL" } },
        { id: "mb-tsh-2", date: "2025-07-02", value: 2.3, flag: "NORMAL", evidence: { docId: "mb-doc-rec", quote: "TSH: 2.3 uIU/mL" } },
        { id: "mb-tsh-3", date: "2026-01-14", value: 28.4, flag: "H", note: "IO hypothyroidism", evidence: { docId: "mb-doc-io-fu", quote: "TSH: 28.4 uIU/mL (H)" } },
        { id: "mb-tsh-4", date: "2026-09-09", value: 3.1, flag: "NORMAL", note: "On levothyroxine", evidence: { docId: "mb-doc-recent", quote: "TSH: 3.1 uIU/mL" } },
      ],
    },
    {
      id: "mb-lab-cr",
      metric: "Creatinine",
      unit: "mg/dL",
      referenceHigh: 1.3,
      isPrimaryMarker: false,
      points: [
        { id: "mb-cr-1", date: "2024-04-12", value: 1.1, flag: "NORMAL", evidence: { docId: "mb-doc-cc-imrt", quote: "Creatinine: 1.1 mg/dL" } },
        { id: "mb-cr-2", date: "2025-07-02", value: 1.0, flag: "NORMAL", evidence: { docId: "mb-doc-rec", quote: "Creatinine: 1.0 mg/dL" } },
        { id: "mb-cr-3", date: "2026-01-14", value: 1.05, flag: "NORMAL", evidence: { docId: "mb-doc-io-fu", quote: "Creatinine: 1.05 mg/dL" } },
        { id: "mb-cr-4", date: "2026-09-09", value: 1.02, flag: "NORMAL", evidence: { docId: "mb-doc-recent", quote: "Creatinine: 1.02 mg/dL" } },
      ],
    },
    {
      id: "mb-lab-hgb",
      metric: "Hemoglobin",
      unit: "g/dL",
      referenceLow: 13.0,
      isPrimaryMarker: false,
      points: [
        { id: "mb-hgb-1", date: "2024-04-12", value: 12.4, flag: "L", evidence: { docId: "mb-doc-cc-imrt", quote: "Hemoglobin: 12.4 g/dL (L)" } },
        { id: "mb-hgb-2", date: "2025-07-02", value: 13.6, flag: "NORMAL", evidence: { docId: "mb-doc-rec", quote: "Hemoglobin: 13.6 g/dL" } },
        { id: "mb-hgb-3", date: "2026-01-14", value: 13.2, flag: "NORMAL", evidence: { docId: "mb-doc-io-fu", quote: "Hemoglobin: 13.2 g/dL" } },
        { id: "mb-hgb-4", date: "2026-09-09", value: 13.8, flag: "NORMAL", evidence: { docId: "mb-doc-recent", quote: "Hemoglobin: 13.8 g/dL" } },
      ],
    },
  ],
  diseaseEvents: [
    {
      id: "mb-dis-rec",
      type: "pathology",
      modality: "Lung Biopsy",
      date: "2025-07-02",
      origin: "VA_CPRS",
      response: "progression",
      oneLineImpression: "Recurrent HPV+ SCC in 4 lung nodules; PD-L1 CPS 25",
      evidence: { docId: "mb-doc-rec", quote: "CT Chest (06/24/2025) showed 4 new bilateral pulmonary nodules (largest 2.2 cm). Core biopsy confirmed recurrent HPV+ SCC." },
    },
    {
      id: "mb-dis-ct1",
      type: "imaging",
      modality: "CT Chest",
      date: "2026-01-10",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Index lung nodule 2.2 → 0.9 cm (PR on Pembro)",
      evidence: { docId: "mb-doc-io-fu", quote: "Index pulmonary nodule shrunk from 2.2 cm to 0.9 cm (strong Partial Response)." },
    },
    {
      id: "mb-dis-ct2",
      type: "imaging",
      modality: "CT Chest",
      date: "2026-09-05",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Sustained PR (largest nodule 0.6 cm)",
      evidence: { docId: "mb-doc-recent", quote: "All pulmonary nodules continue to shrink (largest 0.6 cm); sustained Partial Response on Pembrolizumab." },
    },
  ],
  clinicalEvents: [
    {
      id: "mb-clin-muc",
      type: "toxicity",
      date: "2024-04-12",
      origin: "COMMUNITY_CARE",
      label: "Gr3 Mucositis / PEG",
      ctcaeGrade: 3,
      intervention: "Temporary PEG tube (removed 07/2024)",
      evidence: { docId: "mb-doc-cc-imrt", quote: "Complicated by Grade 3 mucositis requiring temporary PEG tube placement (subsequently removed 07/2024 after swallowing recovery)." },
    },
    {
      id: "mb-clin-tsh",
      type: "toxicity",
      date: "2026-01-14",
      origin: "VA_CPRS",
      label: "Gr2 Hypothyroidism",
      ctcaeGrade: 2,
      intervention: "Started levothyroxine 75 mcg; continued Pembro",
      evidence: { docId: "mb-doc-io-fu", quote: "Grade 2 immune-mediated hypothyroidism (TSH: 28.4 uIU/mL (H)); started levothyroxine 75 mcg daily and continued pembrolizumab." },
    },
  ],
  quickPrompts: [
    {
      id: "mb-qa-thyroid",
      promptLabel: "IO side effects / TSH?",
      question: "Did he develop immune-mediated side effects on Pembrolizumab?",
      keywords: ["thyroid", "hypothyroidism", "tsh", "pembro", "pembrolizumab", "toxicity", "side"],
      answer: "Yes — Grade 2 immune-mediated hypothyroidism in January 2026 (TSH 28.4 uIU/mL). He started levothyroxine 75 mcg daily and continued Pembrolizumab; TSH normalized to 3.1 [1].",
      citations: [{ docId: "mb-doc-io-fu", quote: "Grade 2 immune-mediated hypothyroidism (TSH: 28.4 uIU/mL (H)); started levothyroxine 75 mcg daily and continued pembrolizumab.", label: "Onc Note 01/2026" }],
      highlightedEventIds: ["mb-flag-thyroid", "mb-clin-tsh", "mb-tx-pembro"],
    },
    {
      id: "mb-qa-cc",
      promptLabel: "Outside IMRT & PEG?",
      question: "Summarize his prior outside radiation and mucositis.",
      keywords: ["community", "care", "outside", "imrt", "radiation", "mucositis", "peg"],
      answer: "He completed definitive IMRT (70 Gy / 35 fx, 02/19–04/09/2024) at Coastal Radiation Oncology with concurrent VA cisplatin, complicated by Grade 3 mucositis requiring a temporary PEG tube (removed 07/2024) [1].",
      citations: [{ docId: "mb-doc-cc-imrt", quote: "Completed definitive IMRT (70 Gy in 35 fractions, 02/19/2024 to 04/09/2024) concurrent with VA weekly cisplatin.", label: "CommCare IMRT 04/2024" }],
      highlightedEventIds: ["mb-tx-imrt", "mb-flag-imrt", "mb-clin-muc"],
    },
    {
      id: "mb-qa-pdl1",
      promptLabel: "HPV & PD-L1 status?",
      question: "What are his HPV and PD-L1 results?",
      keywords: ["hpv", "p16", "pdl1", "pd-l1", "cps", "biomarker"],
      answer: "Base of tongue SCC is p16/HPV positive [1], and his recurrent lung biopsy showed PD-L1 CPS 25 — supporting single-agent Pembrolizumab [2].",
      citations: [
        { docId: "mb-doc-cc-imrt", quote: "Base of tongue squamous cell carcinoma: p16 / HPV Positive.", label: "IMRT 04/2024" },
        { docId: "mb-doc-rec", quote: "PD-L1 Combined Positive Score (CPS): 25 (eligible for single-agent pembrolizumab).", label: "Biopsy 07/2025" },
      ],
      highlightedEventIds: ["mb-bm-hpv", "mb-bm-pdl1"],
    },
  ],
};
