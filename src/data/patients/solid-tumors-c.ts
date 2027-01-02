import type { PatientChart } from "@/types/oncology";

export const gregoryAlvarezChart: PatientChart = {
  snapshot: {
    id: "gregory-alvarez",
    name: "Gregory Alvarez",
    age: 67,
    sex: "M",
    mrnLast4: "V-6471",
    vaSite: "VA Phoenix HCS (Synthetic)",
    cancerType: "Metastatic Urothelial Carcinoma",
    shortCancerLabel: "mUC · FGFR3+",
    histology: "High-Grade Urothelial Carcinoma",
    dxDate: "2024-03-18",
    stage: "IV (Retroperitoneal Nodes, Lung)",
    metastaticSites: ["Retroperitoneal Nodes", "Bilateral Lung Nodules"],
    currentLine: "1L: EV + Pembro (EV 1.0 mg/kg)",
    ecog: 1,
    treatmentIntent: "Palliative",
    biomarkers: [
      {
        id: "ga-bm-fgfr3",
        name: "FGFR3",
        result: "p.S249C+",
        status: "actionable",
        date: "2025-02-11",
        assay: "VA NPOP Targeted NGS",
        evidence: { docId: "ga-doc-relapse", quote: "FGFR3 c.746C>G (p.S249C) — DETECTED (actionable; erdafitinib reserved for 2L)." },
      },
      {
        id: "ga-bm-pdl1",
        name: "PD-L1 (CPS)",
        result: "20 (Positive)",
        status: "positive",
        date: "2025-02-11",
        assay: "IHC 22C3",
        evidence: { docId: "ga-doc-relapse", quote: "PD-L1 Combined Positive Score (CPS): 20." },
      },
      {
        id: "ga-bm-her2",
        name: "HER2",
        result: "IHC 1+",
        status: "info",
        date: "2025-02-11",
        assay: "IHC",
        evidence: { docId: "ga-doc-relapse", quote: "HER2: IHC 1+." },
      },
    ],
    safetyFlags: [
      {
        id: "ga-flag-neuro",
        label: "Gr2 EV Neuropathy",
        detail: "EV reduced from 1.25 to 1.0 mg/kg starting Cycle 6.",
        severity: "warning",
        date: "2025-09-24",
        evidence: { docId: "ga-doc-ev-fu", quote: "Grade 2 peripheral sensory neuropathy; Enfortumab vedotin reduced from 1.25 mg/kg to 1.0 mg/kg starting Cycle 6." },
      },
      {
        id: "ga-flag-rash",
        label: "Gr2 EV Skin Rash",
        detail: "Maculopapular rash on trunk/thighs; improved with topical steroids.",
        severity: "warning",
        date: "2025-06-11",
        evidence: { docId: "ga-doc-rash", quote: "Grade 2 enfortumab-related maculopapular rash on trunk and thighs; controlled with triamcinolone 0.1% cream." },
      },
      {
        id: "ga-flag-conduit",
        label: "Ileal Conduit (Baseline Cr 1.4)",
        detail: "Prior outside radical cystectomy + ileal conduit diversion (03/2024).",
        severity: "info",
        date: "2024-03-29",
        evidence: { docId: "ga-doc-cc-cyst", quote: "Completed radical cystoprostatectomy with ileal conduit urinary diversion on 03/22/2024." },
      },
    ],
  },
  timelineRange: { start: "2024-02-15", end: "2026-12-15" },
  documents: [
    {
      id: "ga-doc-cc-cyst",
      docType: "outside_pdf",
      origin: "COMMUNITY_CARE",
      date: "2024-03-29",
      title: "OUTSIDE RECORD: RADICAL CYSTECTOMY SUMMARY",
      author: "Dr. R. Hoffman, MD (Urologic Oncology)",
      facility: "Desert Valley Urology (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL SURGICAL SUMMARY ***
FACILITY: Desert Valley Urology, Scottsdale, AZ
DATE: 03/29/2024
PATIENT: ALVAREZ, GREGORY (67M) | SYNTHETIC | LAST4: V-6471

PROCEDURE:
Completed radical cystoprostatectomy with ileal conduit urinary diversion on 03/22/2024.
Pathology: pT3bN1 high-grade urothelial carcinoma; margins negative.

LABS (03/29/2024):
- Creatinine: 1.42 mg/dL (H)
- Hemoglobin: 11.4 g/dL (L)
- ANC: 5.1 K/uL
/es/ R. Hoffman, MD`,
    },
    {
      id: "ga-doc-relapse",
      docType: "pathology",
      origin: "VA_CPRS",
      date: "2025-02-11",
      title: "VA ONCOLOGY — NODAL RELAPSE, NGS & EV+P START",
      author: "Dr. L. Patel, MD (Medical Oncology)",
      facility: "VA Phoenix HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY PROGRESS NOTE
DATE: 02/11/2025
IMAGING (02/04/2025): New enlarged retroperitoneal nodes (2.4 cm) and 3 small lung nodules (largest 1.3 cm). Biopsy confirmed metastatic urothelial carcinoma.

VA NPOP NGS:
- FGFR3 c.746C>G (p.S249C) — DETECTED (actionable; erdafitinib reserved for 2L).
- PD-L1 Combined Positive Score (CPS): 20.
- HER2: IHC 1+.

PLAN: Start 1L Enfortumab vedotin (1.25 mg/kg D1, D8) + Pembrolizumab (200 mg D1) q21 days.

LABS (02/11/2025):
- Creatinine: 1.48 mg/dL (H)
- Hemoglobin: 12.1 g/dL (L)
- ANC: 4.3 K/uL
/es/ L. Patel, MD`,
    },
    {
      id: "ga-doc-rash",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2025-06-11",
      title: "VA ONCOLOGY — EV RASH & FIRST CT RESPONSE",
      author: "Dr. L. Patel, MD (Medical Oncology)",
      facility: "VA Phoenix HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 06/11/2025
TOXICITY:
Grade 2 enfortumab-related maculopapular rash on trunk and thighs; controlled with triamcinolone 0.1% cream.
Glucose normal (118 mg/dL).

IMAGING (06/08/2025): Retroperitoneal node shrunk 2.4 -> 1.1 cm; lung nodules reduced (Partial Response).

LABS (06/11/2025):
- Creatinine: 1.39 mg/dL (H)
- Hemoglobin: 11.7 g/dL (L)
- ANC: 2.8 K/uL
/es/ L. Patel, MD`,
    },
    {
      id: "ga-doc-ev-fu",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2025-09-24",
      title: "VA ONCOLOGY — GR2 NEUROPATHY & EV DOSE MOD",
      author: "Dr. L. Patel, MD (Medical Oncology)",
      facility: "VA Phoenix HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 09/24/2025
TOXICITY:
Grade 2 peripheral sensory neuropathy; Enfortumab vedotin reduced from 1.25 mg/kg to 1.0 mg/kg starting Cycle 6.

IMAGING (09/20/2025): Continued near-complete response (RP node 0.8 cm, lung nodules <0.5 cm).

LABS (09/24/2025):
- Creatinine: 1.36 mg/dL (H)
- Hemoglobin: 11.9 g/dL (L)
- ANC: 3.1 K/uL
/es/ L. Patel, MD`,
    },
  ],
  treatments: [
    {
      id: "ga-tx-cyst",
      category: "surgery",
      regimenName: "Radical Cystectomy + Ileal Conduit",
      shortLabel: "Cystectomy/Conduit",
      origin: "COMMUNITY_CARE",
      startDate: "2024-03-22",
      endDate: "2024-03-22",
      status: "completed",
      doseModifications: [],
      evidence: { docId: "ga-doc-cc-cyst", quote: "Completed radical cystoprostatectomy with ileal conduit urinary diversion on 03/22/2024." },
    },
    {
      id: "ga-tx-evp",
      category: "systemic",
      regimenName: "1L: Enfortumab vedotin + Pembrolizumab",
      shortLabel: "1L EV + Pembro",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2025-02-11",
      endDate: null,
      status: "active",
      cyclesOrFractions: "EV 1.0 mg/kg",
      doseModifications: [
        {
          id: "ga-mod-ev",
          date: "2025-09-24",
          change: "EV 1.25 → 1.0 mg/kg",
          reason: "Gr2 peripheral sensory neuropathy",
          evidence: { docId: "ga-doc-ev-fu", quote: "Enfortumab vedotin reduced from 1.25 mg/kg to 1.0 mg/kg starting Cycle 6." },
        },
      ],
      evidence: { docId: "ga-doc-relapse", quote: "Start 1L Enfortumab vedotin (1.25 mg/kg D1, D8) + Pembrolizumab (200 mg D1) q21 days." },
    },
  ],
  labSeries: [
    {
      id: "ga-lab-cr",
      metric: "Creatinine",
      unit: "mg/dL",
      referenceHigh: 1.3,
      isPrimaryMarker: true,
      points: [
        { id: "ga-cr-1", date: "2024-03-29", value: 1.42, flag: "H", evidence: { docId: "ga-doc-cc-cyst", quote: "Creatinine: 1.42 mg/dL (H)" } },
        { id: "ga-cr-2", date: "2025-02-11", value: 1.48, flag: "H", evidence: { docId: "ga-doc-relapse", quote: "Creatinine: 1.48 mg/dL (H)" } },
        { id: "ga-cr-3", date: "2025-06-11", value: 1.39, flag: "H", evidence: { docId: "ga-doc-rash", quote: "Creatinine: 1.39 mg/dL (H)" } },
        { id: "ga-cr-4", date: "2025-09-24", value: 1.36, flag: "H", evidence: { docId: "ga-doc-ev-fu", quote: "Creatinine: 1.36 mg/dL (H)" } },
      ],
    },
    {
      id: "ga-lab-hgb",
      metric: "Hemoglobin",
      unit: "g/dL",
      referenceLow: 13.0,
      isPrimaryMarker: false,
      points: [
        { id: "ga-hgb-1", date: "2024-03-29", value: 11.4, flag: "L", evidence: { docId: "ga-doc-cc-cyst", quote: "Hemoglobin: 11.4 g/dL (L)" } },
        { id: "ga-hgb-2", date: "2025-02-11", value: 12.1, flag: "L", evidence: { docId: "ga-doc-relapse", quote: "Hemoglobin: 12.1 g/dL (L)" } },
        { id: "ga-hgb-3", date: "2025-06-11", value: 11.7, flag: "L", evidence: { docId: "ga-doc-rash", quote: "Hemoglobin: 11.7 g/dL (L)" } },
        { id: "ga-hgb-4", date: "2025-09-24", value: 11.9, flag: "L", evidence: { docId: "ga-doc-ev-fu", quote: "Hemoglobin: 11.9 g/dL (L)" } },
      ],
    },
    {
      id: "ga-lab-anc",
      metric: "ANC",
      unit: "K/uL",
      referenceLow: 1.5,
      isPrimaryMarker: false,
      points: [
        { id: "ga-anc-1", date: "2024-03-29", value: 5.1, flag: "NORMAL", evidence: { docId: "ga-doc-cc-cyst", quote: "ANC: 5.1 K/uL" } },
        { id: "ga-anc-2", date: "2025-02-11", value: 4.3, flag: "NORMAL", evidence: { docId: "ga-doc-relapse", quote: "ANC: 4.3 K/uL" } },
        { id: "ga-anc-3", date: "2025-06-11", value: 2.8, flag: "NORMAL", evidence: { docId: "ga-doc-rash", quote: "ANC: 2.8 K/uL" } },
        { id: "ga-anc-4", date: "2025-09-24", value: 3.1, flag: "NORMAL", evidence: { docId: "ga-doc-ev-fu", quote: "ANC: 3.1 K/uL" } },
      ],
    },
  ],
  diseaseEvents: [
    {
      id: "ga-dis-rel",
      type: "pathology",
      modality: "Biopsy/NGS",
      date: "2025-02-11",
      origin: "VA_CPRS",
      response: "progression",
      oneLineImpression: "Nodal/lung relapse; FGFR3 S249C+, PD-L1 CPS 20",
      evidence: { docId: "ga-doc-relapse", quote: "New enlarged retroperitoneal nodes (2.4 cm) and 3 small lung nodules (largest 1.3 cm). Biopsy confirmed metastatic urothelial carcinoma." },
    },
    {
      id: "ga-dis-ct1",
      type: "imaging",
      modality: "CT Chest/Abd",
      date: "2025-06-08",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "RP node 2.4 → 1.1 cm (PR on EV+P)",
      evidence: { docId: "ga-doc-rash", quote: "Retroperitoneal node shrunk 2.4 -> 1.1 cm; lung nodules reduced (Partial Response)." },
    },
    {
      id: "ga-dis-ct2",
      type: "imaging",
      modality: "CT Chest/Abd",
      date: "2025-09-20",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Near-complete response (RP node 0.8 cm)",
      evidence: { docId: "ga-doc-ev-fu", quote: "Continued near-complete response (RP node 0.8 cm, lung nodules <0.5 cm)." },
    },
  ],
  clinicalEvents: [
    {
      id: "ga-clin-rash",
      type: "toxicity",
      date: "2025-06-11",
      origin: "VA_CPRS",
      label: "Gr2 EV Skin Rash",
      ctcaeGrade: 2,
      intervention: "Topical triamcinolone 0.1% cream",
      evidence: { docId: "ga-doc-rash", quote: "Grade 2 enfortumab-related maculopapular rash on trunk and thighs; controlled with triamcinolone 0.1% cream." },
    },
    {
      id: "ga-clin-neuro",
      type: "toxicity",
      date: "2025-09-24",
      origin: "VA_CPRS",
      label: "Gr2 EV Neuropathy",
      ctcaeGrade: 2,
      intervention: "EV reduced 1.25 → 1.0 mg/kg starting C6",
      evidence: { docId: "ga-doc-ev-fu", quote: "Grade 2 peripheral sensory neuropathy; Enfortumab vedotin reduced from 1.25 mg/kg to 1.0 mg/kg starting Cycle 6." },
    },
  ],
  quickPrompts: [
    {
      id: "ga-qa-fgfr3",
      promptLabel: "FGFR3 / 2L backup plan?",
      question: "What actionable mutations does he have for 2L therapy?",
      keywords: ["fgfr3", "mutation", "erdafitinib", "2l", "biomarker", "ngs"],
      answer: "VA NPOP NGS detected FGFR3 p.S249C — making erdafitinib an FDA-approved 2L targeted backup if he progresses on EV + Pembrolizumab [1].",
      citations: [{ docId: "ga-doc-relapse", quote: "FGFR3 c.746C>G (p.S249C) — DETECTED (actionable; erdafitinib reserved for 2L).", label: "NGS 02/2025" }],
      highlightedEventIds: ["ga-bm-fgfr3"],
    },
    {
      id: "ga-qa-tox",
      promptLabel: "EV toxicities / dose mods?",
      question: "What toxicities occurred on EV + Pembro?",
      keywords: ["ev", "enfortumab", "rash", "neuropathy", "dose", "reduced", "toxicity"],
      answer: "He developed Grade 2 maculopapular rash (controlled with topical triamcinolone) [1] and Grade 2 peripheral sensory neuropathy requiring EV dose reduction from 1.25 to 1.0 mg/kg starting Cycle 6 [2].",
      citations: [
        { docId: "ga-doc-rash", quote: "Grade 2 enfortumab-related maculopapular rash on trunk and thighs; controlled with triamcinolone 0.1% cream.", label: "Rash 06/2025" },
        { docId: "ga-doc-ev-fu", quote: "Grade 2 peripheral sensory neuropathy; Enfortumab vedotin reduced from 1.25 mg/kg to 1.0 mg/kg starting Cycle 6.", label: "Neuro 09/2025" },
      ],
      highlightedEventIds: ["ga-flag-rash", "ga-flag-neuro", "ga-clin-rash", "ga-clin-neuro"],
    },
    {
      id: "ga-qa-cc",
      promptLabel: "Outside cystectomy record?",
      question: "Summarize his outside Community Care surgery.",
      keywords: ["community", "care", "outside", "cystectomy", "conduit", "surgery"],
      answer: "He underwent radical cystoprostatectomy with ileal conduit diversion on 03/22/2024 at Desert Valley Urology (pT3bN1, negative margins) [1].",
      citations: [{ docId: "ga-doc-cc-cyst", quote: "Completed radical cystoprostatectomy with ileal conduit urinary diversion on 03/22/2024.", label: "CommCare Surg 03/2024" }],
      highlightedEventIds: ["ga-tx-cyst", "ga-flag-conduit"],
    },
  ],
};

