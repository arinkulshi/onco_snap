import type { PatientChart } from "@/types/oncology";

export const charlesBennettChart: PatientChart = {
  snapshot: {
    id: "charles-bennett",
    name: "Charles Bennett",
    age: 69,
    sex: "M",
    mrnLast4: "V-4012",
    vaSite: "VA Durham HCS (Synthetic)",
    cancerType: "Multiple Myeloma (IgG Kappa, R-ISS II)",
    shortCancerLabel: "Myeloma · IgG κ",
    histology: "Plasma Cell Myeloma (70% marrow)",
    dxDate: "2024-02-01",
    stage: "R-ISS Stage II (Relapsed)",
    metastaticSites: ["Diffuse Lytic Bone Lesions (T11, Pelvis)"],
    currentLine: "2L: Carfilzomib + Daratumumab + Dex",
    ecog: 1,
    treatmentIntent: "Palliative",
    biomarkers: [
      {
        id: "cb-bm-t1114",
        name: "t(11;14)",
        result: "Positive (Standard Risk)",
        status: "actionable",
        date: "2024-02-01",
        assay: "Marrow FISH",
        evidence: { docId: "cb-doc-dx", quote: "FISH Panel: t(11;14) POSITIVE (standard risk; venetoclax sensitivity noted)." },
      },
      {
        id: "cb-bm-del17",
        name: "del(17p)",
        result: "Negative",
        status: "negative",
        date: "2024-02-01",
        assay: "Marrow FISH",
        evidence: { docId: "cb-doc-dx", quote: "del(17p) / TP53: Negative. Gain(1q21): Absent." },
      },
      {
        id: "cb-bm-isotype",
        name: "Isotype",
        result: "IgG Kappa",
        status: "info",
        date: "2024-02-01",
        assay: "SPEP / IFE",
        evidence: { docId: "cb-doc-dx", quote: "SPEP/IFE: Monoclonal IgG Kappa (M-Spike: 3.4 g/dL (H))." },
      },
    ],
    safetyFlags: [
      {
        id: "cb-flag-echo",
        label: "Baseline LVEF 58% (Carfilz OK)",
        detail: "Echo cleared for carfilzomib; monitor BP & dyspnea.",
        severity: "info",
        date: "2026-04-06",
        evidence: { docId: "cb-doc-2l-start", quote: "Pre-carfilzomib echocardiogram (04/06/2026): LVEF 58%, normal diastolic function; cleared for K-Dd." },
      },
      {
        id: "cb-flag-neuro",
        label: "Gr2 Bortezomib Neuropathy",
        detail: "Switched to weekly subQ bortezomib during 1L induction.",
        severity: "warning",
        date: "2024-04-17",
        evidence: { docId: "cb-doc-dx", quote: "Note: Agent Orange exposure (Vietnam Army veteran) documented. Developed Grade 2 sensory neuropathy on Cycle 3 bortezomib; switched to weekly subQ dosing." },
      },
      {
        id: "cb-flag-asct",
        label: "Outside ASCT (08/2024)",
        detail: "Melphalan 200 mg/m2 autologous transplant (Community Care).",
        severity: "info",
        date: "2024-08-29",
        evidence: { docId: "cb-doc-cc-asct", quote: "Completed high-dose Melphalan (200 mg/m2) autologous stem cell transplant (ASCT) on 08/08/2024 with full neutrophil engraftment Day +12." },
      },
    ],
  },
  timelineRange: { start: "2024-01-15", end: "2026-12-15" },
  documents: [
    {
      id: "cb-doc-dx",
      docType: "pathology",
      origin: "VA_CPRS",
      date: "2024-04-17",
      title: "VA HEME/ONC — DARA-VRd INDUCTION & FISH",
      author: "Dr. M. Johnson, MD (Hematology)",
      facility: "VA Durham HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY SUMMARY
DATE: 04/17/2024
PATIENT: BENNETT, CHARLES (69M) | SYNTHETIC | LAST4: V-4012
DIAGNOSIS (02/01/2024): IgG Kappa Multiple Myeloma, R-ISS Stage II, 70% clonal marrow plasma cells.
- SPEP/IFE: Monoclonal IgG Kappa (M-Spike: 3.4 g/dL (H)).
- FISH Panel: t(11;14) POSITIVE (standard risk; venetoclax sensitivity noted).
- del(17p) / TP53: Negative. Gain(1q21): Absent.

INDUCTION: Initiated 1L Dara-VRd (02/15/2024) x 4 cycles.
Note: Agent Orange exposure (Vietnam Army veteran) documented. Developed Grade 2 sensory neuropathy on Cycle 3 bortezomib; switched to weekly subQ dosing.

LABS (04/17/2024):
- M-Spike: 0.9 g/dL (H)
- Hemoglobin: 10.6 g/dL (L)
- Creatinine: 1.35 mg/dL (H)
/es/ M. Johnson, MD`,
    },
    {
      id: "cb-doc-cc-asct",
      docType: "outside_pdf",
      origin: "COMMUNITY_CARE",
      date: "2024-08-29",
      title: "OUTSIDE RECORD: AUTOLOGOUS STEM CELL TRANSPLANT",
      author: "Dr. S. Rao, MD (BMT)",
      facility: "Triangle Transplant Institute (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL TRANSPLANT SUMMARY ***
FACILITY: Triangle Transplant Institute, Durham, NC
DATE: 08/29/2024

SUMMARY:
Completed high-dose Melphalan (200 mg/m2) autologous stem cell transplant (ASCT) on 08/08/2024 with full neutrophil engraftment Day +12.
Post-ASCT status: Very Good Partial Response (VGPR). Recommended Lenalidomide 10 mg daily maintenance back at VA.

LABS (08/29/2024):
- M-Spike: 0.1 g/dL (NORMAL)
- Hemoglobin: 10.2 g/dL (L)
- Creatinine: 1.15 mg/dL
/es/ S. Rao, MD`,
    },
    {
      id: "cb-doc-relapse",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-03-25",
      title: "VA HEME/ONC — BIOCHEMICAL RELAPSE",
      author: "Dr. M. Johnson, MD (Hematology)",
      facility: "VA Durham HCS",
      rawText: `TITLE: HEMATOLOGY FOLLOW-UP
DATE: 03/25/2026
INTERVAL: On Lenalidomide 10 mg maintenance since 10/2024. Now rising M-spike on 2 consecutive draws meeting IMWG biochemical relapse.
PET-CT (03/20/2026): New FDG-avid T11 lytic lesion without fracture.

LABS (03/25/2026):
- M-Spike: 1.8 g/dL (H)
- Hemoglobin: 10.4 g/dL (L)
- Creatinine: 1.28 mg/dL
/es/ M. Johnson, MD`,
    },
    {
      id: "cb-doc-2l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-04-14",
      title: "VA HEME/ONC — START 2L CARFILZOMIB + DARA + DEX",
      author: "Dr. M. Johnson, MD (Hematology)",
      facility: "VA Durham HCS",
      rawText: `TITLE: HEMATOLOGY PROGRESS NOTE
DATE: 04/14/2026
CARDIAC CLEARANCE:
Pre-carfilzomib echocardiogram (04/06/2026): LVEF 58%, normal diastolic function; cleared for K-Dd.

PLAN:
1. Lenalidomide maintenance discontinued 03/25/2026 due to relapse.
2. Start 2L Carfilzomib + Daratumumab + Dexamethasone (K-Dd).

LABS (04/14/2026):
- M-Spike: 1.9 g/dL (H)
- Hemoglobin: 10.1 g/dL (L)
- Creatinine: 1.32 mg/dL (H)
/es/ M. Johnson, MD`,
    },
    {
      id: "cb-doc-2l-fu",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-09-16",
      title: "VA HEME/ONC — K-Dd VGPR & GOOD TOLERANCE",
      author: "Dr. M. Johnson, MD (Hematology)",
      facility: "VA Durham HCS",
      rawText: `TITLE: HEMATOLOGY FOLLOW-UP
DATE: 09/16/2026
SUMMARY: Excellent response to 2L K-Dd; no dyspnea, edema, or BP spike.

LABS (09/16/2026):
- M-Spike: 0.2 g/dL (H)
- Hemoglobin: 11.8 g/dL (L)
- Creatinine: 1.12 mg/dL
/es/ M. Johnson, MD`,
    },
  ],
  treatments: [
    {
      id: "cb-tx-1l",
      category: "systemic",
      regimenName: "1L Induction: Dara-VRd (4 cycles)",
      shortLabel: "1L Dara-VRd",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2024-02-15",
      endDate: "2024-06-15",
      status: "completed",
      cyclesOrFractions: "4 cycles",
      doseModifications: [
        {
          id: "cb-mod-bort",
          date: "2024-04-17",
          change: "Bortezomib → weekly subQ",
          reason: "Gr2 sensory neuropathy",
          evidence: { docId: "cb-doc-dx", quote: "Developed Grade 2 sensory neuropathy on Cycle 3 bortezomib; switched to weekly subQ dosing." },
        },
      ],
      evidence: { docId: "cb-doc-dx", quote: "INDUCTION: Initiated 1L Dara-VRd (02/15/2024) x 4 cycles." },
    },
    {
      id: "cb-tx-asct",
      category: "surgery",
      regimenName: "Autologous Stem Cell Transplant (Mel 200)",
      shortLabel: "ASCT (Mel 200)",
      origin: "COMMUNITY_CARE",
      startDate: "2024-08-08",
      endDate: "2024-08-29",
      status: "completed",
      doseModifications: [],
      evidence: { docId: "cb-doc-cc-asct", quote: "Completed high-dose Melphalan (200 mg/m2) autologous stem cell transplant (ASCT) on 08/08/2024 with full neutrophil engraftment Day +12." },
    },
    {
      id: "cb-tx-len",
      category: "systemic",
      regimenName: "Lenalidomide 10 mg Maintenance",
      shortLabel: "Len Maintenance",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2024-10-15",
      endDate: "2026-03-25",
      status: "discontinued",
      stopReason: "Biochemical & T11 relapse (M-spike 1.8)",
      doseModifications: [],
      evidence: { docId: "cb-doc-2l-start", quote: "Lenalidomide maintenance discontinued 03/25/2026 due to relapse." },
    },
    {
      id: "cb-tx-2l",
      category: "systemic",
      regimenName: "2L: Carfilzomib + Daratumumab + Dex (K-Dd)",
      shortLabel: "2L K-Dd",
      lineOfTherapy: "2L",
      origin: "VA_CPRS",
      startDate: "2026-04-14",
      endDate: null,
      status: "active",
      cyclesOrFractions: "C5 ongoing",
      doseModifications: [],
      evidence: { docId: "cb-doc-2l-start", quote: "Start 2L Carfilzomib + Daratumumab + Dexamethasone (K-Dd)." },
    },
  ],
  labSeries: [
    {
      id: "cb-lab-mspike",
      metric: "M-Spike",
      unit: "g/dL",
      referenceHigh: 0.1,
      isPrimaryMarker: true,
      points: [
        { id: "cb-ms-1", date: "2024-02-01", value: 3.4, flag: "H", evidence: { docId: "cb-doc-dx", quote: "M-Spike: 3.4 g/dL (H)" } },
        { id: "cb-ms-2", date: "2024-04-17", value: 0.9, flag: "H", evidence: { docId: "cb-doc-dx", quote: "M-Spike: 0.9 g/dL (H)" } },
        { id: "cb-ms-3", date: "2024-08-29", value: 0.1, flag: "NORMAL", note: "Post-ASCT VGPR", evidence: { docId: "cb-doc-cc-asct", quote: "M-Spike: 0.1 g/dL (NORMAL)" } },
        { id: "cb-ms-4", date: "2026-03-25", value: 1.8, flag: "H", note: "Relapse", evidence: { docId: "cb-doc-relapse", quote: "M-Spike: 1.8 g/dL (H)" } },
        { id: "cb-ms-5", date: "2026-04-14", value: 1.9, flag: "H", evidence: { docId: "cb-doc-2l-start", quote: "M-Spike: 1.9 g/dL (H)" } },
        { id: "cb-ms-6", date: "2026-09-16", value: 0.2, flag: "H", note: "K-Dd VGPR", evidence: { docId: "cb-doc-2l-fu", quote: "M-Spike: 0.2 g/dL (H)" } },
      ],
    },
    {
      id: "cb-lab-hgb",
      metric: "Hemoglobin",
      unit: "g/dL",
      referenceLow: 13.0,
      isPrimaryMarker: false,
      points: [
        { id: "cb-hgb-1", date: "2024-04-17", value: 10.6, flag: "L", evidence: { docId: "cb-doc-dx", quote: "Hemoglobin: 10.6 g/dL (L)" } },
        { id: "cb-hgb-2", date: "2024-08-29", value: 10.2, flag: "L", evidence: { docId: "cb-doc-cc-asct", quote: "Hemoglobin: 10.2 g/dL (L)" } },
        { id: "cb-hgb-3", date: "2026-03-25", value: 10.4, flag: "L", evidence: { docId: "cb-doc-relapse", quote: "Hemoglobin: 10.4 g/dL (L)" } },
        { id: "cb-hgb-4", date: "2026-04-14", value: 10.1, flag: "L", evidence: { docId: "cb-doc-2l-start", quote: "Hemoglobin: 10.1 g/dL (L)" } },
        { id: "cb-hgb-5", date: "2026-09-16", value: 11.8, flag: "L", evidence: { docId: "cb-doc-2l-fu", quote: "Hemoglobin: 11.8 g/dL (L)" } },
      ],
    },
    {
      id: "cb-lab-cr",
      metric: "Creatinine",
      unit: "mg/dL",
      referenceHigh: 1.3,
      isPrimaryMarker: false,
      points: [
        { id: "cb-cr-1", date: "2024-04-17", value: 1.35, flag: "H", evidence: { docId: "cb-doc-dx", quote: "Creatinine: 1.35 mg/dL (H)" } },
        { id: "cb-cr-2", date: "2024-08-29", value: 1.15, flag: "NORMAL", evidence: { docId: "cb-doc-cc-asct", quote: "Creatinine: 1.15 mg/dL" } },
        { id: "cb-cr-3", date: "2026-03-25", value: 1.28, flag: "NORMAL", evidence: { docId: "cb-doc-relapse", quote: "Creatinine: 1.28 mg/dL" } },
        { id: "cb-cr-4", date: "2026-04-14", value: 1.32, flag: "H", evidence: { docId: "cb-doc-2l-start", quote: "Creatinine: 1.32 mg/dL (H)" } },
        { id: "cb-cr-5", date: "2026-09-16", value: 1.12, flag: "NORMAL", evidence: { docId: "cb-doc-2l-fu", quote: "Creatinine: 1.12 mg/dL" } },
      ],
    },
  ],
  diseaseEvents: [
    {
      id: "cb-dis-dx",
      type: "pathology",
      modality: "Marrow/FISH",
      date: "2024-02-01",
      origin: "VA_CPRS",
      response: "baseline",
      oneLineImpression: "IgG κ Myeloma (70%); t(11;14)+, del(17p) neg",
      evidence: { docId: "cb-doc-dx", quote: "FISH Panel: t(11;14) POSITIVE (standard risk; venetoclax sensitivity noted)." },
    },
    {
      id: "cb-dis-asct",
      type: "imaging",
      modality: "Post-ASCT",
      date: "2024-08-29",
      origin: "COMMUNITY_CARE",
      response: "response",
      oneLineImpression: "Post-ASCT VGPR (M-spike 0.1 g/dL)",
      evidence: { docId: "cb-doc-cc-asct", quote: "Post-ASCT status: Very Good Partial Response (VGPR)." },
    },
    {
      id: "cb-dis-pet",
      type: "imaging",
      modality: "PET-CT",
      date: "2026-03-20",
      origin: "VA_CPRS",
      response: "progression",
      oneLineImpression: "Relapse: new FDG-avid T11 lesion, M-spike 1.8",
      evidence: { docId: "cb-doc-relapse", quote: "PET-CT (03/20/2026): New FDG-avid T11 lytic lesion without fracture." },
    },
    {
      id: "cb-dis-vgpr",
      type: "imaging",
      modality: "SPEP Eval",
      date: "2026-09-16",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "2L K-Dd VGPR (M-spike 1.9 → 0.2 g/dL)",
      evidence: { docId: "cb-doc-2l-fu", quote: "Excellent response to 2L K-Dd; no dyspnea, edema, or BP spike." },
    },
  ],
  clinicalEvents: [
    {
      id: "cb-clin-neuro",
      type: "toxicity",
      date: "2024-04-17",
      origin: "VA_CPRS",
      label: "Gr2 Neuropathy",
      ctcaeGrade: 2,
      intervention: "Bortezomib switched to weekly subQ",
      evidence: { docId: "cb-doc-dx", quote: "Developed Grade 2 sensory neuropathy on Cycle 3 bortezomib; switched to weekly subQ dosing." },
    },
  ],
  quickPrompts: [
    {
      id: "cb-qa-fish",
      promptLabel: "Cytogenetics / t(11;14)?",
      question: "What are his cytogenetics and FISH results?",
      keywords: ["fish", "cytogenetics", "11;14", "17p", "venetoclax", "risk", "biomarker"],
      answer: "Marrow FISH showed t(11;14) POSITIVE (standard risk, noting venetoclax sensitivity) [1]; del(17p) and gain(1q21) are negative.",
      citations: [{ docId: "cb-doc-dx", quote: "FISH Panel: t(11;14) POSITIVE (standard risk; venetoclax sensitivity noted).", label: "FISH 02/2024" }],
      highlightedEventIds: ["cb-bm-t1114", "cb-bm-del17"],
    },
    {
      id: "cb-qa-echo",
      promptLabel: "Baseline echo / carfilzomib?",
      question: "Was he cleared by echo for Carfilzomib?",
      keywords: ["echo", "cardiac", "lvef", "carfilzomib", "heart"],
      answer: "Yes — pre-carfilzomib echocardiogram on 04/06/2026 showed LVEF 58% with normal diastolic function, cleared for K-Dd [1].",
      citations: [{ docId: "cb-doc-2l-start", quote: "Pre-carfilzomib echocardiogram (04/06/2026): LVEF 58%, normal diastolic function; cleared for K-Dd.", label: "Echo 04/2026" }],
      highlightedEventIds: ["cb-flag-echo", "cb-tx-2l"],
    },
    {
      id: "cb-qa-cc",
      promptLabel: "Outside transplant (ASCT)?",
      question: "Summarize his outside autologous stem cell transplant.",
      keywords: ["community", "care", "outside", "asct", "transplant", "melphalan"],
      answer: "He completed high-dose Melphalan (200 mg/m2) ASCT at Triangle Transplant Institute on 08/08/2024, engrafting Day +12 and achieving VGPR (M-spike 0.1) [1].",
      citations: [{ docId: "cb-doc-cc-asct", quote: "Completed high-dose Melphalan (200 mg/m2) autologous stem cell transplant (ASCT) on 08/08/2024 with full neutrophil engraftment Day +12.", label: "CommCare ASCT 08/2024" }],
      highlightedEventIds: ["cb-tx-asct", "cb-flag-asct"],
    },
  ],
};

