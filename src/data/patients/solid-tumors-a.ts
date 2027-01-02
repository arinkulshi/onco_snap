import type { PatientChart } from "@/types/oncology";

export const patriciaMoralesChart: PatientChart = {
  snapshot: {
    id: "patricia-morales",
    name: "Patricia Morales",
    age: 61,
    sex: "F",
    mrnLast4: "V-6104",
    vaSite: "VA Palo Alto HCS (Synthetic)",
    cancerType: "HER2+ Metastatic Breast Cancer",
    shortCancerLabel: "HER2+ mBC",
    histology: "Invasive Ductal Carcinoma (Grade 3)",
    dxDate: "2024-02-12",
    stage: "IV (M1 — Liver, Bone, Cerebellum)",
    metastaticSites: ["Liver (2 lesions)", "L2 Spine", "Solitary R Cerebellum (11/2025)"],
    currentLine: "2L: Trastuzumab deruxtecan (T-DXd, C8)",
    ecog: 1,
    treatmentIntent: "Palliative",
    biomarkers: [
      {
        id: "pm-bm-her2",
        name: "HER2",
        result: "IHC 3+ (Positive)",
        status: "actionable",
        date: "2024-02-12",
        assay: "IHC 4B5",
        evidence: {
          docId: "pm-doc-path",
          quote: "HER2: IHC 3+ (Positive, strong complete circumferential staining in 90% of cells).",
        },
      },
      {
        id: "pm-bm-er",
        name: "ER",
        result: "80% (Positive)",
        status: "positive",
        date: "2024-02-12",
        assay: "IHC",
        evidence: {
          docId: "pm-doc-path",
          quote: "Estrogen Receptor (ER): Positive (80%, moderate-strong intensity).",
        },
      },
      {
        id: "pm-bm-pr",
        name: "PR",
        result: "40% (Positive)",
        status: "positive",
        date: "2024-02-12",
        assay: "IHC",
        evidence: {
          docId: "pm-doc-path",
          quote: "Progesterone Receptor (PR): Positive (40%, moderate intensity).",
        },
      },
      {
        id: "pm-bm-pik3ca",
        name: "PIK3CA",
        result: "Wild-type",
        status: "negative",
        date: "2024-02-12",
        assay: "VA NPOP Targeted NGS",
        evidence: {
          docId: "pm-doc-path",
          quote: "PIK3CA: Wild-type / No pathogenic alteration detected.",
        },
      },
    ],
    safetyFlags: [
      {
        id: "pm-flag-lvef",
        label: "LVEF Trend 56% → 51%",
        detail: "Serial cardiac monitoring on HER2-directed therapy; repeat TTE q3mo.",
        severity: "warning",
        date: "2026-08-19",
        evidence: {
          docId: "pm-doc-tdxd-fu",
          quote: "Repeat TTE (08/19/2026): LVEF 51% (down slightly from baseline 56%); asymptomatic, Cardiology cleared continued T-DXd.",
        },
      },
      {
        id: "pm-flag-ild",
        label: "Gr1 Asymptomatic ILD Watch",
        detail: "Subtle ground-glass opacity 08/2026; T-DXd held 21d, resolved on repeat CT.",
        severity: "critical",
        date: "2026-08-19",
        evidence: {
          docId: "pm-doc-tdxd-fu",
          quote: "Suspected Grade 1 asymptomatic drug-related ILD: subtle patchy RML ground-glass opacity on CT; T-DXd held 21 days with complete resolution on follow-up CT.",
        },
      },
      {
        id: "pm-flag-srs",
        label: "Outside Cerebellar SRS",
        detail: "20 Gy single-fraction SRS (Stanford Community Care, 11/2025).",
        severity: "info",
        date: "2025-11-24",
        evidence: {
          docId: "pm-doc-cc-srs",
          quote: "Delivered single-fraction stereotactic radiosurgery (SRS) to the 1.4 cm right cerebellar metastasis: 20 Gy in 1 fraction on 11/20/2025.",
        },
      },
    ],
  },
  timelineRange: { start: "2024-01-15", end: "2026-12-15" },
  documents: [
    {
      id: "pm-doc-path",
      docType: "pathology",
      origin: "VA_CPRS",
      date: "2024-02-12",
      title: "LIVER CORE BIOPSY & VA NPOP NGS",
      author: "Dr. S. Lin, MD (Pathology)",
      facility: "VA Palo Alto HCS",
      rawText: `TITLE: SURGICAL PATHOLOGY & MOLECULAR REPORT
DATE: 02/12/2024
PATIENT: MORALES, PATRICIA (61F) | SYNTHETIC | LAST4: V-6104
HISTORY: US Air Force veteran with de novo metastatic breast mass, liver lesions, and L2 vertebral lesion.

DIAGNOSIS:
Metastatic invasive ductal carcinoma, Grade 3, consistent with breast primary.

RECEPTORS & NGS:
- HER2: IHC 3+ (Positive, strong complete circumferential staining in 90% of cells).
- Estrogen Receptor (ER): Positive (80%, moderate-strong intensity).
- Progesterone Receptor (PR): Positive (40%, moderate intensity).
- PIK3CA: Wild-type / No pathogenic alteration detected.
- BRCA1/2 germline: Negative.

LABS (02/12/2024):
- CA 27.29: 148 U/mL (H)
- Hemoglobin: 12.1 g/dL (L)
- Creatinine: 0.8 mg/dL
/es/ S. Lin, MD`,
    },
    {
      id: "pm-doc-echo0",
      docType: "cardiology",
      origin: "VA_CPRS",
      date: "2024-02-18",
      title: "BASELINE TRANSTHORACIC ECHOCARDIOGRAM",
      author: "Dr. D. Mehta, MD (Cardiology)",
      facility: "VA Palo Alto HCS",
      rawText: `TITLE: CARDIOLOGY — BASELINE ECHO
DATE: 02/18/2024
INDICATION: Pre-trastuzumab/pertuzumab baseline LVEF.

FINDINGS:
- Baseline LVEF: 56% by 3D Simpson biplane; normal RV function and valves.
- Cleared for HER2-targeted therapy with q3mo LVEF surveillance.
/es/ D. Mehta, MD`,
    },
    {
      id: "pm-doc-1l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2024-03-04",
      title: "VA ONCOLOGY CONSULT — 1L THP START",
      author: "Dr. N. Gomez, MD (Medical Oncology)",
      facility: "VA Palo Alto HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY CONSULT
DATE: 03/04/2024
SUMMARY: 61F veteran, ECOG 1, Stage IV de novo HER2+ ER+/PR+ breast cancer with hepatic and L2 osseous mets.

PLAN:
Initiate 1L THP: Docetaxel (75 mg/m2) + Trastuzumab + Pertuzumab IV q21 days x 6 induction cycles, followed by Trastuzumab/Pertuzumab + Letrozole maintenance.
Zoledronic acid q3mo initiated for L2 bone metastasis.

LABS (03/04/2024):
- CA 27.29: 136 U/mL (H)
- Hemoglobin: 11.8 g/dL (L)
- Creatinine: 0.85 mg/dL
/es/ N. Gomez, MD`,
    },
    {
      id: "pm-doc-1l-resp",
      docType: "radiology",
      origin: "VA_CPRS",
      date: "2024-08-22",
      title: "CT CHEST/ABD/PELVIS — PARTIAL RESPONSE",
      author: "Dr. M. Park, MD (Radiology)",
      facility: "VA Palo Alto HCS",
      rawText: `TITLE: CT CHEST/ABD/PELVIS WITH CONTRAST
DATE: 08/22/2024
FINDINGS:
- Segment 7 hepatic lesion decreased from 3.4 cm to 1.5 cm; segment 4 lesion resolved.
- L2 lesion sclerotic and stable. No pulmonary infiltrates.
IMPRESSION: Partial response to 1L THP; transitioning to HP + Letrozole maintenance.

LABS (08/22/2024):
- CA 27.29: 42 U/mL (H)
- Hemoglobin: 11.2 g/dL (L)
- Creatinine: 0.9 mg/dL
/es/ M. Park, MD`,
    },
    {
      id: "pm-doc-cc-srs",
      docType: "radiation_summary",
      origin: "COMMUNITY_CARE",
      date: "2025-11-24",
      title: "OUTSIDE RECORD: CEREBELLAR SRS SUMMARY",
      author: "Dr. K. Patel, MD (Radiation Oncology)",
      facility: "Bayview CyberKnife Center (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL RADIATION PDF ***
FACILITY: Bayview CyberKnife Center, Palo Alto, CA
DATE: 11/24/2025
INDICATION: Mild imbalance prompted brain MRI (11/12/2025) showing solitary 1.4 cm right cerebellar metastasis; systemic disease also showed enlarging liver lesion (1.5 -> 2.9 cm).

TREATMENT SUMMARY:
Delivered single-fraction stereotactic radiosurgery (SRS) to the 1.4 cm right cerebellar metastasis: 20 Gy in 1 fraction on 11/20/2025.
Tolerated well without acute cerebral edema or neurologic deficit.

CONCURRENT LABS (11/20/2025):
- CA 27.29: 94 U/mL (H)
- Creatinine: 0.88 mg/dL
/es/ K. Patel, MD`,
    },
    {
      id: "pm-doc-2l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2025-12-10",
      title: "VA ONCOLOGY — DISCONTINUE HP, START T-DXd",
      author: "Dr. N. Gomez, MD (Medical Oncology)",
      facility: "VA Palo Alto HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY PROGRESS NOTE
DATE: 12/10/2025
SUMMARY: Progression on 1L HP + Letrozole maintenance (solitary cerebellar met s/p outside SRS, liver lesion 1.5 -> 2.9 cm, CA 27.29 42 -> 94).

PLAN:
1. 1L Trastuzumab/Pertuzumab + Letrozole discontinued 12/01/2025 due to CNS and hepatic progression.
2. Start 2L Trastuzumab deruxtecan (T-DXd) 5.4 mg/kg IV q21 days.
3. Baseline CT chest negative for ILD; counsel on cough/dyspnea precautions.

LABS (12/10/2025):
- CA 27.29: 98 U/mL (H)
- Hemoglobin: 11.4 g/dL (L)
- Creatinine: 0.92 mg/dL
/es/ N. Gomez, MD`,
    },
    {
      id: "pm-doc-tdxd-fu",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-08-19",
      title: "VA ONCOLOGY — T-DXd RESPONSE & ILD/LVEF CHECK",
      author: "Dr. N. Gomez, MD (Medical Oncology)",
      facility: "VA Palo Alto HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 08/19/2026
IMAGING (08/17/2026):
- Hepatic metastasis shrunk from 2.9 cm to 1.3 cm; cerebellar SRS bed stable without recurrence (Partial Response).
- Suspected Grade 1 asymptomatic drug-related ILD: subtle patchy RML ground-glass opacity on CT; T-DXd held 21 days with complete resolution on follow-up CT.

CARDIAC:
Repeat TTE (08/19/2026): LVEF 51% (down slightly from baseline 56%); asymptomatic, Cardiology cleared continued T-DXd.

LABS (08/19/2026):
- CA 27.29: 29 U/mL (NORMAL)
- Hemoglobin: 10.9 g/dL (L)
- Creatinine: 0.95 mg/dL
/es/ N. Gomez, MD`,
    },
  ],
  treatments: [
    {
      id: "pm-tx-1l",
      category: "systemic",
      regimenName: "1L: THP → HP + Letrozole Maintenance",
      shortLabel: "1L THP / HP+Let",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2024-03-04",
      endDate: "2025-12-01",
      status: "discontinued",
      cyclesOrFractions: "6 THP + 22 maint",
      stopReason: "CNS (cerebellar) & hepatic progression",
      doseModifications: [],
      evidence: {
        docId: "pm-doc-2l-start",
        quote: "1L Trastuzumab/Pertuzumab + Letrozole discontinued 12/01/2025 due to CNS and hepatic progression.",
      },
    },
    {
      id: "pm-tx-srs",
      category: "radiation",
      regimenName: "Right Cerebellar SRS (20 Gy / 1 fx)",
      shortLabel: "Cerebellar SRS",
      origin: "COMMUNITY_CARE",
      startDate: "2025-11-20",
      endDate: "2025-11-20",
      status: "completed",
      cyclesOrFractions: "20 Gy / 1 fx",
      doseModifications: [],
      evidence: {
        docId: "pm-doc-cc-srs",
        quote: "Delivered single-fraction stereotactic radiosurgery (SRS) to the 1.4 cm right cerebellar metastasis: 20 Gy in 1 fraction on 11/20/2025.",
      },
    },
    {
      id: "pm-tx-tdxd",
      category: "systemic",
      regimenName: "2L: Trastuzumab deruxtecan (T-DXd 5.4 mg/kg)",
      shortLabel: "2L T-DXd",
      lineOfTherapy: "2L",
      origin: "VA_CPRS",
      startDate: "2025-12-10",
      endDate: null,
      status: "active",
      cyclesOrFractions: "C8 ongoing",
      doseModifications: [
        {
          id: "pm-mod-ild",
          date: "2026-08-19",
          change: "Held 21 days for Gr1 ILD",
          reason: "Subtle RML ground-glass opacity (resolved)",
          evidence: {
            docId: "pm-doc-tdxd-fu",
            quote: "T-DXd held 21 days with complete resolution on follow-up CT.",
          },
        },
      ],
      evidence: {
        docId: "pm-doc-2l-start",
        quote: "Start 2L Trastuzumab deruxtecan (T-DXd) 5.4 mg/kg IV q21 days.",
      },
    },
  ],
  labSeries: [
    {
      id: "pm-lab-ca2729",
      metric: "CA 27.29",
      unit: "U/mL",
      referenceHigh: 38,
      isPrimaryMarker: true,
      points: [
        { id: "pm-ca-1", date: "2024-02-12", value: 148, flag: "H", evidence: { docId: "pm-doc-path", quote: "CA 27.29: 148 U/mL (H)" } },
        { id: "pm-ca-2", date: "2024-03-04", value: 136, flag: "H", evidence: { docId: "pm-doc-1l-start", quote: "CA 27.29: 136 U/mL (H)" } },
        { id: "pm-ca-3", date: "2024-08-22", value: 42, flag: "H", note: "PR on 1L", evidence: { docId: "pm-doc-1l-resp", quote: "CA 27.29: 42 U/mL (H)" } },
        { id: "pm-ca-4", date: "2025-11-20", value: 94, flag: "H", note: "Progression", evidence: { docId: "pm-doc-cc-srs", quote: "CA 27.29: 94 U/mL (H)" } },
        { id: "pm-ca-5", date: "2025-12-10", value: 98, flag: "H", evidence: { docId: "pm-doc-2l-start", quote: "CA 27.29: 98 U/mL (H)" } },
        { id: "pm-ca-6", date: "2026-08-19", value: 29, flag: "NORMAL", note: "Normalized on T-DXd", evidence: { docId: "pm-doc-tdxd-fu", quote: "CA 27.29: 29 U/mL (NORMAL)" } },
      ],
    },
    {
      id: "pm-lab-hgb",
      metric: "Hemoglobin",
      unit: "g/dL",
      referenceLow: 12.0,
      isPrimaryMarker: false,
      points: [
        { id: "pm-hgb-1", date: "2024-02-12", value: 12.1, flag: "L", evidence: { docId: "pm-doc-path", quote: "Hemoglobin: 12.1 g/dL (L)" } },
        { id: "pm-hgb-2", date: "2024-03-04", value: 11.8, flag: "L", evidence: { docId: "pm-doc-1l-start", quote: "Hemoglobin: 11.8 g/dL (L)" } },
        { id: "pm-hgb-3", date: "2024-08-22", value: 11.2, flag: "L", evidence: { docId: "pm-doc-1l-resp", quote: "Hemoglobin: 11.2 g/dL (L)" } },
        { id: "pm-hgb-4", date: "2025-12-10", value: 11.4, flag: "L", evidence: { docId: "pm-doc-2l-start", quote: "Hemoglobin: 11.4 g/dL (L)" } },
        { id: "pm-hgb-5", date: "2026-08-19", value: 10.9, flag: "L", evidence: { docId: "pm-doc-tdxd-fu", quote: "Hemoglobin: 10.9 g/dL (L)" } },
      ],
    },
    {
      id: "pm-lab-cr",
      metric: "Creatinine",
      unit: "mg/dL",
      referenceHigh: 1.2,
      isPrimaryMarker: false,
      points: [
        { id: "pm-cr-1", date: "2024-02-12", value: 0.8, flag: "NORMAL", evidence: { docId: "pm-doc-path", quote: "Creatinine: 0.8 mg/dL" } },
        { id: "pm-cr-2", date: "2024-03-04", value: 0.85, flag: "NORMAL", evidence: { docId: "pm-doc-1l-start", quote: "Creatinine: 0.85 mg/dL" } },
        { id: "pm-cr-3", date: "2024-08-22", value: 0.9, flag: "NORMAL", evidence: { docId: "pm-doc-1l-resp", quote: "Creatinine: 0.9 mg/dL" } },
        { id: "pm-cr-4", date: "2025-11-20", value: 0.88, flag: "NORMAL", evidence: { docId: "pm-doc-cc-srs", quote: "Creatinine: 0.88 mg/dL" } },
        { id: "pm-cr-5", date: "2025-12-10", value: 0.92, flag: "NORMAL", evidence: { docId: "pm-doc-2l-start", quote: "Creatinine: 0.92 mg/dL" } },
        { id: "pm-cr-6", date: "2026-08-19", value: 0.95, flag: "NORMAL", evidence: { docId: "pm-doc-tdxd-fu", quote: "Creatinine: 0.95 mg/dL" } },
      ],
    },
  ],
  diseaseEvents: [
    {
      id: "pm-dis-bx",
      type: "pathology",
      modality: "Liver Biopsy",
      date: "2024-02-12",
      origin: "VA_CPRS",
      response: "baseline",
      oneLineImpression: "HER2 IHC 3+, ER 80%, PR 40%, PIK3CA WT",
      evidence: { docId: "pm-doc-path", quote: "Metastatic invasive ductal carcinoma, Grade 3, consistent with breast primary." },
    },
    {
      id: "pm-dis-ct1",
      type: "imaging",
      modality: "CT Chest/Abd",
      date: "2024-08-22",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Liver met 3.4 → 1.5 cm (PR on 1L THP)",
      evidence: { docId: "pm-doc-1l-resp", quote: "Segment 7 hepatic lesion decreased from 3.4 cm to 1.5 cm; segment 4 lesion resolved." },
    },
    {
      id: "pm-dis-mri",
      type: "imaging",
      modality: "Brain MRI",
      date: "2025-11-12",
      origin: "COMMUNITY_CARE",
      response: "progression",
      oneLineImpression: "Solitary 1.4 cm R cerebellar met + liver progression",
      evidence: { docId: "pm-doc-cc-srs", quote: "brain MRI (11/12/2025) showing solitary 1.4 cm right cerebellar metastasis; systemic disease also showed enlarging liver lesion (1.5 -> 2.9 cm)." },
    },
    {
      id: "pm-dis-ct2",
      type: "imaging",
      modality: "CT/Brain MRI",
      date: "2026-08-17",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Liver 2.9 → 1.3 cm; SRS bed stable (PR on T-DXd)",
      evidence: { docId: "pm-doc-tdxd-fu", quote: "Hepatic metastasis shrunk from 2.9 cm to 1.3 cm; cerebellar SRS bed stable without recurrence (Partial Response)." },
    },
  ],
  clinicalEvents: [
    {
      id: "pm-clin-ild",
      type: "toxicity",
      date: "2026-08-19",
      origin: "VA_CPRS",
      label: "Gr1 ILD (Held 21d)",
      ctcaeGrade: 1,
      intervention: "T-DXd held 21d; resolved on repeat CT",
      evidence: { docId: "pm-doc-tdxd-fu", quote: "Suspected Grade 1 asymptomatic drug-related ILD: subtle patchy RML ground-glass opacity on CT; T-DXd held 21 days with complete resolution on follow-up CT." },
    },
    {
      id: "pm-clin-lvef",
      type: "procedure",
      date: "2026-08-19",
      origin: "VA_CPRS",
      label: "LVEF Check (51%)",
      intervention: "Mild drop from 56% → 51%; cleared by Cardiology",
      evidence: { docId: "pm-doc-tdxd-fu", quote: "Repeat TTE (08/19/2026): LVEF 51% (down slightly from baseline 56%); asymptomatic, Cardiology cleared continued T-DXd." },
    },
  ],
  quickPrompts: [
    {
      id: "pm-qa-stop",
      promptLabel: "Why was 1L stopped?",
      question: "Why was 1L HP + Letrozole stopped and how is T-DXd doing?",
      keywords: ["stop", "stopped", "discontinued", "progression", "tdxd", "t-dxd", "why"],
      answer: "1L Trastuzumab/Pertuzumab + Letrozole was discontinued on 12/01/2025 due to CNS (solitary 1.4 cm right cerebellar metastasis) and hepatic progression [1]. On 2L T-DXd, the liver lesion shrunk from 2.9 to 1.3 cm and CA 27.29 normalized to 29 U/mL [2].",
      citations: [
        { docId: "pm-doc-2l-start", quote: "1L Trastuzumab/Pertuzumab + Letrozole discontinued 12/01/2025 due to CNS and hepatic progression.", label: "Onc Note 12/2025" },
        { docId: "pm-doc-tdxd-fu", quote: "CA 27.29: 29 U/mL (NORMAL)", label: "Onc Note 08/2026" },
      ],
      highlightedEventIds: ["pm-tx-1l", "pm-tx-tdxd", "pm-dis-ct2"],
    },
    {
      id: "pm-qa-ild",
      promptLabel: "Any ILD or LVEF drop?",
      question: "Has she had T-DXd pneumonitis/ILD or LVEF decline?",
      keywords: ["ild", "pneumonitis", "lvef", "echo", "heart", "cardiac"],
      answer: "Yes — CT showed subtle asymptomatic Grade 1 ground-glass ILD in August 2026; T-DXd was held 21 days with full resolution [1]. LVEF drifted slightly from baseline 56% to 51%, asymptomatic and cleared by Cardiology [2].",
      citations: [
        { docId: "pm-doc-tdxd-fu", quote: "Suspected Grade 1 asymptomatic drug-related ILD: subtle patchy RML ground-glass opacity on CT; T-DXd held 21 days with complete resolution on follow-up CT.", label: "ILD Hold 08/2026" },
        { docId: "pm-doc-tdxd-fu", quote: "Repeat TTE (08/19/2026): LVEF 51% (down slightly from baseline 56%); asymptomatic, Cardiology cleared continued T-DXd.", label: "Echo 08/2026" },
      ],
      highlightedEventIds: ["pm-flag-ild", "pm-flag-lvef", "pm-clin-ild"],
    },
    {
      id: "pm-qa-cc",
      promptLabel: "Outside Community Care?",
      question: "What outside Community Care radiation did she receive?",
      keywords: ["community", "care", "outside", "srs", "brain", "radiation", "cerebellar"],
      answer: "She completed single-fraction stereotactic radiosurgery (SRS) at Bayview CyberKnife Center on 11/20/2025: 20 Gy in 1 fraction to the 1.4 cm right cerebellar metastasis without acute neurologic deficit [1].",
      citations: [
        { docId: "pm-doc-cc-srs", quote: "Delivered single-fraction stereotactic radiosurgery (SRS) to the 1.4 cm right cerebellar metastasis: 20 Gy in 1 fraction on 11/20/2025.", label: "CommCare SRS 11/2025" },
      ],
      highlightedEventIds: ["pm-tx-srs", "pm-flag-srs"],
    },
  ],
};