export const kennethOConnorChart: PatientChart = {
  snapshot: {
    id: "kenneth-oconnor",
    name: "Kenneth O'Connor",
    age: 65,
    sex: "M",
    mrnLast4: "V-9025",
    vaSite: "VA Minneapolis HCS (Synthetic)",
    cancerType: "Metastatic Pancreatic Adenocarcinoma",
    shortCancerLabel: "Stage IV PDAC",
    histology: "Pancreatic Ductal Adenocarcinoma",
    dxDate: "2024-06-14",
    stage: "IV (Bilobar Liver Mets)",
    metastaticSites: ["Liver (3 lesions)"],
    currentLine: "2L: Gemcitabine + nab-Paclitaxel (C4)",
    ecog: 1,
    treatmentIntent: "Palliative",
    biomarkers: [
      {
        id: "ko-bm-kras",
        name: "KRAS",
        result: "p.G12D+",
        status: "positive",
        date: "2024-06-20",
        assay: "VA NPOP NGS",
        evidence: { docId: "ko-doc-1l-start", quote: "KRAS p.G12D mutation detected; germline BRCA1/2 negative; MSS." },
      },
      {
        id: "ko-bm-brca",
        name: "gBRCA1/2",
        result: "Negative",
        status: "negative",
        date: "2024-06-20",
        assay: "Germline Panel",
        evidence: { docId: "ko-doc-1l-start", quote: "KRAS p.G12D mutation detected; germline BRCA1/2 negative; MSS." },
      },
      {
        id: "ko-bm-msi",
        name: "MSI",
        result: "Stable (MSS)",
        status: "negative",
        date: "2024-06-20",
        assay: "IHC / NGS",
        evidence: { docId: "ko-doc-1l-start", quote: "KRAS p.G12D mutation detected; germline BRCA1/2 negative; MSS." },
      },
    ],
    safetyFlags: [
      {
        id: "ko-flag-stent",
        label: "Metal Biliary Stent",
        detail: "Outside ERCP stent placed 06/2024 for jaundice (Tbili 9.4 → 1.0).",
        severity: "info",
        date: "2024-06-14",
        evidence: { docId: "ko-doc-cc-ercp", quote: "ERCP placed uncovered metallic biliary stent for malignant CBD stricture; Total Bilirubin fell from 9.4 mg/dL to 1.8 mg/dL prior to discharge." },
      },
      {
        id: "ko-flag-tox",
        label: "Prior Gr3 Diarrhea & Neut",
        detail: "On mFOLFIRINOX (10/2024); Irinotecan/Oxaliplatin reduced 20%.",
        severity: "critical",
        date: "2024-10-09",
        evidence: { docId: "ko-doc-ffx-mod", quote: "Grade 3 diarrhea and Grade 3 neutropenia (ANC: 0.9 K/uL (CRITICAL)); irinotecan and oxaliplatin dose reduced 20% with pegfilgrastim." },
      },
    ],
  },
  timelineRange: { start: "2024-05-15", end: "2026-12-15" },
  documents: [
    {
      id: "ko-doc-cc-ercp",
      docType: "outside_pdf",
      origin: "COMMUNITY_CARE",
      date: "2024-06-14",
      title: "OUTSIDE RECORD: ERCP & BILIARY STENT",
      author: "Dr. M. Schultz, MD (Gastroenterology)",
      facility: "Northstar GI Center (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL PROCEDURE PDF ***
FACILITY: Northstar GI Center, Bloomington, MN
DATE: 06/14/2024
PATIENT: O'CONNOR, KENNETH (65M) | SYNTHETIC | LAST4: V-9025

PRESENTATION: Painless obstructive jaundice; pancreatic head mass (3.6 cm) with 3 hepatic metastases on CT.
PROCEDURE:
ERCP placed uncovered metallic biliary stent for malignant CBD stricture; Total Bilirubin fell from 9.4 mg/dL to 1.8 mg/dL prior to discharge.

LABS (06/14/2024):
- CA 19-9: 1420 U/mL (H)
- Total Bilirubin: 1.8 mg/dL (H)
- ANC: 5.2 K/uL
/es/ M. Schultz, MD`,
    },
    {
      id: "ko-doc-1l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2024-07-02",
      title: "VA ONCOLOGY — 1L mFOLFIRINOX START",
      author: "Dr. K. Lindholm, MD (Medical Oncology)",
      facility: "VA Minneapolis HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY CONSULT
DATE: 07/02/2024
BIOMARKERS:
- KRAS p.G12D mutation detected; germline BRCA1/2 negative; MSS.

PLAN: Initiate 1L modified FOLFIRINOX q14 days (biliary stent patent, Tbili normalized).

LABS (07/02/2024):
- CA 19-9: 1280 U/mL (H)
- Total Bilirubin: 1.0 mg/dL
- ANC: 4.5 K/uL
/es/ K. Lindholm, MD`,
    },
    {
      id: "ko-doc-ffx-mod",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2024-10-09",
      title: "VA ONCOLOGY — GR3 DIARRHEA/NEUT & DOSE MOD",
      author: "Dr. K. Lindholm, MD (Medical Oncology)",
      facility: "VA Minneapolis HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 10/09/2024
TOXICITY:
Grade 3 diarrhea and Grade 3 neutropenia (ANC: 0.9 K/uL (CRITICAL)); irinotecan and oxaliplatin dose reduced 20% with pegfilgrastim.

IMAGING (10/05/2024): Liver mets decreased 31% (Partial Response).

LABS (10/09/2024):
- CA 19-9: 390 U/mL (H)
- Total Bilirubin: 0.9 mg/dL
/es/ K. Lindholm, MD`,
    },
    {
      id: "ko-doc-prog",
      docType: "radiology",
      origin: "VA_CPRS",
      date: "2025-07-16",
      title: "CT ABD/PELVIS — HEPATIC PROGRESSION",
      author: "Dr. A. Berg, MD (Radiology)",
      facility: "VA Minneapolis HCS",
      rawText: `TITLE: CT CHEST/ABDOMEN/PELVIS WITH CONTRAST
DATE: 07/16/2025
IMPRESSION: Hepatic progression with 2 new liver metastases; pancreatic head mass stable. Biliary stent patent.

LABS (07/16/2025):
- CA 19-9: 980 U/mL (H)
- Total Bilirubin: 1.1 mg/dL
- ANC: 3.4 K/uL
/es/ A. Berg, MD`,
    },
    {
      id: "ko-doc-2l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2025-07-30",
      title: "VA ONCOLOGY — START 2L GEM + NAB-PACLITAXEL",
      author: "Dr. K. Lindholm, MD (Medical Oncology)",
      facility: "VA Minneapolis HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY PROGRESS NOTE
DATE: 07/30/2025
PLAN:
1. 1L mFOLFIRINOX discontinued 07/18/2025 due to hepatic progression.
2. Start 2L Gemcitabine + nab-Paclitaxel Days 1, 8, 15 q28 days.

LABS (07/30/2025):
- CA 19-9: 1015 U/mL (H)
- Total Bilirubin: 1.0 mg/dL
- ANC: 3.2 K/uL
/es/ K. Lindholm, MD`,
    },
    {
      id: "ko-doc-2l-fu",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2025-11-19",
      title: "VA ONCOLOGY — 2L BIOCHEMICAL RESPONSE",
      author: "Dr. K. Lindholm, MD (Medical Oncology)",
      facility: "VA Minneapolis HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 11/19/2025
IMAGING (11/14/2025): Stable to shrinking liver metastases; no biliary obstruction. Good tolerance on 2L Gem/nab-Pac.

LABS (11/19/2025):
- CA 19-9: 460 U/mL (H)
- Total Bilirubin: 0.9 mg/dL
- ANC: 2.0 K/uL
/es/ K. Lindholm, MD`,
    },
  ],
  treatments: [
    {
      id: "ko-tx-stent",
      category: "surgery",
      regimenName: "ERCP + Metallic Biliary Stent",
      shortLabel: "Biliary Stent",
      origin: "COMMUNITY_CARE",
      startDate: "2024-06-14",
      endDate: "2024-06-14",
      status: "completed",
      doseModifications: [],
      evidence: { docId: "ko-doc-cc-ercp", quote: "ERCP placed uncovered metallic biliary stent for malignant CBD stricture; Total Bilirubin fell from 9.4 mg/dL to 1.8 mg/dL prior to discharge." },
    },
    {
      id: "ko-tx-1l",
      category: "systemic",
      regimenName: "1L: Modified FOLFIRINOX",
      shortLabel: "1L mFOLFIRINOX",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2024-07-02",
      endDate: "2025-07-18",
      status: "discontinued",
      stopReason: "Hepatic progression (2 new liver mets)",
      doseModifications: [
        {
          id: "ko-mod-ffx",
          date: "2024-10-09",
          change: "Irino/Oxali -20% + G-CSF",
          reason: "Gr3 diarrhea & Gr3 neutropenia (ANC 0.9)",
          evidence: { docId: "ko-doc-ffx-mod", quote: "irinotecan and oxaliplatin dose reduced 20% with pegfilgrastim." },
        },
      ],
      evidence: { docId: "ko-doc-1l-start", quote: "Initiate 1L modified FOLFIRINOX q14 days (biliary stent patent, Tbili normalized)." },
    },
    {
      id: "ko-tx-2l",
      category: "systemic",
      regimenName: "2L: Gemcitabine + nab-Paclitaxel",
      shortLabel: "2L Gem/nab-Pac",
      lineOfTherapy: "2L",
      origin: "VA_CPRS",
      startDate: "2025-07-30",
      endDate: null,
      status: "active",
      cyclesOrFractions: "C4 ongoing",
      doseModifications: [],
      evidence: { docId: "ko-doc-2l-start", quote: "Start 2L Gemcitabine + nab-Paclitaxel Days 1, 8, 15 q28 days." },
    },
  ],
  labSeries: [
    {
      id: "ko-lab-ca199",
      metric: "CA 19-9",
      unit: "U/mL",
      referenceHigh: 37,
      isPrimaryMarker: true,
      points: [
        { id: "ko-ca-1", date: "2024-06-14", value: 1420, flag: "H", evidence: { docId: "ko-doc-cc-ercp", quote: "CA 19-9: 1420 U/mL (H)" } },
        { id: "ko-ca-2", date: "2024-07-02", value: 1280, flag: "H", evidence: { docId: "ko-doc-1l-start", quote: "CA 19-9: 1280 U/mL (H)" } },
        { id: "ko-ca-3", date: "2024-10-09", value: 390, flag: "H", evidence: { docId: "ko-doc-ffx-mod", quote: "CA 19-9: 390 U/mL (H)" } },
        { id: "ko-ca-4", date: "2025-07-16", value: 980, flag: "H", evidence: { docId: "ko-doc-prog", quote: "CA 19-9: 980 U/mL (H)" } },
        { id: "ko-ca-5", date: "2025-07-30", value: 1015, flag: "H", evidence: { docId: "ko-doc-2l-start", quote: "CA 19-9: 1015 U/mL (H)" } },
        { id: "ko-ca-6", date: "2025-11-19", value: 460, flag: "H", evidence: { docId: "ko-doc-2l-fu", quote: "CA 19-9: 460 U/mL (H)" } },
      ],
    },
    {
      id: "ko-lab-bili",
      metric: "Total Bilirubin",
      unit: "mg/dL",
      referenceHigh: 1.2,
      isPrimaryMarker: false,
      points: [
        { id: "ko-bili-1", date: "2024-06-14", value: 1.8, flag: "H", evidence: { docId: "ko-doc-cc-ercp", quote: "Total Bilirubin: 1.8 mg/dL (H)" } },
        { id: "ko-bili-2", date: "2024-07-02", value: 1.0, flag: "NORMAL", evidence: { docId: "ko-doc-1l-start", quote: "Total Bilirubin: 1.0 mg/dL" } },
        { id: "ko-bili-3", date: "2024-10-09", value: 0.9, flag: "NORMAL", evidence: { docId: "ko-doc-ffx-mod", quote: "Total Bilirubin: 0.9 mg/dL" } },
        { id: "ko-bili-4", date: "2025-07-16", value: 1.1, flag: "NORMAL", evidence: { docId: "ko-doc-prog", quote: "Total Bilirubin: 1.1 mg/dL" } },
        { id: "ko-bili-5", date: "2025-11-19", value: 0.9, flag: "NORMAL", evidence: { docId: "ko-doc-2l-fu", quote: "Total Bilirubin: 0.9 mg/dL" } },
      ],
    },
    {
      id: "ko-lab-anc",
      metric: "ANC",
      unit: "K/uL",
      referenceLow: 1.5,
      isPrimaryMarker: false,
      points: [
        { id: "ko-anc-1", date: "2024-06-14", value: 5.2, flag: "NORMAL", evidence: { docId: "ko-doc-cc-ercp", quote: "ANC: 5.2 K/uL" } },
        { id: "ko-anc-2", date: "2024-07-02", value: 4.5, flag: "NORMAL", evidence: { docId: "ko-doc-1l-start", quote: "ANC: 4.5 K/uL" } },
        { id: "ko-anc-3", date: "2024-10-09", value: 0.9, flag: "CRITICAL", evidence: { docId: "ko-doc-ffx-mod", quote: "ANC: 0.9 K/uL (CRITICAL)" } },
        { id: "ko-anc-4", date: "2025-07-16", value: 3.4, flag: "NORMAL", evidence: { docId: "ko-doc-prog", quote: "ANC: 3.4 K/uL" } },
        { id: "ko-anc-5", date: "2025-11-19", value: 2.0, flag: "NORMAL", evidence: { docId: "ko-doc-2l-fu", quote: "ANC: 2.0 K/uL" } },
      ],
    },
  ],
  diseaseEvents: [
    {
      id: "ko-dis-ct0",
      type: "imaging",
      modality: "CT/ERCP",
      date: "2024-06-14",
      origin: "COMMUNITY_CARE",
      response: "baseline",
      oneLineImpression: "3.6 cm pancreatic head mass + 3 liver mets; stent placed",
      evidence: { docId: "ko-doc-cc-ercp", quote: "pancreatic head mass (3.6 cm) with 3 hepatic metastases on CT." },
    },
    {
      id: "ko-dis-ct1",
      type: "imaging",
      modality: "CT Abd/Pelvis",
      date: "2024-10-05",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Liver mets -31% (PR on mFOLFIRINOX)",
      evidence: { docId: "ko-doc-ffx-mod", quote: "Liver mets decreased 31% (Partial Response)." },
    },
    {
      id: "ko-dis-ct2",
      type: "imaging",
      modality: "CT Abd/Pelvis",
      date: "2025-07-16",
      origin: "VA_CPRS",
      response: "progression",
      oneLineImpression: "2 new liver mets; biliary stent patent",
      evidence: { docId: "ko-doc-prog", quote: "Hepatic progression with 2 new liver metastases; pancreatic head mass stable. Biliary stent patent." },
    },
    {
      id: "ko-dis-ct3",
      type: "imaging",
      modality: "CT Abd/Pelvis",
      date: "2025-11-14",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Shrinking liver mets on 2L Gem/nab-Pac (CA 19-9 → 460)",
      evidence: { docId: "ko-doc-2l-fu", quote: "Stable to shrinking liver metastases; no biliary obstruction. Good tolerance on 2L Gem/nab-Pac." },
    },
  ],
  clinicalEvents: [
    {
      id: "ko-clin-tox",
      type: "toxicity",
      date: "2024-10-09",
      origin: "VA_CPRS",
      label: "Gr3 Diarrhea / Neut",
      ctcaeGrade: 3,
      intervention: "Irino/Oxali -20% + pegfilgrastim",
      evidence: { docId: "ko-doc-ffx-mod", quote: "Grade 3 diarrhea and Grade 3 neutropenia (ANC: 0.9 K/uL (CRITICAL)); irinotecan and oxaliplatin dose reduced 20% with pegfilgrastim." },
    },
  ],
  quickPrompts: [
    {
      id: "ko-qa-stent",
      promptLabel: "Biliary stent / jaundice?",
      question: "Does he have a biliary stent and what happened to bilirubin?",
      keywords: ["stent", "ercp", "jaundice", "bilirubin", "outside", "community"],
      answer: "Yes — an uncovered metallic biliary stent was placed at Northstar GI Center (06/14/2024); Total Bilirubin fell from 9.4 to 1.8 mg/dL before normalizing around 0.9–1.1 mg/dL [1].",
      citations: [{ docId: "ko-doc-cc-ercp", quote: "ERCP placed uncovered metallic biliary stent for malignant CBD stricture; Total Bilirubin fell from 9.4 mg/dL to 1.8 mg/dL prior to discharge.", label: "CommCare ERCP 06/2024" }],
      highlightedEventIds: ["ko-tx-stent", "ko-flag-stent"],
    },
    {
      id: "ko-qa-tox",
      promptLabel: "Why was mFOLFIRINOX reduced?",
      question: "What toxicities occurred on mFOLFIRINOX and why was it stopped?",
      keywords: ["folfirinox", "mfolfirinox", "stop", "stopped", "diarrhea", "neutropenia", "reduced"],
      answer: "In October 2024, Grade 3 diarrhea and neutropenia (ANC 0.9) led to a 20% reduction in irinotecan and oxaliplatin with G-CSF [1]. It was later stopped in July 2025 for hepatic progression [2].",
      citations: [
        { docId: "ko-doc-ffx-mod", quote: "Grade 3 diarrhea and Grade 3 neutropenia (ANC: 0.9 K/uL (CRITICAL)); irinotecan and oxaliplatin dose reduced 20% with pegfilgrastim.", label: "Onc Note 10/2024" },
        { docId: "ko-doc-2l-start", quote: "1L mFOLFIRINOX discontinued 07/18/2025 due to hepatic progression.", label: "Onc Note 07/2025" },
      ],
      highlightedEventIds: ["ko-flag-tox", "ko-clin-tox", "ko-tx-1l"],
    },
    {
      id: "ko-qa-brca",
      promptLabel: "BRCA / KRAS status?",
      question: "What are his germline BRCA and KRAS results?",
      keywords: ["brca", "kras", "g12d", "msi", "biomarker", "parp"],
      answer: "Tumor NGS showed KRAS p.G12D+, MSS, and germline BRCA1/2 negative (so not eligible for olaparib maintenance) [1].",
      citations: [{ docId: "ko-doc-1l-start", quote: "KRAS p.G12D mutation detected; germline BRCA1/2 negative; MSS.", label: "Consult 07/2024" }],
      highlightedEventIds: ["ko-bm-kras", "ko-bm-brca", "ko-bm-msi"],
    },
  ],
};
