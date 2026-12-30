# OncoSnap — Checkpointed Build & Test Plan

> **Goal:** Build a polished, interactive prototype of **OncoSnap** — a visual oncology timeline and click-to-proof chart companion tailored for a community **VA medical oncologist** — using 100% synthetic (fake) patient data, zero-database static JSON, offline-first local search, and a pluggable Gemini API integration designed for a future 1-line swap to VA-hosted / on-prem LLMs.

---

## Project Overview & Architecture

### Tech Stack
- **Framework:** Next.js (App Router, TypeScript, Tailwind CSS) — lightweight, Chromebook-friendly (no Docker or local GPU required).
- **Testing:** Vitest + TypeScript strict typecheck (`npm run typecheck && npm test && npm run build`).
- **Deployment Target:** Vercel (free tier) for an instant shareable HTTPS demo link.
- **Data Storage:** Static structured JSON + raw note text committed to the repo (zero database ops for the 2-patient synthetic demo).
- **AI / Search Layer (Pluggable):**
  - **Offline-first fallback:** Fast in-memory keyword/hybrid search + precomputed quick-prompt answers so the app works reliably with zero API key or flaky clinic Wi-Fi.
  - **Live LLM mode:** Server-side adapter (`src/lib/llm.ts`) using `GEMINI_API_KEY` from `.env.local` (defaulting to `gemini-2.5-flash-lite`). Structured behind a thin interface so VA production can swap to an internal/on-prem OpenAI-compatible endpoint (e.g., Azure Gov / local vLLM) with a single config change.

### 2-Layer Data Model
1. **Raw Evidence Layer (`SourceDocument`)**: Unstructured VA CPRS progress notes, pathology/NGS reports, radiology impressions, lab notes, and outside VA Community Care PDFs (`origin: "VA_CPRS" | "COMMUNITY_CARE"`).
2. **Structured Oncology Layer**: Normalized timeline entities driving the UI:
   - `PatientSnapshot` — 10-second header (demographics, diagnosis/stage, current line, ECOG, biomarkers, safety flags).
   - `TreatmentEvent` — Swimlane 1 Gantt duration bars (systemic therapy, radiation, surgery, cycles, stop reasons, dose modifications).
   - `LabSeries` — Swimlane 2 aligned trend line (PSA, CEA, ANC, Hgb, Creatinine, etc.).
   - `DiseaseEvent` — Swimlane 3 scan & pathology milestones (response/stable/progression).
   - `ClinicalEvent` — Swimlane 4 toxicities, ER visits, and hospitalizations.
3. **Click-to-Proof Contract (`EvidenceRef`)**: Every extracted clinical fact, biomarker, safety flag, timeline event, and LLM citation carries an exact `doc_id` + verbatim `quote_snippet` that opens and highlights the exact text in the source document.

---

## Progress Tracker

| Chunk | Title | Status | Test Gate |
| :--- | :--- | :--- | :--- |
| **Chunk 0** | Repo Sync, Plan & Baseline Commit | [x] Done | Remote `origin/main` verified via `git ls-remote` |
| **Chunk 1** | Next.js App Scaffold, Test Harness & `.env` Setup | [x] Done | `typecheck`, `test`, `build`, HTTP 200 on `/` |
| **Chunk 2** | Data Model & Synthetic VA Oncology Charts (2 Patients) | [x] Done | Schema + 100% verbatim `EvidenceRef` match tests |
| **Chunk 3** | Core UI: 10-Second Snapshot Header + Visual Timeline | [ ] Pending | Timeline scale/filter tests + visual check |
| **Chunk 4** | Zone D: Click-to-Proof Viewer & Offline Chart Search | [ ] Pending | Search/citation tests + zero-API-key manual test |
| **Chunk 5** | Live Gemini API Integration (Q&A + Live Note Ingest) | [ ] Pending | Parser/quote-verifier tests + live Gemini API test |
| **Chunk 6** | Polish, Vercel Deployment & Demo Readiness | [ ] Pending | Full suite + deployed Vercel URL end-to-end check |

---

## Detailed Chunks & Checkpoints

### Chunk 0 — Repo Sync, Plan & Baseline Commit
- **Scope:**
  - Sync local `/home/akulshi04/Oncology` repository with `https://github.com/arinkulshi/onco_snap.git` on branch `main`.
  - Remove placeholder `test.txt`.
  - Commit and push `PLAN.md` and `README.md` as the clean baseline rollback point.
  - *(Optional)* Mirror `PLAN.md` into a Google Doc once the Google Docs plugin is connected.
