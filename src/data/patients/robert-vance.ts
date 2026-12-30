import type { PatientChart } from "@/types/oncology";

export const robertVanceChart: PatientChart = {
  snapshot: {
    id: "robert-vance",
    name: "Robert Vance",
    age: 68,
    sex: "M",
    mrnLast4: "V-4821",
    vaSite: "VA Puget Sound HCS (Synthetic)",
    cancerType: "Non-Small Cell Lung Cancer (Stage IV)",
    shortCancerLabel: "Stage IV NSCLC",
    histology: "Lung Adenocarcinoma",
    dxDate: "2024-04-08",
    stage: "IVB (cT2bN2M1c)",
    metastaticSites: ["T8 Vertebral Body", "Left Adrenal Gland (04/2026)"],
    currentLine: "2L: Docetaxel (Cycle 7 — 20% reduced)",
    ecog: 1,
    treatmentIntent: "Palliative",
    biomarkers: [
      {
        id: "rv-bm-pdl1",
        name: "PD-L1 (TPS)",
        result: "60% (High)",
        status: "actionable",
        date: "2024-04-08",
        assay: "IHC 22C3 pharmDx",
        evidence: {
          docId: "rv-doc-path-ngs",
          quote: "PD-L1 Tumor Proportion Score (TPS): 60% (High expression, 22C3).",
          label: "PD-L1 IHC",
        },
      },
      {
        id: "rv-bm-kras",
        name: "KRAS",
        result: "p.G12C+",
        status: "actionable",
        date: "2024-04-08",
        assay: "VA NPOP Targeted NGS",
        evidence: {
          docId: "rv-doc-path-ngs",
          quote: "KRAS c.34G>T (p.G12C) — DETECTED (VAF 28.4%).",
          label: "KRAS G12C",
        },
      },
      {
        id: "rv-bm-egfr",
        name: "EGFR",
        result: "Negative",
        status: "negative",
        date: "2024-04-08",
        assay: "VA NPOP Targeted NGS",
        evidence: {
          docId: "rv-doc-path-ngs",
          quote: "EGFR (exons 18-21): Negative / wild-type.",
          label: "EGFR wild-type",
        },
      },
      {
        id: "rv-bm-alk",
        name: "ALK",
        result: "Negative",
        status: "negative",
        date: "2024-04-08",
        assay: "VA NPOP Targeted NGS",
        evidence: {
          docId: "rv-doc-path-ngs",
          quote: "ALK rearrangement: Negative by NGS and FISH.",
          label: "ALK negative",
        },
      },
    ],
    safetyFlags: [
      {
        id: "rv-flag-pneumonitis",
        label: "Prior Gr3 Pneumonitis",
        detail: "Immune-mediated pneumonitis 09/2025; Pembrolizumab permanently discontinued.",
        severity: "critical",
        date: "2025-09-12",
        evidence: {
          docId: "rv-doc-disch-pneum",
          quote:
            "Assessment: Grade 3 immune-mediated pneumonitis secondary to pembrolizumab. Pembrolizumab is permanently discontinued; do not re-challenge with checkpoint inhibitor.",
          label: "Pembro stop",
        },
      },
      {
        id: "rv-flag-neuropathy",
        label: "Gr2 Peripheral Neuropathy",
        detail: "Stocking-glove numbness/tingling; Docetaxel reduced 20% in 10/2026.",
        severity: "warning",
        date: "2026-10-22",
        evidence: {
          docId: "rv-doc-2l-fu",
          quote:
            "Patient reports worsening Grade 2 peripheral sensory neuropathy in fingers and toes (difficulty buttoning shirts). Docetaxel dose reduced 20% from 75 mg/m2 to 60 mg/m2 starting Cycle 7.",
          label: "Neuropathy mod",
        },
      },
      {
        id: "rv-flag-lvef",
        label: "Baseline LVEF 52%",
        detail: "Pre-treatment TTE 04/2024; no significant valvular disease.",
        severity: "info",
        date: "2024-04-12",
        evidence: {
          docId: "rv-doc-echo",
          quote: "Left ventricular ejection fraction (LVEF) estimated at 52% by Simpson biplane.",
          label: "Baseline echo",
        },
      },
      {
        id: "rv-flag-sbrt",
        label: "Outside Spine SBRT",
        detail: "T8 vertebral body, 24 Gy in 2 fx (Cascade Community Cancer Center, 11/2024).",
        severity: "info",
        date: "2024-11-18",
        evidence: {
          docId: "rv-doc-cc-sbrt",
          quote:
            "Delivered stereotactic body radiation therapy (SBRT) to the T8 vertebral body metastasis: 24 Gy in 2 fractions completed 11/14/2024 without acute neurologic toxicity.",
          label: "Outside SBRT",
        },
      },
    ],
  },
  timelineRange: {
    start: "2024-03-15",
    end: "2026-12-15",
  },
  documents: [
    {
      id: "rv-doc-path-ngs",
      docType: "pathology",
      origin: "VA_CPRS",
      date: "2024-04-08",
      title: "SURGICAL PATHOLOGY & VA NPOP NGS REPORT",
      author: "Dr. M. Chen, MD (Pathology)",
      facility: "VA Puget Sound HCS — Seattle",
      rawText: `TITLE: SURGICAL PATHOLOGY / MOLECULAR ONCOLOGY
DATE: 04/08/2024
SPECIMEN: Right upper lobe (RUL) lung core biopsy, CT-guided (04/01/2024)
PATIENT: VANCE, ROBERT (68M) | SYNTHETIC RECORD | LAST4: V-4821

DIAGNOSIS:
Invasive lung adenocarcinoma, acinar predominant, moderately differentiated.
TTF-1 positive, Napsin A positive, p40 negative.

IMMUNOHISTOCHEMISTRY:
PD-L1 Tumor Proportion Score (TPS): 60% (High expression, 22C3).

VA NATIONAL PRECISION ONCOLOGY PROGRAM (NPOP) TARGETED NGS PANEL:
- KRAS c.34G>T (p.G12C) — DETECTED (VAF 28.4%).
- TP53 c.743G>A (p.R248Q) — DETECTED (VAF 31.0%).
- EGFR (exons 18-21): Negative / wild-type.
- ALK rearrangement: Negative by NGS and FISH.
- ROS1 / RET / MET exon 14 / BRAF V600E / NTRK: All negative.
- MSI: Stable (MSS). TMB: 9.4 mut/Mb.

NOTE: KRAS G12C is actionable in the 2L+ setting following platinum/IO progression.
/es/ M. Chen, MD, Anatomic & Molecular Pathology`,
    },
    {
      id: "rv-doc-echo",
      docType: "cardiology",
      origin: "VA_CPRS",
      date: "2024-04-12",
      title: "TRANSTHORACIC ECHOCARDIOGRAM (BASELINE)",
      author: "Dr. R. Patel, MD (Cardiology)",
      facility: "VA Puget Sound HCS — Seattle",
      rawText: `TITLE: CARDIOLOGY — TRANSTHORACIC ECHOCARDIOGRAM
DATE: 04/12/2024
INDICATION: Baseline cardiac evaluation prior to systemic oncology therapy. Former 45 pack-year smoker, HTN.

MEASUREMENTS & FINDINGS:
- Left ventricular size: Normal. Mild concentric LVH.
- Left ventricular ejection fraction (LVEF) estimated at 52% by Simpson biplane.
- Diastolic function: Grade 1 diastolic dysfunction (impaired relaxation).
- Right ventricle: Normal size and systolic function. RVSP 29 mmHg.
- Valves: Trace mitral regurgitation; no stenosis. No pericardial effusion.

CONCLUSION: Preserved baseline systolic function (LVEF 52%); cleared for systemic chemotherapy/immunotherapy.
/es/ R. Patel, MD, Cardiology`,
    },
    {
      id: "rv-doc-base-pet",
      docType: "radiology",
      origin: "VA_CPRS",
      date: "2024-04-15",
      title: "PET-CT WHOLE BODY (INITIAL STAGING)",
      author: "Dr. S. Alvarez, MD (Radiology)",
      facility: "VA Puget Sound HCS — Seattle",
      rawText: `TITLE: PET-CT SKULL BASE TO MID-THIGH
DATE: 04/15/2024
INDICATION: Staging newly diagnosed RUL lung adenocarcinoma.

FINDINGS:
- Chest: Hypermetabolic right upper lobe mass measuring 4.8 x 3.6 cm (SUVmax 14.2), abutting minor fissure.
- Nodes: Enlarged FDG-avid right hilar (1.6 cm, SUV 7.1) and subcarinal station 7 (2.1 cm, SUV 8.4) lymph nodes.
- Bone: Focal lytic/sclerotic FDG-avid lesion at T8 vertebral body (SUVmax 9.3), no epidural cord compression.
- Abdomen/Pelvis: Normal adrenal glands bilaterally. No hepatic metastasis.

IMPRESSION: Stage IVB (cT2bN2M1c) NSCLC with RUL primary (4.8 cm), mediastinal nodal involvement, and solitary T8 osseous metastasis.

BASELINE LABS (04/15/2024):
- CEA: 42.5 ng/mL (H)
- ANC: 5.4 K/uL
- Creatinine: 0.9 mg/dL (eGFR > 80)
/es/ S. Alvarez, MD, Nuclear Medicine`,
    },
    {
      id: "rv-doc-1l-start",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2024-05-02",
      title: "HEMATOLOGY/ONCOLOGY INITIAL CONSULT",
      author: "Dr. K. Morales, MD (Medical Oncology)",
      facility: "VA Puget Sound HCS — Seattle",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY CONSULT NOTE
DATE: 05/02/2024
SUBJECTIVE: 68yo male US Navy veteran, former smoker (quit 2018), mild intermittent mid-back ache rated 3/10. Denies hemoptysis, dyspnea at rest, or neurologic deficits. ECOG PS: 1.

SUMMARY: Newly diagnosed Stage IVB lung adenocarcinoma, PD-L1 60%, KRAS G12C+, EGFR/ALK neg. T8 vertebral lesion without instability.

LABS (05/02/2024):
- CEA: 39.8 ng/mL (H)
- ANC: 4.8 K/uL
- Creatinine: 1.0 mg/dL
- Vitamin B12 and folate initiated prior to pemetrexed.

PLAN:
1. Initiate 1L systemic therapy: Carboplatin (AUC 5) + Pemetrexed (500 mg/m2) + Pembrolizumab (200 mg) IV q21 days x 4 induction cycles, followed by Pemetrexed/Pembrolizumab maintenance.
2. Cycle 1 Day 1 infused 05/02/2024; tolerated without infusion reaction.
3. Refer to VA/Community Care Radiation Oncology if T8 pain progresses.
/es/ K. Morales, MD, Medical Oncology`,
    },
    {
      id: "rv-doc-c3-mod",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2024-08-14",
      title: "ONCOLOGY PROGRESS NOTE — C4 & RESTAGING CT",
      author: "Dr. K. Morales, MD (Medical Oncology)",
      facility: "VA Puget Sound HCS — Seattle",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 08/14/2024
INTERVAL HISTORY: Veteran completed 3 cycles of Carbo/Pem/Pembro. Experienced mild fatigue and nadir neutropenia after Cycle 3 (07/18/2024) without fever.

LABS REVIEW:
- 07/18/2024 nadir labs: ANC: 1.1 K/uL (L) — Grade 2 neutropenia without fever; delayed C4 by 7 days.
- 08/14/2024 pre-C4 labs: ANC: 2.8 K/uL | CEA: 16.4 ng/mL (H) | Creatinine: 1.1 mg/dL.

IMAGING — CT CHEST/ABD/PELVIS (08/12/2024):
- RUL primary mass decreased from 4.8 cm to 2.6 cm (RECIST Partial Response, -46%).
- Station 7 node decreased from 2.1 cm to 1.1 cm. T8 lesion stable/sclerotic.

ASSESSMENT & PLAN:
1. Partial response to 1L chemo-immunotherapy; CEA falling nicely (42.5 -> 16.4).
2. Carboplatin dose reduced 20% (AUC 5 to AUC 4) for Cycle 4 due to Grade 2 neutropenia (ANC 1.1).
3. Plan to transition to maintenance Pemetrexed + Pembrolizumab after Cycle 4.
/es/ K. Morales, MD, Medical Oncology`,
    },
    {
      id: "rv-doc-cc-sbrt",
      docType: "radiation_summary",
      origin: "COMMUNITY_CARE",
      date: "2024-11-18",
      title: "OUTSIDE RECORD: RADIATION ONCOLOGY SUMMARY (T8 SBRT)",
      author: "Dr. L. Hoffman, MD (Radiation Oncology)",
      facility: "Cascade Community Cancer Center (Community Care)",
      rawText: `*** VA COMMUNITY CARE — SCANNED EXTERNAL RECORD ***
FACILITY: Cascade Community Cancer Center, Tacoma, WA
DATE OF SUMMARY: 11/18/2024
REFERRING: VA Puget Sound Oncology (Dr. K. Morales)

REASON FOR CONSULT: Progressive focal mid-thoracic pain (6/10) localized to known T8 vertebral metastasis; oligoprogression/pain control on maintenance Pem/Pembro.

TREATMENT SUMMARY:
Delivered stereotactic body radiation therapy (SBRT) to the T8 vertebral body metastasis: 24 Gy in 2 fractions completed 11/14/2024 without acute neurologic toxicity.
Treatment dates: 11/11/2024 to 11/14/2024 (2 fractions, 12 Gy/fx, 6 MV FFF VMAT).
Spinal cord max D0.03cc: 13.8 Gy (within constraint).

CONCURRENT LABS (11/12/2024, outside draw):
- CEA: 6.2 ng/mL (H)
- Creatinine: 1.0 mg/dL

FOLLOW-UP: Pain improved to 1/10. Systemic Pem/Pembro maintenance held only 1 week around SBRT and resumed per VA team.
/es/ L. Hoffman, MD, Cascade Community Cancer Center`,
    },
    {
      id: "rv-doc-ct-sd",
      docType: "radiology",
      origin: "VA_CPRS",
      date: "2025-04-10",
      title: "CT CHEST/ABD/PELVIS (MAINTENANCE SURVEILLANCE)",
      author: "Dr. S. Alvarez, MD (Radiology)",
      facility: "VA Puget Sound HCS — Seattle",
      rawText: `TITLE: CT CHEST, ABDOMEN, AND PELVIS WITH CONTRAST
DATE: 04/10/2025
INDICATION: Stage IV NSCLC on maintenance Pemetrexed + Pembrolizumab.

FINDINGS:
- Lungs: RUL mass measures 2.5 x 1.9 cm (previously 2.6 cm). No new pulmonary nodules or infiltrates.
- Mediastinum: Station 7 lymph node 1.0 cm, stable.
- Bones: Treated T8 vertebral lesion shows increased sclerosis consistent with post-SBRT change. No new osseous lesions.
- Abdomen: Liver and adrenals unremarkable.

IMPRESSION: Stable disease (RUL mass 2.5 cm), no evidence of progression or pneumonitis.

LABS (04/10/2025):
- CEA: 5.8 ng/mL (H)
- ANC: 3.6 K/uL
- Creatinine: 1.1 mg/dL
/es/ S. Alvarez, MD, Radiology`,
    },
    {
      id: "rv-doc-disch-pneum",
      docType: "discharge_summary",
      origin: "VA_CPRS",
      date: "2025-09-12",
      title: "INPATIENT DISCHARGE SUMMARY — PULM/ONC",
      author: "Dr. T. Nguyen, MD (Hospital Medicine)",
      facility: "VA Puget Sound HCS — Seattle",
      rawText: `TITLE: INPATIENT DISCHARGE SUMMARY
ADMISSION: 09/08/2025 — DISCHARGE: 09/12/2025 (4-day inpatient stay)
PRIMARY DIAGNOSIS: Grade 3 immune-mediated pneumonitis (checkpoint inhibitor toxicity).

HOSPITAL COURSE:
68M with Stage IV NSCLC on maintenance Pemetrexed/Pembrolizumab presented with 5 days of progressive dyspnea on exertion, dry cough, and hypoxia (SpO2 88% on room air). CT angiogram negative for PE; showed bilateral patchy ground-glass opacities and subpleural reticulation. Infectious workup (respiratory viral panel, blood cultures, procalcitonin) negative.

Pulmonary Consult (Dr. J. Brooks, 09/09/2025):
Started IV methylprednisolone 2 mg/kg/day with rapid improvement in oxygenation; weaned to room air (SpO2 95%) by hospital day 3. Discharged on prednisone 60 mg daily with 6-week taper and TMP-SMX PJP prophylaxis.

Assessment: Grade 3 immune-mediated pneumonitis secondary to pembrolizumab. Pembrolizumab is permanently discontinued; do not re-challenge with checkpoint inhibitor.
Pemetrexed also held pending recovery.

DISCHARGE LABS (09/12/2025):
- CEA: 12.1 ng/mL (H)
- ANC: 6.2 K/uL (on steroids)
- Creatinine: 1.2 mg/dL
/es/ T. Nguyen, MD, Hospital Medicine`,
    },
    {
      id: "rv-doc-cc-pet-prog",
      docType: "outside_pdf",
      origin: "COMMUNITY_CARE",
      date: "2026-04-16",
      title: "OUTSIDE RECORD: RESTAGING PET-CT (PROGRESSION)",
      author: "Dr. E. Brooks, MD (Radiology)",
      facility: "Olympic Diagnostic Imaging (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL RADIOLOGY PDF ***
FACILITY: Olympic Diagnostic Imaging, Bellevue, WA
DATE: 04/16/2026
INDICATION: Surveillance off systemic therapy (following 09/2025 Gr3 pneumonitis).

FINDINGS:
- Chest: RUL mass enlarged to 3.9 x 2.8 cm (SUVmax 11.4), previously 2.5 cm on 04/10/2025 CT. Prior bilateral ground-glass pneumonitis changes resolved.
- Abdomen: NEW hypermetabolic left adrenal nodule measuring 1.9 cm (SUVmax 8.7), consistent with new metastatic deposit.
- Bone: T8 post-SBRT site remains sclerotic without FDG avidity.

IMPRESSION: Radiographic disease progression in RUL primary (2.5 cm -> 3.9 cm) and new left adrenal metastasis.

ACCOMPANYING VA LABS (04/14/2026):
- CEA: 34.2 ng/mL (H)
- ANC: 4.1 K/uL
- Creatinine: 1.0 mg/dL
/es/ E. Brooks, MD, Olympic Diagnostic Imaging`,
    },
    {
      id: "rv-doc-2l-fu",
      docType: "progress_note",
      origin: "VA_CPRS",
      date: "2026-10-22",
      title: "ONCOLOGY PROGRESS NOTE — 2L DOCETAXEL & CT",
      author: "Dr. K. Morales, MD (Medical Oncology)",
      facility: "VA Puget Sound HCS — Seattle",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 10/22/2026
INTERVAL HISTORY: Patient initiated 2L Docetaxel (75 mg/m2 IV q21 days) on 05/07/2026 (sotorasib deferred due to patient preference against daily oral polypharmacy and borderline baseline GI tolerance; remains reserved for 3L). Completed 6 cycles with one brief nadir dip in July.

LABS:
- 07/16/2026 nadir: ANC: 1.3 K/uL (L) — resolved spontaneously without G-CSF.
- 10/22/2026 labs: CEA: 11.8 ng/mL (H) | ANC: 3.1 K/uL | Creatinine: 1.1 mg/dL.

IMAGING — CT CHEST/ABD/PELVIS (10/19/2026):
- RUL mass decreased from 3.9 cm to 2.4 cm.
- Left adrenal nodule decreased from 1.9 cm to 1.0 cm.
- No recurrent interstitial lung disease / pneumonitis.
IMPRESSION: Partial response to 2L Docetaxel.

TOXICITY:
Patient reports worsening Grade 2 peripheral sensory neuropathy in fingers and toes (difficulty buttoning shirts). Docetaxel dose reduced 20% from 75 mg/m2 to 60 mg/m2 starting Cycle 7.

PLAN: Continue 2L Docetaxel at reduced dose 60 mg/m2 q21 days; restaging CT in 12 weeks. Keep KRAS G12C inhibitor (sotorasib/adagrasib) on deck for future progression.
/es/ K. Morales, MD, Medical Oncology`,
    },
  ],
  treatments: [
    {
      id: "rv-tx-1l-ind",
      category: "systemic",
      regimenName: "1L Induction: Carboplatin + Pemetrexed + Pembrolizumab",
      shortLabel: "1L Carbo/Pem/Pembro",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2024-05-02",
      endDate: "2024-08-21",
      status: "completed",
      cyclesOrFractions: "4 cycles",
      doseModifications: [
        {
          id: "rv-mod-carbo",
          date: "2024-08-14",
          change: "Carboplatin -20% (AUC 5 → AUC 4)",
          reason: "Grade 2 neutropenia (ANC 1.1 K/uL)",
          evidence: {
            docId: "rv-doc-c3-mod",
            quote:
              "Carboplatin dose reduced 20% (AUC 5 to AUC 4) for Cycle 4 due to Grade 2 neutropenia (ANC 1.1).",
          },
        },
      ],
      evidence: {
        docId: "rv-doc-1l-start",
        quote:
          "Initiate 1L systemic therapy: Carboplatin (AUC 5) + Pemetrexed (500 mg/m2) + Pembrolizumab (200 mg) IV q21 days x 4 induction cycles, followed by Pemetrexed/Pembrolizumab maintenance.",
      },
    },
    {
      id: "rv-tx-1l-maint",
      category: "systemic",
      regimenName: "1L Maintenance: Pemetrexed + Pembrolizumab",
      shortLabel: "Maint Pem/Pembro",
      lineOfTherapy: "1L",
      origin: "VA_CPRS",
      startDate: "2024-09-11",
      endDate: "2025-09-08",
      status: "discontinued",
      cyclesOrFractions: "16 cycles",
      stopReason: "Gr3 immune-mediated pneumonitis (Pembro permanently stopped)",
      doseModifications: [],
      evidence: {
        docId: "rv-doc-disch-pneum",
        quote:
          "Assessment: Grade 3 immune-mediated pneumonitis secondary to pembrolizumab. Pembrolizumab is permanently discontinued; do not re-challenge with checkpoint inhibitor.",
      },
    },
    {
      id: "rv-tx-sbrt",
      category: "radiation",
      regimenName: "Palliative T8 Spine SBRT (24 Gy / 2 fx)",
      shortLabel: "SBRT T8 Spine",
      origin: "COMMUNITY_CARE",
      startDate: "2024-11-11",
      endDate: "2024-11-14",
      status: "completed",
      cyclesOrFractions: "24 Gy / 2 fx",
      doseModifications: [],
      evidence: {
        docId: "rv-doc-cc-sbrt",
        quote:
          "Delivered stereotactic body radiation therapy (SBRT) to the T8 vertebral body metastasis: 24 Gy in 2 fractions completed 11/14/2024 without acute neurologic toxicity.",
      },
    },
    {
      id: "rv-tx-2l-doce",
      category: "systemic",
      regimenName: "2L: Docetaxel (q21 days)",
      shortLabel: "2L Docetaxel",
      lineOfTherapy: "2L",
      origin: "VA_CPRS",
      startDate: "2026-05-07",
      endDate: null,
      status: "active",
      cyclesOrFractions: "C7 ongoing",
      doseModifications: [
        {
          id: "rv-mod-doce",
          date: "2026-10-22",
          change: "Docetaxel -20% (75 → 60 mg/m2)",
          reason: "Grade 2 peripheral sensory neuropathy",
          evidence: {
            docId: "rv-doc-2l-fu",
            quote:
              "Docetaxel dose reduced 20% from 75 mg/m2 to 60 mg/m2 starting Cycle 7.",
          },
        },
      ],
      evidence: {
        docId: "rv-doc-2l-fu",
        quote:
          "Patient initiated 2L Docetaxel (75 mg/m2 IV q21 days) on 05/07/2026",
      },
    },
  ],
  labSeries: [
    {
      id: "rv-lab-cea",
      metric: "CEA",
      unit: "ng/mL",
      referenceHigh: 5.0,
      isPrimaryMarker: true,
      points: [
        {
          id: "rv-cea-1",
          date: "2024-04-15",
          value: 42.5,
          flag: "H",
          note: "Baseline",
          evidence: { docId: "rv-doc-base-pet", quote: "CEA: 42.5 ng/mL (H)" },
        },
        {
          id: "rv-cea-2",
          date: "2024-05-02",
          value: 39.8,
          flag: "H",
          note: "Pre-1L C1",
          evidence: { docId: "rv-doc-1l-start", quote: "CEA: 39.8 ng/mL (H)" },
        },
        {
          id: "rv-cea-3",
          date: "2024-08-14",
          value: 16.4,
          flag: "H",
          note: "Falling on 1L",
          evidence: { docId: "rv-doc-c3-mod", quote: "CEA: 16.4 ng/mL (H)" },
        },
        {
          id: "rv-cea-4",
          date: "2024-11-12",
          value: 6.2,
          flag: "H",
          note: "Outside draw during SBRT",
          evidence: { docId: "rv-doc-cc-sbrt", quote: "CEA: 6.2 ng/mL (H)" },
        },
        {
          id: "rv-cea-5",
          date: "2025-04-10",
          value: 5.8,
          flag: "H",
          note: "Nadir on maint",
          evidence: { docId: "rv-doc-ct-sd", quote: "CEA: 5.8 ng/mL (H)" },
        },
        {
          id: "rv-cea-6",
          date: "2025-09-12",
          value: 12.1,
          flag: "H",
          note: "Pneumonitis admit",
          evidence: { docId: "rv-doc-disch-pneum", quote: "CEA: 12.1 ng/mL (H)" },
        },
        {
          id: "rv-cea-7",
          date: "2026-04-14",
          value: 34.2,
          flag: "H",
          note: "Progression spike",
          evidence: { docId: "rv-doc-cc-pet-prog", quote: "CEA: 34.2 ng/mL (H)" },
        },
        {
          id: "rv-cea-8",
          date: "2026-10-22",
          value: 11.8,
          flag: "H",
          note: "Responding on 2L",
          evidence: { docId: "rv-doc-2l-fu", quote: "CEA: 11.8 ng/mL (H)" },
        },
      ],
    },
    {
      id: "rv-lab-anc",
      metric: "ANC",
      unit: "K/uL",
      referenceLow: 1.5,
      isPrimaryMarker: false,
      points: [
        {
          id: "rv-anc-1",
          date: "2024-04-15",
          value: 5.4,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-base-pet", quote: "ANC: 5.4 K/uL" },
        },
        {
          id: "rv-anc-2",
          date: "2024-05-02",
          value: 4.8,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-1l-start", quote: "ANC: 4.8 K/uL" },
        },
        {
          id: "rv-anc-3",
          date: "2024-07-18",
          value: 1.1,
          flag: "L",
          note: "C3 nadir (Gr2 neutropenia)",
          evidence: { docId: "rv-doc-c3-mod", quote: "ANC: 1.1 K/uL (L)" },
        },
        {
          id: "rv-anc-4",
          date: "2024-08-14",
          value: 2.8,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-c3-mod", quote: "ANC: 2.8 K/uL" },
        },
        {
          id: "rv-anc-5",
          date: "2025-04-10",
          value: 3.6,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-ct-sd", quote: "ANC: 3.6 K/uL" },
        },
        {
          id: "rv-anc-6",
          date: "2025-09-12",
          value: 6.2,
          flag: "NORMAL",
          note: "On IV/PO steroids",
          evidence: { docId: "rv-doc-disch-pneum", quote: "ANC: 6.2 K/uL (on steroids)" },
        },
        {
          id: "rv-anc-7",
          date: "2026-04-14",
          value: 4.1,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-cc-pet-prog", quote: "ANC: 4.1 K/uL" },
        },
        {
          id: "rv-anc-8",
          date: "2026-07-16",
          value: 1.3,
          flag: "L",
          note: "2L Docetaxel nadir",
          evidence: { docId: "rv-doc-2l-fu", quote: "ANC: 1.3 K/uL (L)" },
        },
        {
          id: "rv-anc-9",
          date: "2026-10-22",
          value: 3.1,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-2l-fu", quote: "ANC: 3.1 K/uL" },
        },
      ],
    },
    {
      id: "rv-lab-cr",
      metric: "Creatinine",
      unit: "mg/dL",
      referenceHigh: 1.3,
      isPrimaryMarker: false,
      points: [
        {
          id: "rv-cr-1",
          date: "2024-04-15",
          value: 0.9,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-base-pet", quote: "Creatinine: 0.9 mg/dL" },
        },
        {
          id: "rv-cr-2",
          date: "2024-05-02",
          value: 1.0,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-1l-start", quote: "Creatinine: 1.0 mg/dL" },
        },
        {
          id: "rv-cr-3",
          date: "2024-08-14",
          value: 1.1,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-c3-mod", quote: "Creatinine: 1.1 mg/dL" },
        },
        {
          id: "rv-cr-4",
          date: "2024-11-12",
          value: 1.0,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-cc-sbrt", quote: "Creatinine: 1.0 mg/dL" },
        },
        {
          id: "rv-cr-5",
          date: "2025-04-10",
          value: 1.1,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-ct-sd", quote: "Creatinine: 1.1 mg/dL" },
        },
        {
          id: "rv-cr-6",
          date: "2025-09-12",
          value: 1.2,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-disch-pneum", quote: "Creatinine: 1.2 mg/dL" },
        },
        {
          id: "rv-cr-7",
          date: "2026-04-14",
          value: 1.0,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-cc-pet-prog", quote: "Creatinine: 1.0 mg/dL" },
        },
        {
          id: "rv-cr-8",
          date: "2026-10-22",
          value: 1.1,
          flag: "NORMAL",
          evidence: { docId: "rv-doc-2l-fu", quote: "Creatinine: 1.1 mg/dL" },
        },
      ],
    },
  ],
  diseaseEvents: [
    {
      id: "rv-dis-bx",
      type: "pathology",
      modality: "Biopsy/NGS",
      date: "2024-04-08",
      origin: "VA_CPRS",
      response: "baseline",
      oneLineImpression: "RUL adenocarcinoma; PD-L1 60%, KRAS G12C+, EGFR/ALK neg",
      evidence: {
        docId: "rv-doc-path-ngs",
        quote: "Invasive lung adenocarcinoma, acinar predominant, moderately differentiated.",
      },
    },
    {
      id: "rv-dis-pet0",
      type: "imaging",
      modality: "PET-CT",
      date: "2024-04-15",
      origin: "VA_CPRS",
      response: "baseline",
      oneLineImpression: "RUL mass 4.8 cm (SUV 14.2), station 7 node, T8 met",
      measurements: "RUL 4.8 cm",
      evidence: {
        docId: "rv-doc-base-pet",
        quote:
          "Stage IVB (cT2bN2M1c) NSCLC with RUL primary (4.8 cm), mediastinal nodal involvement, and solitary T8 osseous metastasis.",
      },
    },
    {
      id: "rv-dis-ct1",
      type: "imaging",
      modality: "CT Chest/Abd",
      date: "2024-08-12",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Partial Response on 1L (RUL 4.8 → 2.6 cm, -46%)",
      measurements: "RUL 2.6 cm",
      evidence: {
        docId: "rv-doc-c3-mod",
        quote:
          "RUL primary mass decreased from 4.8 cm to 2.6 cm (RECIST Partial Response, -46%).",
      },
    },
    {
      id: "rv-dis-ct2",
      type: "imaging",
      modality: "CT Chest/Abd",
      date: "2025-04-10",
      origin: "VA_CPRS",
      response: "stable",
      oneLineImpression: "Stable disease on maintenance (RUL 2.5 cm), no pneumonitis",
      measurements: "RUL 2.5 cm",
      evidence: {
        docId: "rv-doc-ct-sd",
        quote: "Stable disease (RUL mass 2.5 cm), no evidence of progression or pneumonitis.",
      },
    },
    {
      id: "rv-dis-pet-prog",
      type: "imaging",
      modality: "PET-CT",
      date: "2026-04-16",
      origin: "COMMUNITY_CARE",
      response: "progression",
      oneLineImpression: "Progression: RUL 2.5 → 3.9 cm + NEW L adrenal met (1.9 cm)",
      measurements: "RUL 3.9 cm, L adr 1.9 cm",
      evidence: {
        docId: "rv-doc-cc-pet-prog",
        quote:
          "Radiographic disease progression in RUL primary (2.5 cm -> 3.9 cm) and new left adrenal metastasis.",
      },
    },
    {
      id: "rv-dis-ct3",
      type: "imaging",
      modality: "CT Chest/Abd",
      date: "2026-10-19",
      origin: "VA_CPRS",
      response: "response",
      oneLineImpression: "Partial Response on 2L Docetaxel (RUL 3.9 → 2.4 cm)",
      measurements: "RUL 2.4 cm, L adr 1.0 cm",
      evidence: {
        docId: "rv-doc-2l-fu",
        quote: "RUL mass decreased from 3.9 cm to 2.4 cm.",
      },
    },
  ],
  clinicalEvents: [
    {
      id: "rv-clin-neut",
      type: "toxicity",
      date: "2024-07-18",
      origin: "VA_CPRS",
      label: "Gr2 Neutropenia",
      ctcaeGrade: 2,
      intervention: "C4 delayed 7d; Carboplatin reduced 20%",
      evidence: {
        docId: "rv-doc-c3-mod",
        quote:
          "07/18/2024 nadir labs: ANC: 1.1 K/uL (L) — Grade 2 neutropenia without fever; delayed C4 by 7 days.",
      },
    },
    {
      id: "rv-clin-pneum",
      type: "toxicity",
      date: "2025-09-08",
      origin: "VA_CPRS",
      label: "Gr3 Pneumonitis",
      ctcaeGrade: 3,
      intervention: "IV methylprednisolone → 6-wk taper; Pembro permanently stopped",
      evidence: {
        docId: "rv-doc-disch-pneum",
        quote:
          "Assessment: Grade 3 immune-mediated pneumonitis secondary to pembrolizumab. Pembrolizumab is permanently discontinued; do not re-challenge with checkpoint inhibitor.",
      },
    },
    {
      id: "rv-clin-admit",
      type: "hospitalization",
      date: "2025-09-12",
      origin: "VA_CPRS",
      label: "4-day Inpatient Stay",
      intervention: "SpO2 88% → weaned to RA 95% on steroids + PJP prophylaxis",
      evidence: {
        docId: "rv-doc-disch-pneum",
        quote: "ADMISSION: 09/08/2025 — DISCHARGE: 09/12/2025 (4-day inpatient stay)",
      },
    },
    {
      id: "rv-clin-neuro",
      type: "toxicity",
      date: "2026-10-22",
      origin: "VA_CPRS",
      label: "Gr2 Neuropathy",
      ctcaeGrade: 2,
      intervention: "Docetaxel reduced 20% (75 → 60 mg/m2) starting C7",
      evidence: {
        docId: "rv-doc-2l-fu",
        quote:
          "Patient reports worsening Grade 2 peripheral sensory neuropathy in fingers and toes (difficulty buttoning shirts). Docetaxel dose reduced 20% from 75 mg/m2 to 60 mg/m2 starting Cycle 7.",
      },
    },
  ],
  quickPrompts: [
    {
      id: "rv-qa-stop",
      promptLabel: "Why were prior therapies stopped?",
      question: "Why were prior systemic therapies stopped or dose-reduced?",
      keywords: ["stop", "stopped", "discontinued", "pembro", "pembrolizumab", "carboplatin", "docetaxel", "dose", "reduced", "why"],
      answer:
        "1L maintenance Pembrolizumab was permanently discontinued in September 2025 due to Grade 3 immune-mediated pneumonitis (requiring a 4-day inpatient admission and steroid taper; Pemetrexed was also held) [1]. Earlier, Carboplatin was reduced 20% for Cycle 4 after Grade 2 neutropenia (ANC 1.1) [2], and 2L Docetaxel was reduced 20% (75 → 60 mg/m2) in October 2026 for Grade 2 peripheral neuropathy [3].",
      citations: [
        {
          docId: "rv-doc-disch-pneum",
          quote:
            "Assessment: Grade 3 immune-mediated pneumonitis secondary to pembrolizumab. Pembrolizumab is permanently discontinued; do not re-challenge with checkpoint inhibitor.",
          label: "Pulm/Discharge 09/2025",
        },
        {
          docId: "rv-doc-c3-mod",
          quote:
            "Carboplatin dose reduced 20% (AUC 5 to AUC 4) for Cycle 4 due to Grade 2 neutropenia (ANC 1.1).",
          label: "Onc Note 08/2024",
        },
        {
          docId: "rv-doc-2l-fu",
          quote:
            "Docetaxel dose reduced 20% from 75 mg/m2 to 60 mg/m2 starting Cycle 7.",
          label: "Onc Note 10/2026",
        },
      ],
      highlightedEventIds: ["rv-tx-1l-maint", "rv-clin-pneum", "rv-clin-neut", "rv-clin-neuro", "rv-tx-2l-doce"],
    },
    {
      id: "rv-qa-echo",
      promptLabel: "Baseline cardiac / echo?",
      question: "Does he have a baseline echocardiogram or cardiac history?",
      keywords: ["echo", "cardiac", "heart", "lvef", "ejection", "tte", "baseline", "cardiology"],
      answer:
        "Yes. A baseline transthoracic echocardiogram on 04/12/2024 showed preserved systolic function with LVEF 52% (Simpson biplane), Grade 1 diastolic dysfunction, mild concentric LVH, and no pericardial effusion — cleared for systemic therapy [1].",
      citations: [
        {
          docId: "rv-doc-echo",
          quote: "Left ventricular ejection fraction (LVEF) estimated at 52% by Simpson biplane.",
          label: "VA Echo 04/2024",
        },
      ],
      highlightedEventIds: ["rv-flag-lvef"],
    },
    {
      id: "rv-qa-cc",
      promptLabel: "All Community Care records",
      question: "Summarize all outside VA Community Care records for this patient.",
      keywords: ["community", "care", "outside", "external", "pdf", "cascade", "olympic", "sbrt", "pet"],
      answer:
        "There are 2 outside VA Community Care records on file: (1) Cascade Community Cancer Center (11/18/2024) documenting T8 spine SBRT (24 Gy in 2 fx, completed 11/14/2024 without acute neurologic toxicity) [1]; and (2) Olympic Diagnostic Imaging (04/16/2026) restaging PET-CT showing progression in the RUL mass (2.5 → 3.9 cm) plus a new 1.9 cm left adrenal metastasis [2].",
      citations: [
        {
          docId: "rv-doc-cc-sbrt",
          quote:
            "Delivered stereotactic body radiation therapy (SBRT) to the T8 vertebral body metastasis: 24 Gy in 2 fractions completed 11/14/2024 without acute neurologic toxicity.",
          label: "CommCare SBRT 11/2024",
        },
        {
          docId: "rv-doc-cc-pet-prog",
          quote:
            "Radiographic disease progression in RUL primary (2.5 cm -> 3.9 cm) and new left adrenal metastasis.",
          label: "CommCare PET 04/2026",
        },
      ],
      highlightedEventIds: ["rv-tx-sbrt", "rv-dis-pet-prog", "rv-flag-sbrt"],
    },
    {
      id: "rv-qa-rad-tox",
      promptLabel: "Past radiation & toxicities",
      question: "What prior radiation and treatment toxicities has he experienced?",
      keywords: ["radiation", "sbrt", "t8", "toxicity", "toxicities", "adverse", "side", "effect", "neuropathy", "pneumonitis", "neutropenia"],
      answer:
        "Prior radiation consists of T8 spine SBRT (24 Gy / 2 fx, 11/2024, cord max 13.8 Gy) via Community Care [1]. Major toxicities include Grade 2 neutropenia (07/2024), Grade 3 immune-mediated pneumonitis with a 4-day inpatient stay (09/2025) [2], and Grade 2 peripheral sensory neuropathy on 2L Docetaxel (10/2026) [3].",
      citations: [
        {
          docId: "rv-doc-cc-sbrt",
          quote: "Spinal cord max D0.03cc: 13.8 Gy (within constraint).",
          label: "CommCare SBRT 11/2024",
        },
        {
          docId: "rv-doc-disch-pneum",
          quote: "ADMISSION: 09/08/2025 — DISCHARGE: 09/12/2025 (4-day inpatient stay)",
          label: "Discharge 09/2025",
        },
        {
          docId: "rv-doc-2l-fu",
          quote:
            "Patient reports worsening Grade 2 peripheral sensory neuropathy in fingers and toes (difficulty buttoning shirts). Docetaxel dose reduced 20% from 75 mg/m2 to 60 mg/m2 starting Cycle 7.",
          label: "Onc Note 10/2026",
        },
      ],
      highlightedEventIds: ["rv-tx-sbrt", "rv-clin-neut", "rv-clin-pneum", "rv-clin-admit", "rv-clin-neuro"],
    },
  ],
};