export const davidKowalskiChart: PatientChart = {
  snapshot: {
    id: "david-kowalski",
    name: "David Kowalski",
    age: 66,
    sex: "M",
    mrnLast4: "V-3318",
    vaSite: "VA Hines Hospital (Synthetic)",
    cancerType: "Metastatic Colorectal Cancer (mCRC)",
    shortCancerLabel: "mCRC · RAS WT",
    histology: "Sigmoid Adenocarcinoma (Left-sided)",
    dxDate: "2024-03-08",
    stage: "IV (Synchronous Liver Mets)",
    metastaticSites: ["Bilobar Liver Metastases"],
    currentLine: "2L: FOLFIRI + Panitumumab (C5)",
    ecog: 1,
    treatmentIntent: "Palliative",
    biomarkers: [
      {
        id: "dk-bm-ras",
        name: "KRAS/NRAS",
        result: "Wild-type",
        status: "actionable",
        date: "2024-03-14",
        assay: "VA NPOP NGS",
        evidence: { docId: "dk-doc-cc-surg", quote: "KRAS/NRAS (exons 2, 3, 4): Wild-type (eligible for anti-EGFR therapy)." },
      },
      {
        id: "dk-bm-braf",
        name: "BRAF",
        result: "V600E Neg",
        status: "negative",
        date: "2024-03-14",
        assay: "VA NPOP NGS",
        evidence: { docId: "dk-doc-cc-surg", quote: "BRAF V600E: Negative." },
      },
      {
        id: "dk-bm-msi",
        name: "MSI",
        result: "Stable (MSS)",
        status: "negative",
        date: "2024-03-14",
        assay: "IHC / NGS",
        evidence: { docId: "dk-doc-cc-surg", quote: "MMR/MSI: Proficient (pMMR) / MS-Stable (MSS)." },
      },
      {
        id: "dk-bm-her2",
        name: "HER2",
        result: "Negative (0)",
        status: "negative",
        date: "2024-03-14",
        assay: "IHC",
        evidence: { docId: "dk-doc-cc-surg", quote: "HER2: Negative (IHC 0)." },
      },
    ],
    safetyFlags: [
      {
        id: "dk-flag-neuro",
        label: "Gr2 Oxaliplatin Neuropathy",
        detail: "Cold dysesthesia & persistent numbness; Oxaliplatin stopped after C8.",
        severity: "warning",
        date: "2024-09-18",
        evidence: { docId: "dk-doc-oxali-stop", quote: "Oxaliplatin permanently stopped after Cycle 8 due to persistent Grade 2 sensory neuropathy." },
      },
      {
        id: "dk-flag-rash",
        label: "Gr2 EGFR Acneiform Rash",
        detail: "Panitumumab-related facial/chest rash; controlled on oral doxycycline.",
        severity: "warning",
        date: "2026-07-22",
        evidence: { docId: "dk-doc-2l-fu", quote: "Grade 2 panitumumab acneiform rash on face and chest; improved on oral doxycycline 100 mg BID + topical hydrocortisone." },
      },
      {
        id: "dk-flag-surg",
        label: "Outside Colectomy + Wedge",
        detail: "Lap sigmoid colectomy & liver wedge resection (03/2024, Community Care).",
        severity: "info",
        date: "2024-03-14",
        evidence: { docId: "dk-doc-cc-surg", quote: "Underwent laparoscopic sigmoid colectomy and segment 6 liver wedge resection on 03/08/2024." },
      },
    ],
  },
  timelineRange: { start: "2024-02-01", end: "2026-12-15" },
  documents: [
    {
      id: "dk-doc-cc-surg",
      docType: "outside_pdf",
      origin: "COMMUNITY_CARE",
      date: "2024-03-14",
      title: "OUTSIDE RECORD: COLECTOMY & NGS SUMMARY",
      author: "Dr. B. Novak, MD (Surgical Oncology)",
      facility: "Midwest Surgical Center (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL SURGICAL & PATHOLOGY SUMMARY ***
FACILITY: Midwest Surgical Center, Oak Lawn, IL
DATE: 03/14/2024
PATIENT: KOWALSKI, DAVID (66M) | SYNTHETIC | LAST4: V-3318

PROCEDURE:
Underwent laparoscopic sigmoid colectomy and segment 6 liver wedge resection on 03/08/2024. Margins negative; 2/18 lymph nodes positive. Additional unresectable bilobar liver lesions noted.

MOLECULAR PANEL:
- KRAS/NRAS (exons 2, 3, 4): Wild-type (eligible for anti-EGFR therapy).
- BRAF V600E: Negative.
- MMR/MSI: Proficient (pMMR) / MS-Stable (MSS).
- HER2: Negative (IHC 0).

LABS (03/14/2024):
- CEA: 64.0 ng/mL (H)
- ANC: 4.9 K/uL
- Platelets: 245 K/uL
/es/ B. Novak, MD`,
    },
    {
      id: "dk-doc-1l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2024-04-16",
      title: "VA ONCOLOGY — 1L FOLFOX + BEVACIZUMAB",
      author: "Dr. J. Wu, MD (Medical Oncology)",
      facility: "VA Hines Hospital",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY CONSULT
DATE: 04/16/2024
HISTORY: 66M US Marine Corps veteran, s/p outside sigmoid colectomy and liver wedge (03/2024). Unresectable residual hepatic mets. ECOG 1.

PLAN:
Initiate 1L FOLFOX + Bevacizumab q14 days (port placed, no baseline proteinuria or uncontrolled HTN).

LABS (04/16/2024):
- CEA: 58.2 ng/mL (H)
- ANC: 4.4 K/uL
- Platelets: 228 K/uL
/es/ J. Wu, MD`,
    },
    {
      id: "dk-doc-oxali-stop",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2024-09-18",
      title: "VA ONCOLOGY — OXALIPLATIN STOP & 5-FU/BEV MAINT",
      author: "Dr. J. Wu, MD (Medical Oncology)",
      facility: "VA Hines Hospital",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 09/18/2024
IMAGING (09/12/2024):
Hepatic target lesions decreased 42% (Partial Response).

TOXICITY:
Oxaliplatin permanently stopped after Cycle 8 due to persistent Grade 2 sensory neuropathy.
Continue 5-FU/LV + Bevacizumab maintenance q14 days.

LABS (09/18/2024):
- CEA: 9.4 ng/mL (H)
- ANC: 2.1 K/uL
- Platelets: 138 K/uL (L)
/es/ J. Wu, MD`,
    },
    {
      id: "dk-doc-ct-prog",
      docType: "radiology",
      origin: "VA_CPRS",
      date: "2026-04-08",
      title: "CT ABD/PELVIS — HEPATIC PROGRESSION",
      author: "Dr. L. Reyes, MD (Radiology)",
      facility: "VA Hines Hospital",
      rawText: `TITLE: CT CHEST/ABDOMEN/PELVIS WITH CONTRAST
DATE: 04/08/2026
FINDINGS:
Enlargement of segment 4 hepatic lesion (1.8 cm -> 3.4 cm) and 2 new segment 8 hepatic metastases.
IMPRESSION: Progressive hepatic disease on 5-FU + Bevacizumab maintenance.

LABS (04/08/2026):
- CEA: 41.6 ng/mL (H)
- ANC: 3.9 K/uL
- Platelets: 196 K/uL
/es/ L. Reyes, MD`,
    },
    {
      id: "dk-doc-2l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-04-28",
      title: "VA ONCOLOGY — START 2L FOLFIRI + PANITUMUMAB",
      author: "Dr. J. Wu, MD (Medical Oncology)",
      facility: "VA Hines Hospital",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY PROGRESS NOTE
DATE: 04/28/2026
PLAN:
1. 1L 5-FU + Bevacizumab discontinued 04/10/2026 due to hepatic progression.
2. Start 2L FOLFIRI + Panitumumab q14 days (left-sided RAS/BRAF wild-type).
3. Start prophylactic oral doxycycline + sunscreen for EGFR rash prophylaxis.

LABS (04/28/2026):
- CEA: 44.1 ng/mL (H)
- ANC: 3.7 K/uL
- Platelets: 190 K/uL
/es/ J. Wu, MD`,
    },
    {
      id: "dk-doc-2l-fu",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-07-22",
      title: "VA ONCOLOGY — 2L RESPONSE & EGFR RASH",
      author: "Dr. J. Wu, MD (Medical Oncology)",
      facility: "VA Hines Hospital",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 07/22/2026
IMAGING (07/18/2026):
Segment 4 liver lesion shrunk from 3.4 cm to 2.0 cm; segment 8 lesions regressed (Partial Response).

TOXICITY:
Grade 2 panitumumab acneiform rash on face and chest; improved on oral doxycycline 100 mg BID + topical hydrocortisone.

LABS (07/22/2026):
- CEA: 14.3 ng/mL (H)
- ANC: 1.7 K/uL
- Platelets: 174 K/uL
/es/ J. Wu, MD`,
    },
  ],
  treatments: [
    {
      id: "dk-tx-surg",
      category: "surgery",
      regimenName: "Lap Sigmoid Colectomy + Liver Wedge",
      shortLabel: "Colectomy + Wedge",
      origin: "COMMUNITY_CARE",
      startDate: "2024-03-08",
      endDate: "2024-03-08",
      status: "completed",
      doseModifications: [],
      evidence: { docId: "dk-doc-cc-surg", quote: "Underwent laparoscopic sigmoid colectomy and segment 6 liver wedge resection on 03/08/2024." },
    },
    {
      id: "dk-tx-1l",
      category: "systemic",
      regimenName: "1L: FOLFOX + Bevacizumab → 5-FU/Bev Maint",
      shortLabel: "1L FOLFOX/Bev",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2024-04-16",
      endDate: "2026-04-10",
      status: "discontinued",
      cyclesOrFractions: "8 FOLFOX + maint",
      stopReason: "Hepatic progression (2 new seg 8 mets)",
      doseModifications: [
        {
          id: "dk-mod-oxali",
          date: "2024-09-18",
          change: "Oxaliplatin stopped after C8",
          reason: "Persistent Grade 2 sensory neuropathy",
          evidence: { docId: "dk-doc-oxali-stop", quote: "Oxaliplatin permanently stopped after Cycle 8 due to persistent Grade 2 sensory neuropathy." },
        },
      ],
      evidence: { docId: "dk-doc-1l-start", quote: "Initiate 1L FOLFOX + Bevacizumab q14 days" },
    },
    {
      id: "dk-tx-2l",
      category: "systemic",
      regimenName: "2L: FOLFIRI + Panitumumab",
      shortLabel: "2L FOLFIRI+Pani",
      lineOfTherapy: "2L",
      origin: "VA_CPRS",
      startDate: "2026-04-28",
      endDate: null,
      status: "active",
      cyclesOrFractions: "C5 ongoing",
      doseModifications: [],
      evidence: { docId: "dk-doc-2l-start", quote: "Start 2L FOLFIRI + Panitumumab q14 days (left-sided RAS/BRAF wild-type)." },
    },
  ],
  labSeries: [
    {
      id: "dk-lab-cea",
      metric: "CEA",
      unit: "ng/mL",
      referenceHigh: 5.0,
      isPrimaryMarker: true,
      points: [
        { id: "dk-cea-1", date: "2024-03-14", value: 64.0, flag: "H", evidence: { docId: "dk-doc-cc-surg", quote: "CEA: 64.0 ng/mL (H)" } },
        { id: "dk-cea-2", date: "2024-04-16", value: 58.2, flag: "H", evidence: { docId: "dk-doc-1l-start", quote: "CEA: 58.2 ng/mL (H)" } },
        { id: "dk-cea-3", date: "2024-09-18", value: 9.4, flag: "H", note: "1L PR", evidence: { docId: "dk-doc-oxali-stop", quote: "CEA: 9.4 ng/mL (H)" } },
        { id: "dk-cea-4", date: "2026-04-08", value: 41.6, flag: "H", note: "Hepatic prog", evidence: { docId: "dk-doc-ct-prog", quote: "CEA: 41.6 ng/mL (H)" } },
        { id: "dk-cea-5", date: "2026-04-28", value: 44.1, flag: "H", evidence: { docId: "dk-doc-2l-start", quote: "CEA: 44.1 ng/mL (H)" } },
        { id: "dk-cea-6", date: "2026-07-22", value: 14.3, flag: "H", note: "2L response", evidence: { docId: "dk-doc-2l-fu", quote: "CEA: 14.3 ng/mL (H)" } },
      ],
    },
    {
      id: "dk-lab-anc",
      metric: "ANC",
      unit: "K/uL",
      referenceLow: 1.5,
      isPrimaryMarker: false,
      points: [
        { id: "dk-anc-1", date: "2024-03-14", value: 4.9, flag: "NORMAL", evidence: { docId: "dk-doc-cc-surg", quote: "ANC: 4.9 K/uL" } },
        { id: "dk-anc-2", date: "2024-04-16", value: 4.4, flag: "NORMAL", evidence: { docId: "dk-doc-1l-start", quote: "ANC: 4.4 K/uL" } },
        { id: "dk-anc-3", date: "2024-09-18", value: 2.1, flag: "NORMAL", evidence: { docId: "dk-doc-oxali-stop", quote: "ANC: 2.1 K/uL" } },
        { id: "dk-anc-4", date: "2026-04-08", value: 3.9, flag: "NORMAL", evidence: { docId: "dk-doc-ct-prog", quote: "ANC: 3.9 K/uL" } },
        { id: "dk-anc-5", date: "2026-07-22", value: 1.7, flag: "NORMAL", evidence: { docId: "dk-doc-2l-fu", quote: "ANC: 1.7 K/uL" } },
      ],
    },
    {
      id: "dk-lab-plt",
      metric: "Platelets",
      unit: "K/uL",
      referenceLow: 150,
      isPrimaryMarker: false,
      points: [
        { id: "dk-plt-1", date: "2024-03-14", value: 245, flag: "NORMAL", evidence: { docId: "dk-doc-cc-surg", quote: "Platelets: 245 K/uL" } },
        { id: "dk-plt-2", date: "2024-04-16", value: 228, flag: "NORMAL", evidence: { docId: "dk-doc-1l-start", quote: "Platelets: 228 K/uL" } },
        { id: "dk-plt-3", date: "2024-09-18", value: 138, flag: "L", evidence: { docId: "dk-doc-oxali-stop", quote: "Platelets: 138 K/uL (L)" } },
        { id: "dk-plt-4", date: "2026-04-08", value: 196, flag: "NORMAL", evidence: { docId: "dk-doc-ct-prog", quote: "Platelets: 196 K/uL" } },
        { id: "dk-plt-5", date: "2026-07-22", value: 174, flag: "NORMAL", evidence: { docId: "dk-doc-2l-fu", quote: "Platelets: 174 K/uL" } },
      ],
    },
  ],
  diseaseEvents: [
    {
      id: "dk-dis-surg",
      type: "pathology",
      modality: "Resection/NGS",
      date: "2024-03-14",
      origin: "COMMUNITY_CARE",
      response: "baseline",
      oneLineImpression: "KRAS/NRAS WT, BRAF neg, MSS, HER2 neg",
      evidence: { docId: "dk-doc-cc-surg", quote: "KRAS/NRAS (exons 2, 3, 4): Wild-type (eligible for anti-EGFR therapy)." },
    },
    {
      id: "dk-dis-ct1",
      type: "imaging",
      modality: "CT Abd/Pelvis",
      date: "2024-09-12",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Liver lesions -42% (Partial Response on FOLFOX/Bev)",
      evidence: { docId: "dk-doc-oxali-stop", quote: "Hepatic target lesions decreased 42% (Partial Response)." },
    },
    {
      id: "dk-dis-ct2",
      type: "imaging",
      modality: "CT Abd/Pelvis",
      date: "2026-04-08",
      origin: "VA_CPRS",
      response: "progression",
      oneLineImpression: "Seg 4 liver 1.8 → 3.4 cm + 2 new seg 8 mets",
      evidence: { docId: "dk-doc-ct-prog", quote: "Enlargement of segment 4 hepatic lesion (1.8 cm -> 3.4 cm) and 2 new segment 8 hepatic metastases." },
    },
    {
      id: "dk-dis-ct3",
      type: "imaging",
      modality: "CT Abd/Pelvis",
      date: "2026-07-18",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Seg 4 shrunk 3.4 → 2.0 cm (PR on FOLFIRI+Pani)",
      evidence: { docId: "dk-doc-2l-fu", quote: "Segment 4 liver lesion shrunk from 3.4 cm to 2.0 cm; segment 8 lesions regressed (Partial Response)." },
    },
  ],
  clinicalEvents: [
    {
      id: "dk-clin-neuro",
      type: "toxicity",
      date: "2024-09-18",
      origin: "VA_CPRS",
      label: "Gr2 Neuropathy",
      ctcaeGrade: 2,
      intervention: "Oxaliplatin stopped after C8; continued 5-FU/Bev",
      evidence: { docId: "dk-doc-oxali-stop", quote: "Oxaliplatin permanently stopped after Cycle 8 due to persistent Grade 2 sensory neuropathy." },
    },
    {
      id: "dk-clin-rash",
      type: "toxicity",
      date: "2026-07-22",
      origin: "VA_CPRS",
      label: "Gr2 Acneiform Rash",
      ctcaeGrade: 2,
      intervention: "Doxycycline 100 mg BID + topical hydrocortisone",
      evidence: { docId: "dk-doc-2l-fu", quote: "Grade 2 panitumumab acneiform rash on face and chest; improved on oral doxycycline 100 mg BID + topical hydrocortisone." },
    },
  ],
  quickPrompts: [
    {
      id: "dk-qa-oxali",
      promptLabel: "Why was oxaliplatin stopped?",
      question: "Why was oxaliplatin stopped during 1L FOLFOX?",
      keywords: ["oxaliplatin", "stop", "stopped", "folfox", "neuropathy"],
      answer: "Oxaliplatin was permanently stopped after Cycle 8 due to persistent Grade 2 sensory neuropathy; he continued 5-FU/LV + Bevacizumab maintenance until hepatic progression in April 2026 [1].",
      citations: [{ docId: "dk-doc-oxali-stop", quote: "Oxaliplatin permanently stopped after Cycle 8 due to persistent Grade 2 sensory neuropathy.", label: "Onc Note 09/2024" }],
      highlightedEventIds: ["dk-flag-neuro", "dk-clin-neuro", "dk-tx-1l"],
    },
    {
      id: "dk-qa-egfr",
      promptLabel: "Why is he on panitumumab?",
      question: "What biomarkers make him eligible for panitumumab?",
      keywords: ["panitumumab", "egfr", "ras", "kras", "braf", "msi", "biomarker"],
      answer: "He has left-sided sigmoid adenocarcinoma that is KRAS/NRAS wild-type [1], BRAF V600E negative, and MSS — making him eligible for anti-EGFR therapy (panitumumab) with FOLFIRI in 2L.",
      citations: [{ docId: "dk-doc-cc-surg", quote: "KRAS/NRAS (exons 2, 3, 4): Wild-type (eligible for anti-EGFR therapy).", label: "Outside NGS 03/2024" }],
      highlightedEventIds: ["dk-bm-ras", "dk-bm-braf", "dk-tx-2l"],
    },
    {
      id: "dk-qa-cc",
      promptLabel: "Outside surgical records",
      question: "Summarize his outside Community Care surgery.",
      keywords: ["community", "care", "outside", "surgery", "colectomy", "wedge"],
      answer: "At Midwest Surgical Center (03/08/2024), he underwent laparoscopic sigmoid colectomy and segment 6 liver wedge resection (negative margins, 2/18 nodes positive) with unresectable bilobar liver mets remaining [1].",
      citations: [{ docId: "dk-doc-cc-surg", quote: "Underwent laparoscopic sigmoid colectomy and segment 6 liver wedge resection on 03/08/2024.", label: "CommCare Surg 03/2024" }],
      highlightedEventIds: ["dk-tx-surg", "dk-flag-surg"],
    },
  ],
};

export const raymondCarterChart: PatientChart = {
  snapshot: {
    id: "raymond-carter",
    name: "Raymond Carter",
    age: 64,
    sex: "M",
    mrnLast4: "V-5582",
    vaSite: "VA Houston HCS (Synthetic)",
    cancerType: "Hepatocellular Carcinoma (BCLC-C)",
    shortCancerLabel: "HCC · Child-Pugh A",
    histology: "HCC (Cured HCV Cirrhosis)",
    dxDate: "2024-05-06",
    stage: "BCLC-C (Multifocal + Portal Vein)",
    metastaticSites: ["Multifocal Liver", "Segmental Portal Vein Invasion"],
    currentLine: "2L: Lenvatinib 8 mg daily (reduced)",
    ecog: 1,
    treatmentIntent: "Palliative",
    biomarkers: [
      {
        id: "rc-bm-cp",
        name: "Child-Pugh",
        result: "Class A (5 pts)",
        status: "info",
        date: "2024-05-06",
        assay: "Clinical Score",
        evidence: { docId: "rc-doc-1l-start", quote: "Liver function: Child-Pugh A (5 points), albumin 3.8 g/dL, no ascites or encephalopathy." },
      },
      {
        id: "rc-bm-hcv",
        name: "HCV RNA",
        result: "Undetectable (SVR)",
        status: "negative",
        date: "2024-05-06",
        assay: "PCR",
        evidence: { docId: "rc-doc-1l-start", quote: "HCV RNA: Undetectable (prior SVR12 post-DAA cure)." },
      },
      {
        id: "rc-bm-afp",
        name: "AFP",
        result: "Elevated (Peak 812)",
        status: "positive",
        date: "2025-11-18",
        assay: "Serum",
        evidence: { docId: "rc-doc-mri-prog", quote: "AFP: 812 ng/mL (H)" },
      },
    ],
    safetyFlags: [
      {
        id: "rc-flag-varices",
        label: "Small Esophageal Varices",
        detail: "Pre-Bevacizumab EGD showed Grade 1 non-bleeding varices (carvedilol started).",
        severity: "warning",
        date: "2024-11-14",
        evidence: { docId: "rc-doc-1l-start", quote: "Baseline EGD (11/14/2024): Grade 1 small esophageal varices without high-risk stigmata; started carvedilol." },
      },
      {
        id: "rc-flag-hfs",
        label: "Lenvatinib 12 → 8 mg",
        detail: "Reduced for Grade 2 hand-foot syndrome & HTN (05/2026).",
        severity: "warning",
        date: "2026-05-12",
        evidence: { docId: "rc-doc-2l-fu", quote: "Lenvatinib reduced from 12 mg daily to 8 mg daily due to Grade 2 hand-foot skin reaction and blood pressure elevation (158/94)." },
      },
      {
        id: "rc-flag-y90",
        label: "Outside Y-90 TARE (06/2024)",
        detail: "Right lobe radioembolization via Community Care Interventional Radiology.",
        severity: "info",
        date: "2024-06-21",
        evidence: { docId: "rc-doc-cc-y90", quote: "Completed Y-90 transarterial radioembolization (TARE) to right hepatic lobe (segments 7/8) on 06/18/2024." },
      },
    ],
  },
  timelineRange: { start: "2024-04-01", end: "2026-12-15" },
  documents: [
    {
      id: "rc-doc-cc-y90",
      docType: "outside_pdf",
      origin: "COMMUNITY_CARE",
      date: "2024-06-21",
      title: "OUTSIDE RECORD: Y-90 TARE RADIOEMBOLIZATION",
      author: "Dr. R. Desai, MD (Interventional Radiology)",
      facility: "Gulf Coast Vascular & Liver Center (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL IR PROCEDURE PDF ***
FACILITY: Gulf Coast Vascular & Liver Center, Houston, TX
DATE: 06/21/2024
PATIENT: CARTER, RAYMOND (64M) | SYNTHETIC | LAST4: V-5582

PROCEDURE:
Completed Y-90 transarterial radioembolization (TARE) to right hepatic lobe (segments 7/8) on 06/18/2024.
Treated 4.9 cm LI-RADS 5 HCC mass; tolerated well with mild post-embolization fatigue.

LABS (06/21/2024):
- AFP: 420 ng/mL (H)
- Total Bilirubin: 1.0 mg/dL
- Platelets: 118 K/uL (L)
/es/ R. Desai, MD`,
    },
    {
      id: "rc-doc-1l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2024-11-26",
      title: "VA ONCOLOGY — 1L ATEZOLIZUMAB + BEVACIZUMAB",
      author: "Dr. V. Reddy, MD (Medical Oncology)",
      facility: "VA Houston HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY CONSULT
DATE: 11/26/2024
HISTORY: 64M US Army veteran, HCV cirrhosis cured 2020, s/p outside Y-90 TARE (06/2024). New multifocal bilobar HCC lesions + segmental portal vein thrombus.
- Liver function: Child-Pugh A (5 points), albumin 3.8 g/dL, no ascites or encephalopathy.
- HCV RNA: Undetectable (prior SVR12 post-DAA cure).
- Baseline EGD (11/14/2024): Grade 1 small esophageal varices without high-risk stigmata; started carvedilol.

PLAN: Start 1L Atezolizumab 1200 mg + Bevacizumab 15 mg/kg IV q21 days.

LABS (11/26/2024):
- AFP: 590 ng/mL (H)
- Total Bilirubin: 1.1 mg/dL
- Platelets: 112 K/uL (L)
/es/ V. Reddy, MD`,
    },
    {
      id: "rc-doc-1l-resp",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2025-04-08",
      title: "VA ONCOLOGY — RESPONSE & BEV PROTEINURIA HOLD",
      author: "Dr. V. Reddy, MD (Medical Oncology)",
      facility: "VA Houston HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 04/08/2025
IMAGING (04/04/2025): mRECIST Partial Response with decreased arterial enhancement across hepatic lesions.
TOXICITY: Grade 2 hypertension and proteinuria (UPCR 2.2) — Bevacizumab held 1 cycle while optimizing amlodipine; resumed once UPCR < 1.5.

LABS (04/08/2025):
- AFP: 185 ng/mL (H)
- Total Bilirubin: 1.2 mg/dL
- Platelets: 108 K/uL (L)
/es/ V. Reddy, MD`,
    },
    {
      id: "rc-doc-mri-prog",
      docType: "radiology",
      origin: "VA_CPRS",
      date: "2025-11-18",
      title: "MRI LIVER — PROGRESSION ON ATEZO/BEV",
      author: "Dr. F. Hayes, MD (Radiology)",
      facility: "VA Houston HCS",
      rawText: `TITLE: MRI ABDOMEN LIVER PROTOCOL
DATE: 11/18/2025
IMPRESSION: Progressive multifocal HCC with new segment 4 arterial-enhancing lesion (2.8 cm) and rising AFP.

LABS (11/18/2025):
- AFP: 812 ng/mL (H)
- Total Bilirubin: 1.3 mg/dL (H)
- Platelets: 102 K/uL (L)
/es/ F. Hayes, MD`,
    },
    {
      id: "rc-doc-2l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2025-12-09",
      title: "VA ONCOLOGY — START 2L LENVATINIB",
      author: "Dr. V. Reddy, MD (Medical Oncology)",
      facility: "VA Houston HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY PROGRESS NOTE
DATE: 12/09/2025
PLAN:
1. 1L Atezolizumab + Bevacizumab discontinued 11/25/2025 due to hepatic progression (AFP 812).
2. Start 2L Lenvatinib 12 mg PO daily (weight > 60 kg, Child-Pugh A).

LABS (12/09/2025):
- AFP: 790 ng/mL (H)
- Total Bilirubin: 1.2 mg/dL
- Platelets: 105 K/uL (L)
/es/ V. Reddy, MD`,
    },
    {
      id: "rc-doc-2l-fu",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-05-12",
      title: "VA ONCOLOGY — LENVATINIB REDUCED TO 8 MG",
      author: "Dr. V. Reddy, MD (Medical Oncology)",
      facility: "VA Houston HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 05/12/2026
IMAGING (05/08/2026): Stable disease with reduced enhancement in segment 4 lesion.
TOXICITY: Lenvatinib reduced from 12 mg daily to 8 mg daily due to Grade 2 hand-foot skin reaction and blood pressure elevation (158/94).

LABS (05/12/2026):
- AFP: 265 ng/mL (H)
- Total Bilirubin: 1.1 mg/dL
- Platelets: 110 K/uL (L)
/es/ V. Reddy, MD`,
    },
  ],
  treatments: [
    {
      id: "rc-tx-y90",
      category: "radiation",
      regimenName: "Y-90 TARE Radioembolization (Seg 7/8)",
      shortLabel: "Y-90 TARE",
      origin: "COMMUNITY_CARE",
      startDate: "2024-06-18",
      endDate: "2024-06-18",
      status: "completed",
      doseModifications: [],
      evidence: { docId: "rc-doc-cc-y90", quote: "Completed Y-90 transarterial radioembolization (TARE) to right hepatic lobe (segments 7/8) on 06/18/2024." },
    },
    {
      id: "rc-tx-1l",
      category: "systemic",
      regimenName: "1L: Atezolizumab + Bevacizumab",
      shortLabel: "1L Atezo/Bev",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2024-11-26",
      endDate: "2025-11-25",
      status: "discontinued",
      stopReason: "Multifocal hepatic progression (AFP 812)",
      doseModifications: [
        {
          id: "rc-mod-bev",
          date: "2025-04-08",
          change: "Bev held 1 cycle",
          reason: "Gr2 HTN + proteinuria (UPCR 2.2)",
          evidence: { docId: "rc-doc-1l-resp", quote: "Bevacizumab held 1 cycle while optimizing amlodipine; resumed once UPCR < 1.5." },
        },
      ],
      evidence: { docId: "rc-doc-1l-start", quote: "Start 1L Atezolizumab 1200 mg + Bevacizumab 15 mg/kg IV q21 days." },
    },
    {
      id: "rc-tx-2l",
      category: "systemic",
      regimenName: "2L: Lenvatinib (oral TKI)",
      shortLabel: "2L Lenvatinib",
      lineOfTherapy: "2L",
      origin: "VA_CPRS",
      startDate: "2025-12-09",
      endDate: null,
      status: "active",
      cyclesOrFractions: "8 mg daily",
      doseModifications: [
        {
          id: "rc-mod-lenv",
          date: "2026-05-12",
          change: "Reduced 12 → 8 mg daily",
          reason: "Gr2 hand-foot syndrome & HTN",
          evidence: { docId: "rc-doc-2l-fu", quote: "Lenvatinib reduced from 12 mg daily to 8 mg daily due to Grade 2 hand-foot skin reaction and blood pressure elevation (158/94)." },
        },
      ],
      evidence: { docId: "rc-doc-2l-start", quote: "Start 2L Lenvatinib 12 mg PO daily (weight > 60 kg, Child-Pugh A)." },
    },
  ],
  labSeries: [
    {
      id: "rc-lab-afp",
      metric: "AFP",
      unit: "ng/mL",
      referenceHigh: 10,
      isPrimaryMarker: true,
      points: [
        { id: "rc-afp-1", date: "2024-06-21", value: 420, flag: "H", evidence: { docId: "rc-doc-cc-y90", quote: "AFP: 420 ng/mL (H)" } },
        { id: "rc-afp-2", date: "2024-11-26", value: 590, flag: "H", evidence: { docId: "rc-doc-1l-start", quote: "AFP: 590 ng/mL (H)" } },
        { id: "rc-afp-3", date: "2025-04-08", value: 185, flag: "H", note: "Atezo/Bev PR", evidence: { docId: "rc-doc-1l-resp", quote: "AFP: 185 ng/mL (H)" } },
        { id: "rc-afp-4", date: "2025-11-18", value: 812, flag: "H", note: "Progression peak", evidence: { docId: "rc-doc-mri-prog", quote: "AFP: 812 ng/mL (H)" } },
        { id: "rc-afp-5", date: "2025-12-09", value: 790, flag: "H", evidence: { docId: "rc-doc-2l-start", quote: "AFP: 790 ng/mL (H)" } },
        { id: "rc-afp-6", date: "2026-05-12", value: 265, flag: "H", note: "Falling on Lenvatinib", evidence: { docId: "rc-doc-2l-fu", quote: "AFP: 265 ng/mL (H)" } },
      ],
    },
    {
      id: "rc-lab-bili",
      metric: "Total Bilirubin",
      unit: "mg/dL",
      referenceHigh: 1.2,
      isPrimaryMarker: false,
      points: [
        { id: "rc-bili-1", date: "2024-06-21", value: 1.0, flag: "NORMAL", evidence: { docId: "rc-doc-cc-y90", quote: "Total Bilirubin: 1.0 mg/dL" } },
        { id: "rc-bili-2", date: "2024-11-26", value: 1.1, flag: "NORMAL", evidence: { docId: "rc-doc-1l-start", quote: "Total Bilirubin: 1.1 mg/dL" } },
        { id: "rc-bili-3", date: "2025-04-08", value: 1.2, flag: "NORMAL", evidence: { docId: "rc-doc-1l-resp", quote: "Total Bilirubin: 1.2 mg/dL" } },
        { id: "rc-bili-4", date: "2025-11-18", value: 1.3, flag: "H", evidence: { docId: "rc-doc-mri-prog", quote: "Total Bilirubin: 1.3 mg/dL (H)" } },
        { id: "rc-bili-5", date: "2026-05-12", value: 1.1, flag: "NORMAL", evidence: { docId: "rc-doc-2l-fu", quote: "Total Bilirubin: 1.1 mg/dL" } },
      ],
    },
    {
      id: "rc-lab-plt",
      metric: "Platelets",
      unit: "K/uL",
      referenceLow: 150,
      isPrimaryMarker: false,
      points: [
        { id: "rc-plt-1", date: "2024-06-21", value: 118, flag: "L", evidence: { docId: "rc-doc-cc-y90", quote: "Platelets: 118 K/uL (L)" } },
        { id: "rc-plt-2", date: "2024-11-26", value: 112, flag: "L", evidence: { docId: "rc-doc-1l-start", quote: "Platelets: 112 K/uL (L)" } },
        { id: "rc-plt-3", date: "2025-04-08", value: 108, flag: "L", evidence: { docId: "rc-doc-1l-resp", quote: "Platelets: 108 K/uL (L)" } },
        { id: "rc-plt-4", date: "2025-11-18", value: 102, flag: "L", evidence: { docId: "rc-doc-mri-prog", quote: "Platelets: 102 K/uL (L)" } },
        { id: "rc-plt-5", date: "2026-05-12", value: 110, flag: "L", evidence: { docId: "rc-doc-2l-fu", quote: "Platelets: 110 K/uL (L)" } },
      ],
    },
  ],
  diseaseEvents: [
    {
      id: "rc-dis-y90",
      type: "imaging",
      modality: "Y-90 IR",
      date: "2024-06-18",
      origin: "COMMUNITY_CARE",
      response: "baseline",
      oneLineImpression: "4.9 cm LI-RADS 5 mass treated with right lobe Y-90",
      evidence: { docId: "rc-doc-cc-y90", quote: "Treated 4.9 cm LI-RADS 5 HCC mass; tolerated well with mild post-embolization fatigue." },
    },
    {
      id: "rc-dis-mri1",
      type: "imaging",
      modality: "MRI Liver",
      date: "2025-04-04",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "mRECIST Partial Response on Atezo/Bev",
      evidence: { docId: "rc-doc-1l-resp", quote: "mRECIST Partial Response with decreased arterial enhancement across hepatic lesions." },
    },
    {
      id: "rc-dis-mri2",
      type: "imaging",
      modality: "MRI Liver",
      date: "2025-11-18",
      origin: "VA_CPRS",
      response: "progression",
      oneLineImpression: "New 2.8 cm seg 4 lesion; AFP jumped to 812",
      evidence: { docId: "rc-doc-mri-prog", quote: "Progressive multifocal HCC with new segment 4 arterial-enhancing lesion (2.8 cm) and rising AFP." },
    },
    {
      id: "rc-dis-mri3",
      type: "imaging",
      modality: "MRI Liver",
      date: "2026-05-08",
      origin: "VA_CPRS",
      response: "stable",
      oneLineImpression: "Stable disease on Lenvatinib (AFP 812 → 265)",
      evidence: { docId: "rc-doc-2l-fu", quote: "Stable disease with reduced enhancement in segment 4 lesion." },
    },
  ],
  clinicalEvents: [
    {
      id: "rc-clin-prot",
      type: "toxicity",
      date: "2025-04-08",
      origin: "VA_CPRS",
      label: "Gr2 HTN / Proteinuria",
      ctcaeGrade: 2,
      intervention: "Bev held 1 cycle; optimized amlodipine",
      evidence: { docId: "rc-doc-1l-resp", quote: "Grade 2 hypertension and proteinuria (UPCR 2.2) — Bevacizumab held 1 cycle while optimizing amlodipine; resumed once UPCR < 1.5." },
    },
    {
      id: "rc-clin-hfs",
      type: "toxicity",
      date: "2026-05-12",
      origin: "VA_CPRS",
      label: "Gr2 Hand-Foot / HTN",
      ctcaeGrade: 2,
      intervention: "Lenvatinib reduced 12 → 8 mg daily",
      evidence: { docId: "rc-doc-2l-fu", quote: "Lenvatinib reduced from 12 mg daily to 8 mg daily due to Grade 2 hand-foot skin reaction and blood pressure elevation (158/94)." },
    },
  ],
  quickPrompts: [
    {
      id: "rc-qa-stop",
      promptLabel: "Why was Atezo/Bev stopped?",
      question: "Why was Atezolizumab + Bevacizumab discontinued?",
      keywords: ["stop", "stopped", "discontinued", "atezo", "bev", "bevacizumab", "why"],
      answer: "1L Atezolizumab + Bevacizumab was stopped on 11/25/2025 due to multifocal hepatic progression (new 2.8 cm segment 4 lesion, AFP 812) [1]. He transitioned to 2L Lenvatinib, later reduced to 8 mg for Grade 2 hand-foot syndrome/HTN [2].",
      citations: [
        { docId: "rc-doc-2l-start", quote: "1L Atezolizumab + Bevacizumab discontinued 11/25/2025 due to hepatic progression (AFP 812).", label: "Onc Note 12/2025" },
        { docId: "rc-doc-2l-fu", quote: "Lenvatinib reduced from 12 mg daily to 8 mg daily due to Grade 2 hand-foot skin reaction and blood pressure elevation (158/94).", label: "Onc Note 05/2026" },
      ],
      highlightedEventIds: ["rc-tx-1l", "rc-tx-2l", "rc-clin-hfs"],
    },
    {
      id: "rc-qa-varices",
      promptLabel: "Varices / EGD status?",
      question: "Did he have a baseline EGD for esophageal varices?",
      keywords: ["varices", "egd", "bleeding", "cirrhosis", "child", "pugh"],
      answer: "Yes — pre-Bevacizumab EGD on 11/14/2024 showed Grade 1 small esophageal varices without high-risk stigmata; carvedilol was started [1]. Baseline liver reserve was Child-Pugh A5.",
      citations: [{ docId: "rc-doc-1l-start", quote: "Baseline EGD (11/14/2024): Grade 1 small esophageal varices without high-risk stigmata; started carvedilol.", label: "EGD 11/2024" }],
      highlightedEventIds: ["rc-flag-varices", "rc-bm-cp"],
    },
    {
      id: "rc-qa-cc",
      promptLabel: "Outside Y-90 procedure?",
      question: "Summarize his outside Community Care Y-90 procedure.",
      keywords: ["community", "care", "outside", "y90", "y-90", "tare", "radioembolization"],
      answer: "He completed Y-90 TARE to the right hepatic lobe (segments 7/8, 4.9 cm LI-RADS 5 mass) on 06/18/2024 at Gulf Coast Vascular & Liver Center with only mild fatigue [1].",
      citations: [{ docId: "rc-doc-cc-y90", quote: "Completed Y-90 transarterial radioembolization (TARE) to right hepatic lobe (segments 7/8) on 06/18/2024.", label: "CommCare Y-90 06/2024" }],
      highlightedEventIds: ["rc-tx-y90", "rc-flag-y90"],
    },
  ],
};