- **Test Checkpoint:**
  - `git status` shows `main` up to date with `origin/main` and clean working tree.
  - `git ls-remote origin` confirms remote `refs/heads/main` matches local `HEAD`.
- **Rollback Point:** Baseline commit on `main`.

---

### Chunk 1 — Next.js App Scaffold, Test Harness & `.env` Setup
- **Scope:**
  - Scaffold Next.js (App Router, TypeScript, Tailwind CSS) in `/home/akulshi04/Oncology`.
  - Add Vitest and npm scripts: `typecheck`, `test`, `build`.
  - Add `.env.example` containing:
    - `GEMINI_API_KEY=`
    - `GEMINI_MODEL=gemini-2.5-flash-lite`
    - `LLM_MODE=auto` *(supports `auto | live | offline`)*
  - Ensure `.env*` (except `.env.example`) is in `.gitignore`.
  - Render a minimal landing shell displaying the app title (**OncoSnap**) and a live status indicator (`Offline Demo` vs `Gemini Live`).
- **User Action Needed After Chunk 1:** Copy `.env.example` to `.env.local` and paste your Gemini API key when ready for live LLM testing (Chunks 1–4 work without it).
- **Test Checkpoint:**
  - `npm run typecheck && npm test && npm run build` passes cleanly.
  - Local dev server returns HTTP `200` on `/`.
  - Commit and push `feat: scaffold Next.js app, Vitest, and env template`.

---

### Chunk 2 — Data Model & Synthetic VA Oncology Charts (2 Patients)
- **Scope:**
  - Implement strict TypeScript schemas in `src/types/oncology.ts` covering `SourceDocument`, `EvidenceRef`, `PatientSnapshot`, `TreatmentEvent`, `LabSeries`, `DiseaseEvent`, `ClinicalEvent`, and `PatientChart`.
  - Create two hyper-realistic, 100% synthetic VA oncology patient charts mixing messy CPRS progress notes and outside VA Community Care records:
    1. **Robert Vance (68M)** — Stage IV Lung Adenocarcinoma (NSCLC)
       - Biomarkers: `PD-L1 60%`, `KRAS G12C+`, `EGFR-`, `ALK-`.
       - Trajectory: 1L Carboplatin/Pemetrexed/Pembrolizumab -> outside Community Care spine SBRT -> Grade 3 immune-mediated pneumonitis (hospitalized, steroids, Pembro discontinued) -> PET progression -> 2L Docetaxel responding.
       - Labs: CEA and ANC trends over time.
    2. **James Miller (72M)** — Metastatic Castration-Resistant Prostate Cancer (mCRPC)
       - Biomarkers: `BRCA2+`.
       - Trajectory: Prior outside Community Care pelvic radiation -> ADT + Abiraterone -> PSA nadir then biochemical/radiographic progression -> Olaparib.
       - Safety Flags & Labs: Cardiac/renal flags, PSA and Hgb trends over time.
- **Test Checkpoint:**
  - Automated Vitest suite validates:
    - Schema integrity for both patients (dates, categories, non-empty fields, origin tags).
    - **100% verbatim substring match** of every single `EvidenceRef.quote_snippet` inside its referenced `SourceDocument.raw_text`.
  - `npm run typecheck && npm test` passes.
  - Commit and push `feat: add oncology data model and 2 synthetic VA charts`.

---

### Chunk 3 — Core UI: 10-Second Snapshot Header + Synchronized Visual Timeline
- **Scope:**
  - Patient Switcher (`Robert Vance — NSCLC` / `James Miller — mCRPC`).
  - **Zone A (10-Second Oncology Snapshot Header):** Diagnosis, stage, current line, ECOG, clickable Biomarker chips, and clickable Safety Flag pills.
  - **Zone B (Controls Bar):** Zoom presets (`6M | 1Y | 3Y | All`), source origin toggles (`VA CPRS` / `Community Care`), and lab metric selector (e.g., `CEA` / `ANC` or `PSA` / `Hgb`).
  - **Zone C (Synchronized Visual Timeline):** 4 vertically stacked swimlanes locked to a single shared horizontal time axis:
    1. **Treatments:** Gantt duration bars with `CommCare` badges, cycle counts, stop reasons, and dose-modification markers.
    2. **Tumor Marker / Key Lab:** Aligned trend line with hover tooltips and abnormal highlights.
    3. **Scans & Pathology:** Color-coded milestone nodes (baseline, response, stable, progression, biopsy/NGS).
    4. **Toxicities & Admissions:** Alert badges for CTCAE toxicities, ER visits, and hospitalizations.