export const walterNguyenChart: PatientChart = {
  snapshot: {
    id: "walter-nguyen",
    name: "Walter Nguyen",
    age: 74,
    sex: "M",
    mrnLast4: "V-7753",
    vaSite: "VA Portland HCS (Synthetic)",
    cancerType: "Chronic Lymphocytic Leukemia (CLL)",
    shortCancerLabel: "CLL · del(17p)+",
    histology: "High-Risk CLL (del17p / TP53)",
    dxDate: "2024-01-18",
    stage: "Rai Stage III (Relapsed)",
    metastaticSites: ["Generalized Lymphadenopathy", "Splenomegaly"],
    currentLine: "2L: Venetoclax 400 mg + Obinutuzumab",
    ecog: 1,
    treatmentIntent: "Palliative",
    biomarkers: [
      {
        id: "wn-bm-del17",
        name: "del(17p)/TP53",
        result: "Positive (High Risk)",
        status: "actionable",
        date: "2024-01-18",
        assay: "FISH / NGS",
        evidence: { docId: "wn-doc-1l-start", quote: "CLL FISH/NGS: del(17p) / TP53 MUTATED (high risk); IGHV Unmutated." },
      },
      {
        id: "wn-bm-ighv",
        name: "IGHV",
        result: "Unmutated",
        status: "positive",
        date: "2024-01-18",
        assay: "PCR",
        evidence: { docId: "wn-doc-1l-start", quote: "CLL FISH/NGS: del(17p) / TP53 MUTATED (high risk); IGHV Unmutated." },
      },
      {
        id: "wn-bm-btk",
        name: "BTK C481S",
        result: "Negative",
        status: "negative",
        date: "2026-01-22",
        assay: "Resistance Panel",
        evidence: { docId: "wn-doc-cc-bx", quote: "BTK C481S / PLCG2 resistance mutations: Negative." },
      },
    ],
    safetyFlags: [
      {
        id: "wn-flag-tls",
        label: "TLS Ramp-Up Observation",
        detail: "Inpatient obs for Venetoclax 1st target dose; allopurinol + fluids given.",
        severity: "critical",
        date: "2026-03-18",
        evidence: { docId: "wn-doc-ven-obs", quote: "24-hour inpatient observation for Venetoclax TLS ramp-up (target 400 mg daily); no clinical or laboratory TLS on allopurinol and IV hydration." },
      },
      {
        id: "wn-flag-afib",
        label: "Bruising / AFib Watch",
        detail: "Mild Gr1 bruising on Zanubrutinib; no AFib episodes detected.",
        severity: "warning",
        date: "2024-09-11",
        evidence: { docId: "wn-doc-zanu-fu", quote: "Mild Grade 1 easy bruising on zanubrutinib; pulse regular, no atrial fibrillation detected." },
      },
      {
        id: "wn-flag-richter",
        label: "Richter Ruled Out (01/2026)",
        detail: "Outside excisional axillary LN biopsy confirmed CLL progression only.",
        severity: "info",
        date: "2026-01-22",
        evidence: { docId: "wn-doc-cc-bx", quote: "Excisional left axillary lymph node biopsy: CLL/SLL progression ONLY — NO Richter transformation to DLBCL." },
      },
    ],
  },
  timelineRange: { start: "2024-01-01", end: "2026-12-15" },
  documents: [
    {
      id: "wn-doc-1l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2024-01-18",
      title: "VA HEME — 1L ZANUBRUTINIB START (DEL17P)",
      author: "Dr. R. Kim, MD (Hematology)",
      facility: "VA Portland HCS",
      rawText: `TITLE: HEMATOLOGY CONSULT NOTE
DATE: 01/18/2024
PATIENT: NGUYEN, WALTER (74M) | SYNTHETIC | LAST4: V-7753
HISTORY: Vietnam Army veteran (Agent Orange presumptive), progressive CLL (WBC 118K, anemia Hgb 10.1, bulky cervical nodes).
- CLL FISH/NGS: del(17p) / TP53 MUTATED (high risk); IGHV Unmutated.

PLAN: Start continuous 1L Zanubrutinib 160 mg PO BID (favored over ibrutinib for lower AFib risk).

LABS (01/18/2024):
- WBC: 118.4 K/uL (CRITICAL)
- Hemoglobin: 10.1 g/dL (L)
- Platelets: 104 K/uL (L)
/es/ R. Kim, MD`,
    },
    {
      id: "wn-doc-zanu-fu",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2024-09-11",
      title: "VA HEME — ZANUBRUTINIB RESPONSE",
      author: "Dr. R. Kim, MD (Hematology)",
      facility: "VA Portland HCS",
      rawText: `TITLE: HEMATOLOGY FOLLOW-UP
DATE: 09/11/2024
SUMMARY: Lymph nodes markedly smaller; feeling energetic.
Mild Grade 1 easy bruising on zanubrutinib; pulse regular, no atrial fibrillation detected.

LABS (09/11/2024):
- WBC: 14.2 K/uL (H)
- Hemoglobin: 12.6 g/dL (L)
- Platelets: 168 K/uL
/es/ R. Kim, MD`,
    },
    {
      id: "wn-doc-cc-bx",
      docType: "outside_pdf",
      origin: "COMMUNITY_CARE",
      date: "2026-01-22",
      title: "OUTSIDE RECORD: EXCISIONAL LN BIOPSY (NO RICHTER)",
      author: "Dr. D. Foster, MD (Hematopathology)",
      facility: "Willamette Pathology Associates (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL PATHOLOGY PDF ***
FACILITY: Willamette Pathology Associates, Portland, OR
DATE: 01/22/2026
INDICATION: Rapidly enlarging 4.8 cm left axillary node + rising WBC on zanubrutinib.

DIAGNOSIS:
Excisional left axillary lymph node biopsy: CLL/SLL progression ONLY — NO Richter transformation to DLBCL.
BTK C481S / PLCG2 resistance mutations: Negative.

LABS (01/22/2026):
- WBC: 64.5 K/uL (H)
- Hemoglobin: 10.8 g/dL (L)
- Platelets: 118 K/uL (L)
/es/ D. Foster, MD`,
    },
    {
      id: "wn-doc-ven-obs",
      docType: "discharge_summary",
      origin: "VA_CPRS",
      date: "2026-03-18",
      title: "VA INPATIENT — VENETOCLAX TLS RAMP-UP OBS",
      author: "Dr. R. Kim, MD (Hematology)",
      facility: "VA Portland HCS",
      rawText: `TITLE: HEMATOLOGY DISCHARGE SUMMARY
DATE: 03/18/2026
SUMMARY: Discontinued Zanubrutinib 02/05/2026 for progressive CLL adenopathy. Initiated 2L Venetoclax + Obinutuzumab.
24-hour inpatient observation for Venetoclax TLS ramp-up (target 400 mg daily); no clinical or laboratory TLS on allopurinol and IV hydration.

LABS (03/18/2026):
- WBC: 22.1 K/uL (H)
- Hemoglobin: 11.2 g/dL (L)
- Platelets: 132 K/uL (L)
/es/ R. Kim, MD`,
    },
    {
      id: "wn-doc-recent",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-09-23",
      title: "VA HEME — DEEP REMISSION, WBC NORMALIZED",
      author: "Dr. R. Kim, MD (Hematology)",
      facility: "VA Portland HCS",
      rawText: `TITLE: HEMATOLOGY FOLLOW-UP
DATE: 09/23/2026
IMAGING/EXAM: Complete resolution of palpable cervical and axillary adenopathy; spleen normal size (deep remission).

LABS (09/23/2026):
- WBC: 6.4 K/uL (NORMAL)
- Hemoglobin: 13.4 g/dL
- Platelets: 174 K/uL
/es/ R. Kim, MD`,
    },
  ],
  treatments: [
    {
      id: "wn-tx-zanu",
      category: "systemic",
      regimenName: "1L: Zanubrutinib (BTKi 160 mg BID)",
      shortLabel: "1L Zanubrutinib",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2024-01-18",
      endDate: "2026-02-05",
      status: "discontinued",
      stopReason: "Progressive CLL adenopathy (no Richter)",
      doseModifications: [],
      evidence: { docId: "wn-doc-ven-obs", quote: "Discontinued Zanubrutinib 02/05/2026 for progressive CLL adenopathy." },
    },
    {
      id: "wn-tx-bx",
      category: "surgery",
      regimenName: "Excisional L Axillary LN Biopsy",
      shortLabel: "Axillary LN Bx",
      origin: "COMMUNITY_CARE",
      startDate: "2026-01-22",
      endDate: "2026-01-22",
      status: "completed",
      doseModifications: [],
      evidence: { docId: "wn-doc-cc-bx", quote: "Excisional left axillary lymph node biopsy: CLL/SLL progression ONLY — NO Richter transformation to DLBCL." },
    },
    {
      id: "wn-tx-ven",
      category: "systemic",
      regimenName: "2L: Venetoclax + Obinutuzumab",
      shortLabel: "2L Ven + Obin",
      lineOfTherapy: "2L",
      origin: "VA_CPRS",
      startDate: "2026-02-12",
      endDate: null,
      status: "active",
      cyclesOrFractions: "400 mg daily",
      doseModifications: [],
      evidence: { docId: "wn-doc-ven-obs", quote: "Initiated 2L Venetoclax + Obinutuzumab." },
    },
  ],
  labSeries: [
    {
      id: "wn-lab-wbc",
      metric: "WBC",
      unit: "K/uL",
      referenceHigh: 11.0,
      isPrimaryMarker: true,
      points: [
        { id: "wn-wbc-1", date: "2024-01-18", value: 118.4, flag: "CRITICAL", evidence: { docId: "wn-doc-1l-start", quote: "WBC: 118.4 K/uL (CRITICAL)" } },
        { id: "wn-wbc-2", date: "2024-09-11", value: 14.2, flag: "H", evidence: { docId: "wn-doc-zanu-fu", quote: "WBC: 14.2 K/uL (H)" } },
        { id: "wn-wbc-3", date: "2026-01-22", value: 64.5, flag: "H", note: "Progression", evidence: { docId: "wn-doc-cc-bx", quote: "WBC: 64.5 K/uL (H)" } },
        { id: "wn-wbc-4", date: "2026-03-18", value: 22.1, flag: "H", evidence: { docId: "wn-doc-ven-obs", quote: "WBC: 22.1 K/uL (H)" } },
        { id: "wn-wbc-5", date: "2026-09-23", value: 6.4, flag: "NORMAL", note: "Normalized", evidence: { docId: "wn-doc-recent", quote: "WBC: 6.4 K/uL (NORMAL)" } },
      ],
    },
    {
      id: "wn-lab-hgb",
      metric: "Hemoglobin",
      unit: "g/dL",
      referenceLow: 13.0,
      isPrimaryMarker: false,
      points: [
        { id: "wn-hgb-1", date: "2024-01-18", value: 10.1, flag: "L", evidence: { docId: "wn-doc-1l-start", quote: "Hemoglobin: 10.1 g/dL (L)" } },
        { id: "wn-hgb-2", date: "2024-09-11", value: 12.6, flag: "L", evidence: { docId: "wn-doc-zanu-fu", quote: "Hemoglobin: 12.6 g/dL (L)" } },
        { id: "wn-hgb-3", date: "2026-01-22", value: 10.8, flag: "L", evidence: { docId: "wn-doc-cc-bx", quote: "Hemoglobin: 10.8 g/dL (L)" } },
        { id: "wn-hgb-4", date: "2026-03-18", value: 11.2, flag: "L", evidence: { docId: "wn-doc-ven-obs", quote: "Hemoglobin: 11.2 g/dL (L)" } },
        { id: "wn-hgb-5", date: "2026-09-23", value: 13.4, flag: "NORMAL", evidence: { docId: "wn-doc-recent", quote: "Hemoglobin: 13.4 g/dL" } },
      ],
    },
    {
      id: "wn-lab-plt",
      metric: "Platelets",
      unit: "K/uL",
      referenceLow: 150,
      isPrimaryMarker: false,
      points: [
        { id: "wn-plt-1", date: "2024-01-18", value: 104, flag: "L", evidence: { docId: "wn-doc-1l-start", quote: "Platelets: 104 K/uL (L)" } },
        { id: "wn-plt-2", date: "2024-09-11", value: 168, flag: "NORMAL", evidence: { docId: "wn-doc-zanu-fu", quote: "Platelets: 168 K/uL" } },
        { id: "wn-plt-3", date: "2026-01-22", value: 118, flag: "L", evidence: { docId: "wn-doc-cc-bx", quote: "Platelets: 118 K/uL (L)" } },
        { id: "wn-plt-4", date: "2026-03-18", value: 132, flag: "L", evidence: { docId: "wn-doc-ven-obs", quote: "Platelets: 132 K/uL (L)" } },
        { id: "wn-plt-5", date: "2026-09-23", value: 174, flag: "NORMAL", evidence: { docId: "wn-doc-recent", quote: "Platelets: 174 K/uL" } },
      ],
    },
  ],
  diseaseEvents: [
    {
      id: "wn-dis-base",
      type: "pathology",
      modality: "FISH/NGS",
      date: "2024-01-18",
      origin: "VA_CPRS",
      response: "baseline",
      oneLineImpression: "High-risk CLL: del(17p)/TP53+, IGHV unmutated",
      evidence: { docId: "wn-doc-1l-start", quote: "CLL FISH/NGS: del(17p) / TP53 MUTATED (high risk); IGHV Unmutated." },
    },
    {
      id: "wn-dis-bx",
      type: "pathology",
      modality: "LN Biopsy",
      date: "2026-01-22",
      origin: "COMMUNITY_CARE",
      response: "progression",
      oneLineImpression: "CLL progression — NO Richter transformation",
      evidence: { docId: "wn-doc-cc-bx", quote: "Excisional left axillary lymph node biopsy: CLL/SLL progression ONLY — NO Richter transformation to DLBCL." },
    },
    {
      id: "wn-dis-rem",
      type: "imaging",
      modality: "Clinical/Exam",
      date: "2026-09-23",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Deep remission (WBC 6.4K, adenopathy resolved)",
      evidence: { docId: "wn-doc-recent", quote: "Complete resolution of palpable cervical and axillary adenopathy; spleen normal size (deep remission)." },
    },
  ],
  clinicalEvents: [
    {
      id: "wn-clin-bruise",
      type: "toxicity",
      date: "2024-09-11",
      origin: "VA_CPRS",
      label: "Gr1 Easy Bruising",
      ctcaeGrade: 1,
      intervention: "Monitored; no AFib",
      evidence: { docId: "wn-doc-zanu-fu", quote: "Mild Grade 1 easy bruising on zanubrutinib; pulse regular, no atrial fibrillation detected." },
    },
    {
      id: "wn-clin-tls",
      type: "hospitalization",
      date: "2026-03-18",
      origin: "VA_CPRS",
      label: "TLS Ramp-Up Obs (24h)",
      intervention: "Allopurinol + IV fluids; no TLS",
      evidence: { docId: "wn-doc-ven-obs", quote: "24-hour inpatient observation for Venetoclax TLS ramp-up (target 400 mg daily); no clinical or laboratory TLS on allopurinol and IV hydration." },
    },
  ],
  quickPrompts: [
    {
      id: "wn-qa-richter",
      promptLabel: "Was Richter ruled out?",
      question: "Did the outside biopsy show Richter transformation?",
      keywords: ["richter", "biopsy", "transformation", "dlbcl", "community", "outside"],
      answer: "No — the outside excisional left axillary lymph node biopsy (01/22/2026) showed CLL/SLL progression ONLY with no Richter transformation, and BTK C481S/PLCG2 were negative [1].",
      citations: [{ docId: "wn-doc-cc-bx", quote: "Excisional left axillary lymph node biopsy: CLL/SLL progression ONLY — NO Richter transformation to DLBCL.", label: "CommCare Bx 01/2026" }],
      highlightedEventIds: ["wn-flag-richter", "wn-dis-bx", "wn-bm-btk"],
    },
    {
      id: "wn-qa-tls",
      promptLabel: "Venetoclax TLS ramp-up?",
      question: "How did he tolerate the Venetoclax ramp-up?",
      keywords: ["venetoclax", "tls", "ramp", "inpatient", "observation", "allopurinol"],
      answer: "He completed 24-hour inpatient observation for the Venetoclax 400 mg target ramp-up with allopurinol and IV hydration — no clinical or laboratory TLS occurred [1], and WBC normalized to 6.4 K/uL.",
      citations: [{ docId: "wn-doc-ven-obs", quote: "24-hour inpatient observation for Venetoclax TLS ramp-up (target 400 mg daily); no clinical or laboratory TLS on allopurinol and IV hydration.", label: "TLS Obs 03/2026" }],
      highlightedEventIds: ["wn-flag-tls", "wn-clin-tls", "wn-tx-ven"],
    },
    {
      id: "wn-qa-risk",
      promptLabel: "High-risk CLL markers?",
      question: "What high-risk cytogenetics does he have?",
      keywords: ["del17p", "17p", "tp53", "ighv", "high", "risk", "biomarker"],
      answer: "He has high-risk CLL with del(17p)/TP53 mutation and unmutated IGHV [1].",
      citations: [{ docId: "wn-doc-1l-start", quote: "CLL FISH/NGS: del(17p) / TP53 MUTATED (high risk); IGHV Unmutated.", label: "FISH 01/2024" }],
      highlightedEventIds: ["wn-bm-del17", "wn-bm-ighv"],
    },
  ],
};
