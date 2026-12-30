import type { PatientChart } from "@/types/oncology";

export const jamesMillerChart: PatientChart = {
  snapshot: {
    id: "james-miller",
    name: "James Miller",
    age: 72,
    sex: "M",
    mrnLast4: "V-7319",
    vaSite: "VA Ann Arbor HCS (Synthetic)",
    cancerType: "Metastatic Castration-Resistant Prostate Cancer",
    shortCancerLabel: "mCRPC (BRCA2+)",
    histology: "Prostatic Adenocarcinoma (Gleason 4+5=9)",
    dxDate: "2024-07-10",
    stage: "IVB (mCRPC)",
    metastaticSites: ["L3, R Iliac Wing, 7th Rib", "L5 & L Femoral Shaft (01/2026)"],
    currentLine: "2L mCRPC: Olaparib 250 mg BID + Leuprolide",
    ecog: 1,
    treatmentIntent: "Palliative",
    biomarkers: [
      {
        id: "jm-bm-brca2",
        name: "BRCA2",
        result: "Pathogenic (p.S1982fs)",
        status: "actionable",
        date: "2025-11-12",
        assay: "FoundationOne Liquid CDx",
        evidence: {
          docId: "jm-doc-ngs",
          quote: "BRCA2 c.5946delT (p.S1982fs) — PATHOGENIC (ctDNA VAF 11.2%).",
          label: "BRCA2+",
        },
      },
      {
        id: "jm-bm-msi",
        name: "MSI",
        result: "Stable (MSS)",
        status: "negative",
        date: "2025-11-12",
        assay: "FoundationOne Liquid CDx",
        evidence: {
          docId: "jm-doc-ngs",
          quote: "Microsatellite status: MS-Stable (MSS).",
          label: "MSI status",
        },
      },
      {
        id: "jm-bm-tmb",
        name: "TMB",
        result: "3 mut/Mb (Low)",
        status: "info",
        date: "2025-11-12",
        assay: "FoundationOne Liquid CDx",
        evidence: {
          docId: "jm-doc-ngs",
          quote: "Tumor Mutational Burden: 3 mut/Mb (Low).",
          label: "TMB",
        },
      },
    ],
    safetyFlags: [
      {
        id: "jm-flag-anemia",
        label: "Prior Gr3 Anemia (Hgb 7.6)",
        detail: "Olaparib-related; transfused 1u PRBC 06/2026, reduced 300 → 250 mg BID.",
        severity: "critical",
        date: "2026-06-18",
        evidence: {
          docId: "jm-doc-ed-anemia",
          quote:
            "Grade 3 anemia attributed to olaparib (Hgb 7.6 g/dL). Transfused 1 unit PRBC; olaparib held for 14 days then resumed at reduced dose of 250 mg BID.",
          label: "Gr3 anemia",
        },
      },
      {
        id: "jm-flag-cardiac",
        label: "Baseline LVEF 48% + PAF",
        detail: "Paroxysmal atrial fibrillation on metoprolol + apixaban.",
        severity: "warning",
        date: "2024-07-12",
        evidence: {
          docId: "jm-doc-echo",
          quote:
            "LVEF 48% (mildly reduced); paroxysmal atrial fibrillation rate-controlled on metoprolol succinate and anticoagulated with apixaban.",
          label: "LVEF 48% / PAF",
        },
      },
      {
        id: "jm-flag-ckd",
        label: "CKD Stage 3a (Cr ~1.5)",
        detail: "Baseline Cr 1.45 mg/dL, eGFR 48; monitor renal dosing.",
        severity: "warning",
        date: "2024-07-10",
        evidence: {
          docId: "jm-doc-onc-init",
          quote: "Baseline CKD Stage 3a: Creatinine: 1.45 mg/dL (eGFR 48 mL/min/1.73m2).",
          label: "CKD 3a",
        },
      },
      {
        id: "jm-flag-ebrt",
        label: "Outside Pelvic EBRT",
        detail: "68 Gy in 34 fx (Great Lakes Radiation Oncology, 01–03/2024).",
        severity: "info",
        date: "2024-03-22",
        evidence: {
          docId: "jm-doc-cc-ebrt",
          quote:
            "Completed salvage external beam radiation therapy (EBRT) to the prostate bed and pelvic lymph nodes: 68 Gy in 34 fractions (01/29/2024 to 03/19/2024).",
          label: "Outside EBRT",
        },
      },
    ],
  },
  timelineRange: {
    start: "2024-01-15",
    end: "2026-12-15",
  },
  documents: [
    {
      id: "jm-doc-cc-ebrt",
      docType: "radiation_summary",
      origin: "COMMUNITY_CARE",
      date: "2024-03-22",
      title: "OUTSIDE RECORD: SALVAGE PELVIC EBRT SUMMARY",
      author: "Dr. D. Kowalski, MD (Radiation Oncology)",
      facility: "Great Lakes Radiation Oncology (Community Care)",
      rawText: `*** VA COMMUNITY CARE — SCANNED EXTERNAL RECORD ***
FACILITY: Great Lakes Radiation Oncology, Ann Arbor, MI
DATE: 03/22/2024
PATIENT: MILLER, JAMES (72M) | SYNTHETIC RECORD | LAST4: V-7319

DIAGNOSIS: Biochemical recurrence following prior radical prostatectomy (Gleason 4+5=9).
TREATMENT:
Completed salvage external beam radiation therapy (EBRT) to the prostate bed and pelvic lymph nodes: 68 Gy in 34 fractions (01/29/2024 to 03/19/2024).

ACUTE TOXICITY:
Mild Grade 1 radiation proctitis (intermittent loose stools, no rectal bleeding), managed conservatively with hydrocortisone suppositories and loperamide.

LABS (03/19/2024, end of RT):
- Hemoglobin: 12.8 g/dL (L)
- Creatinine: 1.48 mg/dL (H)
/es/ D. Kowalski, MD, Great Lakes Radiation Oncology`,
    },
    {
      id: "jm-doc-onc-init",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2024-07-10",
      title: "VA ONCOLOGY CONSULT — METASTATIC PROSTATE CA",
      author: "Dr. A. Okafor, MD (Medical Oncology)",
      facility: "VA Ann Arbor HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY INITIAL CONSULT
DATE: 07/10/2024
HISTORY: 72M US Army Vietnam-era veteran with Agent Orange exposure, h/o Gleason 4+5=9 prostate adenocarcinoma s/p prostatectomy and outside salvage pelvic EBRT (03/2024). Now presents with rising PSA and mild low back stiffness. ECOG PS: 1.

IMAGING — BONE SCAN & CT ABD/PELVIS (07/08/2024):
3 new osseous metastases involving L3 vertebral body, right iliac wing, and posterior 7th rib. No visceral metastases or pathologic fracture.

LABS (07/10/2024):
- PSA: 38.4 ng/mL (H)
- Hemoglobin: 12.6 g/dL (L)
- Baseline CKD Stage 3a: Creatinine: 1.45 mg/dL (eGFR 48 mL/min/1.73m2).

PLAN:
1. Start continuous ADT: Leuprolide 22.5 mg IM q3 months.
2. Start 1L intensified therapy: Abiraterone acetate 1000 mg PO daily + Prednisone 5 mg PO daily.
3. Order baseline echocardiogram given paroxysmal atrial fibrillation history.
/es/ A. Okafor, MD, Medical Oncology`,
    },
    {
      id: "jm-doc-echo",
      docType: "cardiology",
      origin: "VA_CPRS",
      date: "2024-07-12",
      title: "VA CARDIOLOGY — BASELINE ECHO & PAF NOTE",
      author: "Dr. P. Subramanian, MD (Cardiology)",
      facility: "VA Ann Arbor HCS",
      rawText: `TITLE: CARDIOLOGY CONSULT / TRANSTHORACIC ECHO
DATE: 07/12/2024
INDICATION: Baseline cardiac clearance before abiraterone + prednisone in veteran with paroxysmal AF.

FINDINGS:
- LVEF 48% (mildly reduced); paroxysmal atrial fibrillation rate-controlled on metoprolol succinate and anticoagulated with apixaban.
- Mild left atrial enlargement. No significant valvular stenosis or regurgitation.

RECOMMENDATION: Acceptable to initiate abiraterone + prednisone with close blood pressure and serum potassium monitoring every 2-4 weeks for first 3 months.
/es/ P. Subramanian, MD, Cardiology`,
    },
    {
      id: "jm-doc-abi-nadir",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2025-01-20",
      title: "ONCOLOGY FOLLOW-UP — PSA NADIR & HTN",
      author: "Dr. A. Okafor, MD (Medical Oncology)",
      facility: "VA Ann Arbor HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 01/20/2025
INTERVAL HISTORY: Tolerating Leuprolide + Abiraterone/Prednisone well overall; BP elevated to 156/92 at home and serum K+ 3.2 mEq/L.

LABS:
- 10/14/2024 interim draw: PSA: 8.2 ng/mL (H)
- 01/20/2025 labs: PSA: 0.8 ng/mL (PSA nadir achieved) | Hemoglobin: 11.9 g/dL (L) | Creatinine: 1.50 mg/dL (H).

IMAGING — RESTAGING BONE SCAN (01/16/2025):
Osteoblastic sclerosis of L3, right iliac wing, and 7th rib lesions with decreased radiotracer uptake; no new osseous lesions (treatment response).

TOXICITY / MANAGEMENT:
Grade 2 abiraterone-related hypertension and hypokalemia (K+ 3.2); initiated eplerenone 25 mg daily and oral potassium chloride 20 mEq daily.
/es/ A. Okafor, MD, Medical Oncology`,
    },
    {
      id: "jm-doc-ngs",
      docType: "pathology",
      origin: "VA_CPRS",
      date: "2025-11-12",
      title: "VA NPOP LIQUID BIOPSY (FOUNDATIONONE LIQUID CDX)",
      author: "Dr. H. Lin, MD (Molecular Pathology)",
      facility: "VA Ann Arbor HCS",
      rawText: `TITLE: PRECISION ONCOLOGY — LIQUID BIOPSY NGS REPORT
DATE: 11/12/2025
ASSAY: FoundationOne Liquid CDx (VA National Precision Oncology Program)
REASON: Rising PSA on ADT + abiraterone.

GENOMIC FINDINGS:
- BRCA2 c.5946delT (p.S1982fs) — PATHOGENIC (ctDNA VAF 11.2%).
- AR amplification — detected.
- Microsatellite status: MS-Stable (MSS).
- Tumor Mutational Burden: 3 mut/Mb (Low).

CLINICAL NOTE: Pathogenic BRCA2 alteration confers FDA-approved eligibility for PARP inhibitor therapy (e.g., olaparib) upon progression to mCRPC. Genetic counseling referral placed for germline testing.

LABS (11/12/2025):
- PSA: 5.2 ng/mL (H)
- Hemoglobin: 11.7 g/dL (L)
- Creatinine: 1.52 mg/dL (H)
/es/ H. Lin, MD, Molecular Pathology`,
    },
    {
      id: "jm-doc-cc-psma",
      docType: "outside_pdf",
      origin: "COMMUNITY_CARE",
      date: "2026-01-14",
      title: "OUTSIDE RECORD: PSMA PET-CT (mCRPC PROGRESSION)",
      author: "Dr. N. Gallagher, MD (Nuclear Medicine)",
      facility: "Huron Valley Molecular Imaging (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL RADIOLOGY PDF ***
FACILITY: Huron Valley Molecular Imaging, Ypsilanti, MI
DATE: 01/14/2026
INDICATION: Biochemical progression on ADT + abiraterone; castrate testosterone <20 ng/dL.

FINDINGS:
- Known L3, right iliac wing, and 7th rib lesions remain mildly PSMA-avid.
- NEW intense PSMA-avid osseous metastases at L5 vertebral body (SUVmax 16.2) and proximal left femoral shaft (SUVmax 12.8).
- No pelvic nodal recurrence or visceral metastasis.

IMPRESSION: Progression to metastatic castration-resistant prostate cancer (mCRPC) with new L5 and left femoral shaft lesions.

CONCURRENT LABS (01/12/2026):
- PSA: 14.6 ng/mL (H)
- Creatinine: 1.55 mg/dL (H)
/es/ N. Gallagher, MD, Huron Valley Molecular Imaging`,
    },
    {
      id: "jm-doc-2l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-02-03",
      title: "ONCOLOGY PROGRESS NOTE — DISCONTINUE ABI, START OLAPARIB",
      author: "Dr. A. Okafor, MD (Medical Oncology)",
      facility: "VA Ann Arbor HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY PROGRESS NOTE
DATE: 02/03/2026
SUMMARY: 72M veteran with BRCA2+ mCRPC (ctDNA p.S1982fs) demonstrating radiographic and biochemical progression on 1L ADT + abiraterone (PSA nadir 0.8 -> 14.6 ng/mL; new L5 and left femoral shaft lesions on outside PSMA PET-CT).

PLAN:
1. Abiraterone acetate + prednisone discontinued 01/20/2026 due to mCRPC disease progression.
2. Continue Leuprolide ADT q3 months.
3. Initiate 2L mCRPC therapy: Olaparib 300 mg PO BID (no severe renal impairment; monitor CBC and Cr closely given CKD 3a).
4. Orthopedic consult: proximal left femoral lesion <25% cortical involvement, no prophylactic fixation required.
/es/ A. Okafor, MD, Medical Oncology`,
    },
    {
      id: "jm-doc-ed-anemia",
      docType: "discharge_summary",
      origin: "VA_CPRS",
      date: "2026-06-18",
      title: "VA EMERGENCY DEPT — SYMPTOMATIC ANEMIA",
      author: "Dr. C. Novak, MD (Emergency Medicine)",
      facility: "VA Ann Arbor HCS",
      rawText: `TITLE: VA EMERGENCY DEPARTMENT NOTE
DATE: 06/18/2026
CHIEF COMPLAINT: Progressive fatigue and mild exertional dyspnea over 10 days.
HISTORY: On 2L Olaparib 300 mg BID (since 02/03/2026) + Leuprolide for BRCA2+ mCRPC.

LABS (06/18/2026):
- Hemoglobin: 7.6 g/dL (CRITICAL)
- MCV: 98 fL | Platelets: 162 K/uL | WBC: 4.1 K/uL
- PSA: 6.1 ng/mL (H) (trending down on olaparib)
- Creatinine: 1.49 mg/dL (H)

ASSESSMENT & INTERVENTION:
Grade 3 anemia attributed to olaparib (Hgb 7.6 g/dL). Transfused 1 unit PRBC; olaparib held for 14 days then resumed at reduced dose of 250 mg BID.
Hemoccult negative; no active bleeding. Discharged home in stable condition (post-transfusion Hgb 8.9 g/dL).
/es/ C. Novak, MD, Emergency Medicine`,
    },
    {
      id: "jm-doc-2l-fu",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-11-05",
      title: "ONCOLOGY FOLLOW-UP — OLAPARIB RESPONSE & ADHERENCE",
      author: "Dr. A. Okafor, MD (Medical Oncology)",
      facility: "VA Ann Arbor HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 11/05/2026
INTERVAL HISTORY: Tolerating reduced-dose Olaparib 250 mg BID well without recurrent transfusion need or dizziness. VA Specialty Pharmacy confirmed on-time oral refills (98% PDC adherence).

LABS (11/05/2026):
- PSA: 2.1 ng/mL (H) (down from 14.6 peak)
- Hemoglobin: 10.4 g/dL (L)
- Creatinine: 1.51 mg/dL (H)

IMAGING — RESTAGING CT & BONE SCAN (11/02/2026):
Stable sclerotic appearance of L3, L5, right iliac, 7th rib, and left femoral lesions; no new osseous or visceral metastases. Ongoing biochemical and radiographic response to 2L olaparib.

PLAN: Continue Olaparib 250 mg BID + Leuprolide q3 months; CBC and CMP every 4 weeks.
/es/ A. Okafor, MD, Medical Oncology`,
    },
  ],
  treatments: [
    {
      id: "jm-tx-ebrt",
      category: "radiation",
      regimenName: "Salvage Pelvic / Prostate Bed EBRT (68 Gy / 34 fx)",
      shortLabel: "Pelvic EBRT (68 Gy)",
      origin: "COMMUNITY_CARE",
      startDate: "2024-01-29",
      endDate: "2024-03-19",
      status: "completed",
      cyclesOrFractions: "68 Gy / 34 fx",
      doseModifications: [],
      evidence: {
        docId: "jm-doc-cc-ebrt",
        quote:
          "Completed salvage external beam radiation therapy (EBRT) to the prostate bed and pelvic lymph nodes: 68 Gy in 34 fractions (01/29/2024 to 03/19/2024).",
      },
    },
    {
      id: "jm-tx-adt",
      category: "systemic",
      regimenName: "ADT: Leuprolide 22.5 mg IM q3mo",
      shortLabel: "ADT (Leuprolide)",
      origin: "VA_CPRS",
      startDate: "2024-07-10",
      endDate: null,
      status: "active",
      cyclesOrFractions: "q3mo ongoing",
      doseModifications: [],
      evidence: {
        docId: "jm-doc-onc-init",
        quote: "Start continuous ADT: Leuprolide 22.5 mg IM q3 months.",
      },
    },
    {
      id: "jm-tx-abi",
      category: "systemic",
      regimenName: "1L: Abiraterone 1000 mg + Prednisone 5 mg daily",
      shortLabel: "1L Abiraterone/Pred",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2024-07-10",
      endDate: "2026-01-20",
      status: "discontinued",
      stopReason: "mCRPC progression (PSA 0.8 → 14.6, new L5 & femur mets)",
      doseModifications: [],
      evidence: {
        docId: "jm-doc-2l-start",
        quote:
          "Abiraterone acetate + prednisone discontinued 01/20/2026 due to mCRPC disease progression.",
      },
    },
    {
      id: "jm-tx-olap",
      category: "systemic",
      regimenName: "2L mCRPC: Olaparib (PARP inhibitor)",
      shortLabel: "2L Olaparib",
      lineOfTherapy: "2L",
      origin: "VA_CPRS",
      startDate: "2026-02-03",
      endDate: null,
      status: "active",
      cyclesOrFractions: "250 mg BID",
      doseModifications: [
        {
          id: "jm-mod-olap",
          date: "2026-06-18",
          change: "Held 14d, reduced 300 → 250 mg BID",
          reason: "Grade 3 anemia (Hgb 7.6 g/dL)",
          evidence: {
            docId: "jm-doc-ed-anemia",
            quote:
              "Transfused 1 unit PRBC; olaparib held for 14 days then resumed at reduced dose of 250 mg BID.",
          },
        },
      ],
      evidence: {
        docId: "jm-doc-2l-start",
        quote: "Initiate 2L mCRPC therapy: Olaparib 300 mg PO BID",
      },
    },
  ],
  labSeries: [
    {
      id: "jm-lab-psa",
      metric: "PSA",
      unit: "ng/mL",
      referenceHigh: 4.0,
      isPrimaryMarker: true,
      points: [
        {
          id: "jm-psa-1",
          date: "2024-07-10",
          value: 38.4,
          flag: "H",
          note: "Metastatic baseline",
          evidence: { docId: "jm-doc-onc-init", quote: "PSA: 38.4 ng/mL (H)" },
        },
        {
          id: "jm-psa-2",
          date: "2024-10-14",
          value: 8.2,
          flag: "H",
          evidence: { docId: "jm-doc-abi-nadir", quote: "PSA: 8.2 ng/mL (H)" },
        },
        {
          id: "jm-psa-3",
          date: "2025-01-20",
          value: 0.8,
          flag: "NORMAL",
          note: "PSA nadir on 1L Abi",
          evidence: { docId: "jm-doc-abi-nadir", quote: "PSA: 0.8 ng/mL (PSA nadir achieved)" },
        },
        {
          id: "jm-psa-4",
          date: "2025-11-12",
          value: 5.2,
          flag: "H",
          note: "Biochemical rise",
          evidence: { docId: "jm-doc-ngs", quote: "PSA: 5.2 ng/mL (H)" },
        },
        {
          id: "jm-psa-5",
          date: "2026-01-12",
          value: 14.6,
          flag: "H",
          note: "mCRPC progression",
          evidence: { docId: "jm-doc-cc-psma", quote: "PSA: 14.6 ng/mL (H)" },
        },
        {
          id: "jm-psa-6",
          date: "2026-06-18",
          value: 6.1,
          flag: "H",
          note: "Falling on Olaparib",
          evidence: { docId: "jm-doc-ed-anemia", quote: "PSA: 6.1 ng/mL (H)" },
        },
        {
          id: "jm-psa-7",
          date: "2026-11-05",
          value: 2.1,
          flag: "NORMAL",
          note: "Strong 2L response",
          evidence: { docId: "jm-doc-2l-fu", quote: "PSA: 2.1 ng/mL (H)" },
        },
      ],
    },
    {
      id: "jm-lab-hgb",
      metric: "Hemoglobin",
      unit: "g/dL",
      referenceLow: 13.0,
      isPrimaryMarker: false,
      points: [
        {
          id: "jm-hgb-1",
          date: "2024-03-19",
          value: 12.8,
          flag: "L",
          evidence: { docId: "jm-doc-cc-ebrt", quote: "Hemoglobin: 12.8 g/dL (L)" },
        },
        {
          id: "jm-hgb-2",
          date: "2024-07-10",
          value: 12.6,
          flag: "L",
          evidence: { docId: "jm-doc-onc-init", quote: "Hemoglobin: 12.6 g/dL (L)" },
        },
        {
          id: "jm-hgb-3",
          date: "2025-01-20",
          value: 11.9,
          flag: "L",
          evidence: { docId: "jm-doc-abi-nadir", quote: "Hemoglobin: 11.9 g/dL (L)" },
        },
        {
          id: "jm-hgb-4",
          date: "2025-11-12",
          value: 11.7,
          flag: "L",
          evidence: { docId: "jm-doc-ngs", quote: "Hemoglobin: 11.7 g/dL (L)" },
        },
        {
          id: "jm-hgb-5",
          date: "2026-06-18",
          value: 7.6,
          flag: "CRITICAL",
          note: "Gr3 anemia — 1u PRBC",
          evidence: { docId: "jm-doc-ed-anemia", quote: "Hemoglobin: 7.6 g/dL (CRITICAL)" },
        },
        {
          id: "jm-hgb-6",
          date: "2026-11-05",
          value: 10.4,
          flag: "L",
          note: "Recovered on 250 mg BID",
          evidence: { docId: "jm-doc-2l-fu", quote: "Hemoglobin: 10.4 g/dL (L)" },
        },
      ],
    },
    {
      id: "jm-lab-cr",
      metric: "Creatinine",
      unit: "mg/dL",
      referenceHigh: 1.3,
      isPrimaryMarker: false,
      points: [
        {
          id: "jm-cr-1",
          date: "2024-03-19",
          value: 1.48,
          flag: "H",
          evidence: { docId: "jm-doc-cc-ebrt", quote: "Creatinine: 1.48 mg/dL (H)" },
        },
        {
          id: "jm-cr-2",
          date: "2024-07-10",
          value: 1.45,
          flag: "H",
          note: "CKD 3a baseline (eGFR 48)",
          evidence: { docId: "jm-doc-onc-init", quote: "Creatinine: 1.45 mg/dL" },
        },
        {
          id: "jm-cr-3",
          date: "2025-01-20",
          value: 1.5,
          flag: "H",
          evidence: { docId: "jm-doc-abi-nadir", quote: "Creatinine: 1.50 mg/dL (H)" },
        },
        {
          id: "jm-cr-4",
          date: "2025-11-12",
          value: 1.52,
          flag: "H",
          evidence: { docId: "jm-doc-ngs", quote: "Creatinine: 1.52 mg/dL (H)" },
        },
        {
          id: "jm-cr-5",
          date: "2026-01-12",
          value: 1.55,
          flag: "H",
          evidence: { docId: "jm-doc-cc-psma", quote: "Creatinine: 1.55 mg/dL (H)" },
        },
        {
          id: "jm-cr-6",
          date: "2026-06-18",
          value: 1.49,
          flag: "H",
          evidence: { docId: "jm-doc-ed-anemia", quote: "Creatinine: 1.49 mg/dL (H)" },
        },
        {
          id: "jm-cr-7",
          date: "2026-11-05",
          value: 1.51,
          flag: "H",
          evidence: { docId: "jm-doc-2l-fu", quote: "Creatinine: 1.51 mg/dL (H)" },
        },
      ],
    },
  ],
  diseaseEvents: [
    {
      id: "jm-dis-bone0",
      type: "imaging",
      modality: "Bone Scan/CT",
      date: "2024-07-08",
      origin: "VA_CPRS",
      response: "baseline",
      oneLineImpression: "3 osseous mets (L3, R iliac wing, 7th rib); no visceral mets",
      evidence: {
        docId: "jm-doc-onc-init",
        quote:
          "3 new osseous metastases involving L3 vertebral body, right iliac wing, and posterior 7th rib. No visceral metastases or pathologic fracture.",
      },
    },
    {
      id: "jm-dis-bone1",
      type: "imaging",
      modality: "Bone Scan",
      date: "2025-01-16",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Treatment response (decreased uptake, PSA nadir 0.8)",
      evidence: {
        docId: "jm-doc-abi-nadir",
        quote:
          "Osteoblastic sclerosis of L3, right iliac wing, and 7th rib lesions with decreased radiotracer uptake; no new osseous lesions (treatment response).",
      },
    },
    {
      id: "jm-dis-ngs",
      type: "pathology",
      modality: "Liquid NGS",
      date: "2025-11-12",
      origin: "VA_CPRS",
      response: "stable",
      oneLineImpression: "FoundationOne Liquid: Pathogenic BRCA2 (p.S1982fs), MSS",
      evidence: {
        docId: "jm-doc-ngs",
        quote: "BRCA2 c.5946delT (p.S1982fs) — PATHOGENIC (ctDNA VAF 11.2%).",
      },
    },
    {
      id: "jm-dis-psma",
      type: "imaging",
      modality: "PSMA PET-CT",
      date: "2026-01-14",
      origin: "COMMUNITY_CARE",
      response: "progression",
      oneLineImpression: "mCRPC progression: NEW L5 & proximal L femoral shaft mets",
      evidence: {
        docId: "jm-doc-cc-psma",
        quote:
          "Progression to metastatic castration-resistant prostate cancer (mCRPC) with new L5 and left femoral shaft lesions.",
      },
    },
    {
      id: "jm-dis-bone2",
      type: "imaging",
      modality: "CT/Bone Scan",
      date: "2026-11-02",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Ongoing response on 2L Olaparib (PSA 14.6 → 2.1, stable bones)",
      evidence: {
        docId: "jm-doc-2l-fu",
        quote:
          "Ongoing biochemical and radiographic response to 2L olaparib.",
      },
    },
  ],
  clinicalEvents: [
    {
      id: "jm-clin-proc",
      type: "toxicity",
      date: "2024-03-19",
      origin: "COMMUNITY_CARE",
      label: "Gr1 Proctitis",
      ctcaeGrade: 1,
      intervention: "Conservative management (hydrocortisone supp / loperamide)",
      evidence: {
        docId: "jm-doc-cc-ebrt",
        quote:
          "Mild Grade 1 radiation proctitis (intermittent loose stools, no rectal bleeding), managed conservatively with hydrocortisone suppositories and loperamide.",
      },
    },
    {
      id: "jm-clin-htn",
      type: "toxicity",
      date: "2025-01-20",
      origin: "VA_CPRS",
      label: "Gr2 HTN / Low K+",
      ctcaeGrade: 2,
      intervention: "Started eplerenone 25 mg + KCl 20 mEq daily",
      evidence: {
        docId: "jm-doc-abi-nadir",
        quote:
          "Grade 2 abiraterone-related hypertension and hypokalemia (K+ 3.2); initiated eplerenone 25 mg daily and oral potassium chloride 20 mEq daily.",
      },
    },
    {
      id: "jm-clin-anemia",
      type: "toxicity",
      date: "2026-06-18",
      origin: "VA_CPRS",
      label: "Gr3 Anemia (7.6)",
      ctcaeGrade: 3,
      intervention: "Olaparib held 14d → resumed 250 mg BID",
      evidence: {
        docId: "jm-doc-ed-anemia",
        quote: "Grade 3 anemia attributed to olaparib (Hgb 7.6 g/dL).",
      },
    },
    {
      id: "jm-clin-ed",
      type: "er_visit",
      date: "2026-06-18",
      origin: "VA_CPRS",
      label: "VA ED + 1u PRBC",
      intervention: "Transfused 1 unit PRBC; Hgb 7.6 → 8.9 g/dL, discharged home",
      evidence: {
        docId: "jm-doc-ed-anemia",
        quote: "Discharged home in stable condition (post-transfusion Hgb 8.9 g/dL).",
      },
    },
  ],
  quickPrompts: [
    {
      id: "jm-qa-stop",
      promptLabel: "Why were prior therapies stopped?",
      question: "Why was abiraterone stopped and why was olaparib dose-reduced?",
      keywords: ["stop", "stopped", "discontinued", "abiraterone", "olaparib", "dose", "reduced", "anemia", "why"],
      answer:
        "1L Abiraterone + Prednisone was discontinued on 01/20/2026 due to progression to mCRPC (PSA rose from 0.8 nadir to 14.6 ng/mL with new L5 and left femoral shaft metastases) [1]. 2L Olaparib was held for 14 days and reduced from 300 mg to 250 mg BID in June 2026 after Grade 3 anemia (Hgb 7.6 g/dL) requiring 1 unit PRBC transfusion [2].",
      citations: [
        {
          docId: "jm-doc-2l-start",
          quote:
            "Abiraterone acetate + prednisone discontinued 01/20/2026 due to mCRPC disease progression.",
          label: "Onc Note 02/2026",
        },
        {
          docId: "jm-doc-ed-anemia",
          quote:
            "Grade 3 anemia attributed to olaparib (Hgb 7.6 g/dL). Transfused 1 unit PRBC; olaparib held for 14 days then resumed at reduced dose of 250 mg BID.",
          label: "VA ED 06/2026",
        },
      ],
      highlightedEventIds: ["jm-tx-abi", "jm-tx-olap", "jm-clin-anemia", "jm-clin-ed"],
    },
    {
      id: "jm-qa-cardiac-renal",
      promptLabel: "Baseline cardiac & renal flags?",
      question: "What are his baseline cardiac and kidney function flags?",
      keywords: ["cardiac", "echo", "lvef", "paf", "afib", "renal", "kidney", "ckd", "creatinine", "baseline"],
      answer:
        "Cardiac baseline (07/2024): mildly reduced LVEF of 48% and paroxysmal atrial fibrillation rate-controlled on metoprolol + anticoagulated with apixaban [1]. Renal baseline: CKD Stage 3a with baseline creatinine 1.45 mg/dL (eGFR 48) [2], remaining stable around 1.48–1.55 mg/dL.",
      citations: [
        {
          docId: "jm-doc-echo",
          quote:
            "LVEF 48% (mildly reduced); paroxysmal atrial fibrillation rate-controlled on metoprolol succinate and anticoagulated with apixaban.",
          label: "VA Cardiology 07/2024",
        },
        {
          docId: "jm-doc-onc-init",
          quote: "Baseline CKD Stage 3a: Creatinine: 1.45 mg/dL (eGFR 48 mL/min/1.73m2).",
          label: "Onc Consult 07/2024",
        },
      ],
      highlightedEventIds: ["jm-flag-cardiac", "jm-flag-ckd"],
    },
    {
      id: "jm-qa-cc",
      promptLabel: "All Community Care records",
      question: "Summarize all outside VA Community Care records.",
      keywords: ["community", "care", "outside", "external", "great lakes", "huron", "ebrt", "psma", "radiation"],
      answer:
        "There are 2 outside VA Community Care records: (1) Great Lakes Radiation Oncology (03/22/2024) documenting salvage pelvic/prostate bed EBRT (68 Gy in 34 fx, 01/29–03/19/2024) with mild Grade 1 proctitis [1]; and (2) Huron Valley Molecular Imaging (01/14/2026) PSMA PET-CT showing progression to mCRPC with new L5 and left femoral shaft lesions [2].",
      citations: [
        {
          docId: "jm-doc-cc-ebrt",
          quote:
            "Completed salvage external beam radiation therapy (EBRT) to the prostate bed and pelvic lymph nodes: 68 Gy in 34 fractions (01/29/2024 to 03/19/2024).",
          label: "CommCare EBRT 03/2024",
        },
        {
          docId: "jm-doc-cc-psma",
          quote:
            "Progression to metastatic castration-resistant prostate cancer (mCRPC) with new L5 and left femoral shaft lesions.",
          label: "CommCare PSMA 01/2026",
        },
      ],
      highlightedEventIds: ["jm-tx-ebrt", "jm-dis-psma", "jm-clin-proc", "jm-flag-ebrt"],
    },
    {
      id: "jm-qa-psa-brca",
      promptLabel: "PSA nadir & BRCA status?",
      question: "What was his PSA nadir on 1L therapy and what is his BRCA2 status?",
      keywords: ["psa", "nadir", "brca", "brca2", "ngs", "liquid", "foundation", "parp", "adherence"],
      answer:
        "On 1L ADT + Abiraterone, he achieved a PSA nadir of 0.8 ng/mL in January 2025 [1]. FoundationOne Liquid CDx (11/2025) identified a pathogenic BRCA2 mutation (p.S1982fs, ctDNA VAF 11.2%) [2], establishing eligibility for 2L olaparib — on which his PSA has fallen from 14.6 to 2.1 ng/mL with 98% specialty pharmacy adherence [3].",
      citations: [
        {
          docId: "jm-doc-abi-nadir",
          quote: "PSA: 0.8 ng/mL (PSA nadir achieved)",
          label: "Onc Note 01/2025",
        },
        {
          docId: "jm-doc-ngs",
          quote: "BRCA2 c.5946delT (p.S1982fs) — PATHOGENIC (ctDNA VAF 11.2%).",
          label: "Liquid NGS 11/2025",
        },
        {
          docId: "jm-doc-2l-fu",
          quote: "VA Specialty Pharmacy confirmed on-time oral refills (98% PDC adherence).",
          label: "Onc Note 11/2026",
        },
      ],
      highlightedEventIds: ["jm-bm-brca2", "jm-dis-ngs", "jm-tx-olap"],
    },
  ],
};