- **Test Checkpoint:**
  - Unit tests for timeline scale math, zoom windows, and `VA_CPRS` / `COMMUNITY_CARE` filtering.
  - `npm run typecheck && npm test && npm run build` passes.
  - Visual smoke check in browser / dev server confirming axis alignment and responsive layout.
  - Commit and push `feat: build snapshot header and synchronized 4-swimlane timeline`.

---

### Chunk 4 — Zone D: Click-to-Proof Viewer & Offline Chart Search
- **Scope:**
  - Right-hand Context Panel (**Zone D**) with two tabs:
    1. **Source Proof:** Auto-opens whenever the user clicks any timeline bar, dot, flag, biomarker chip, or citation `[n]`. Displays full raw CPRS note or Community Care record with a yellow highlight and auto-scroll directly to the exact cited sentence.
    2. **Ask the Chart:** Implements fast local hybrid search (`src/lib/search.ts`) over raw document chunks + structured events, paired with 1-click clinical quick-prompts:
       - *Why were prior therapies stopped?*
       - *Baseline cardiac / echo history?*
       - *All outside Community Care records*
       - *Past radiation & toxicities*
       Answers include clickable `[1]` citation pills and bi-directional highlighting of relevant timeline events.
- **Test Checkpoint:**
  - Unit tests for local hybrid search ranking, citation mapping, and highlight slicing.
  - Manual verification with **no API key** confirming full offline, zero-network chart exploration and click-to-proof highlighting.
  - `npm run typecheck && npm test && npm run build` passes.
  - Commit and push `feat: add click-to-proof source viewer and offline Ask the Chart`.

---

### Chunk 5 — Live Gemini API Integration (Q&A + Live "+ Ingest Note")
- **Scope:**
  - Pluggable server-side LLM adapter (`src/lib/llm.ts`) calling Gemini (`GEMINI_API_KEY`, default `gemini-2.5-flash-lite`) with automatic fallback to offline mode when unconfigured or rate-limited.
  - `POST /api/ask`: Grounded JSON response with **server-side verbatim quote verification** so hallucinated quotes cannot pass through as valid citations.
  - `POST /api/ingest` + **"+ Ingest New Note"** modal: Paste a messy CPRS progress note or outside Community Care PDF excerpt (includes 2 clickable sample messy notes for live demos) to extract structured event(s) and plot them immediately onto the visual timeline with a clickable source citation.
- **Test Checkpoint:**
  - Unit tests for JSON response parsing, server-side quote verification (rejects fabricated quotes), and offline fallback handling.
  - Live test with `GEMINI_API_KEY` set in `.env.local`: verify free-form clinical Q&A and live note ingestion onto the timeline.
  - `npm run typecheck && npm test && npm run build` passes.
  - Commit and push `feat: add Gemini grounded Q&A and live note ingestion`.

---

### Chunk 6 — Polish, Vercel Deployment & Demo Readiness
- **Scope:**
  - Keyboard shortcut (`/`) to focus **Ask the Chart**.
  - Subtle persistent banner noting **100% Synthetic Demo Data — No PHI**.
  - **"VA On-Prem Architecture"** info modal explaining how the OpenAI-compatible/pluggable LLM layer swaps to VA-hosted/local infrastructure with a 1-line config change.
  - Production build verification and Vercel free-tier deployment guide/setup (setting `GEMINI_API_KEY` securely as a Vercel environment variable).
- **Test Checkpoint:**
  - Full `npm run typecheck && npm test && npm run build` passes cleanly.
  - End-to-end verification on the live deployed Vercel URL (both patients, timeline interactions, proof highlighting, search, and live note ingestion).
  - Commit and push `chore: polish UX and finalize Vercel deployment setup`.

---

## How to Resume After Token/Session Reset

1. Read `PLAN.md` from top to bottom and check the **Progress Tracker** table.
2. Run `git log --oneline -n 5 && git status` to confirm the last committed checkpoint and clean working tree.
3. Continue from the next unchecked (`[ ]`) chunk, verifying its **Test Checkpoint** before committing and pushing.
