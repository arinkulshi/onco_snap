# OncoSnap

A visual **VA Oncology Timeline & Click-to-Proof Chart Companion** prototype built for community medical oncologists.

OncoSnap turns fragmented VA CPRS progress notes and outside Community Care records into a single-screen, synchronized oncology timeline paired with **Ask the Chart** Q&A, live note ingestion, and exact click-to-proof source citations.

> **Synthetic Demo Only:** Every patient, note, lab, and scan in this repository is **100% synthetic (fake)** — zero real PHI is stored or processed.

---

## Features Built

- **Zone A — 10-Second Oncology Snapshot:** Diagnosis, stage, ECOG, current line of therapy, clickable biomarker chips, and severity-coded safety flags.
- **Zone B — Controls:** Zoom presets (`6M | 1Y | 3Y | All`), `VA CPRS` vs. outside `Community Care` source toggles, and lab metric switcher (`CEA / ANC / Creatinine` or `PSA / Hemoglobin / Creatinine`).
- **Zone C — Synchronized 4-Swimlane Timeline:** Treatments (Gantt bars, `CC` badges, amber dose-mod diamonds), aligned tumor marker/lab trend line, Scans & Pathology nodes, and Toxicities/ED/Hospitalizations on one shared horizontal axis.
- **Zone D — Ask the Chart & Source Proof:**
  - **Source Proof:** Full scrollable raw CPRS / Community Care note viewer with auto-scroll yellow `<mark>` highlight and document browser.
  - **Ask the Chart:** Works offline via local hybrid keyword/synonym search + 1-click quick-prompts, and automatically upgrades to **Gemini Live (`gemini-2.5-flash-lite`)** with **server-side verbatim quote verification** (drops hallucinated quotes) and bi-directional timeline highlighting. Press `/` anytime to focus search.
- **Live `+ Ingest Note` Modal:** Paste a messy CPRS note or outside Community Care PDF excerpt (2 sample notes per patient included) to extract and plot new events live onto the timeline.
- **VA On-Prem Architecture Modal:** Explains the 1-line swap from the synthetic demo LLM endpoint to VA-hosted infrastructure (`VA GPT / Azure Gov / local vLLM`) so zero veteran PHI leaves the VA network.

Two synthetic VA patients are included:
1. **Robert Vance (68M)** — Stage IV NSCLC (`PD-L1 60%`, `KRAS G12C+`, outside spine SBRT, Gr3 pneumonitis & Pembro stop, Community Care PET progression, 2L Docetaxel).
2. **James Miller (72M)** — mCRPC (`BRCA2+`, outside pelvic EBRT 68 Gy, ADT + Abiraterone → PSA nadir 0.8, LVEF 48%/PAF, CKD 3a, Community Care PSMA PET progression, 2L Olaparib with Gr3 anemia dose mod).

---

## Run Locally

```bash
npm install
cp .env.example .env.local   # Optional: add GEMINI_API_KEY for live Q&A & ingest
npm run dev                  # Open http://localhost:3000
```

Works fully in **Offline Demo** mode with zero API key.

### Verification Commands

```bash
npm run typecheck   # next typegen && tsc --noEmit
npm test            # Vitest suite (39 tests incl. 108/108 verbatim quote checks)
npm run build       # Production Next.js build
```

---

## Deploy Free on Vercel (3 Steps)

1. Go to [vercel.com/new](https://vercel.com/new) and import `https://github.com/arinkulshi/onco_snap`.
2. Add Environment Variables:
   - `GEMINI_API_KEY` — *(optional; if omitted, app runs cleanly in Offline Demo mode)*
   - `GEMINI_MODEL` — `gemini-2.5-flash-lite`
   - `LLM_MODE` — `auto`
   - `DEMO_PASSWORD` — *(recommended)* any shared passcode you want to give the oncologist so the open internet cannot access the demo or use your API key (leave blank locally to skip login during dev)
3. Click **Deploy** — you get an instant shareable HTTPS link that runs smoothly on any Chromebook, iPad, or clinic browser.

---

## 60-Second VA Oncologist Demo Script

1. **10-Second Orientation:** Open **Robert Vance** — point out the Snapshot header (`PD-L1 60%`, `KRAS G12C+`, `Prior Gr3 Pneumonitis`) and toggle **VA CPRS** off to isolate outside **Community Care** records.
2. **Click-to-Proof:** Click the **Gr3 Pneumonitis** flag or amber dose-mod diamond — `Source Proof` opens and scrolls directly to the highlighted sentence in the raw note.
3. **Ask the Chart (Press `/`):** Click *"Why were prior therapies stopped?"* or ask a free-form question like *"Did he ever have neuropathy or a baseline echo?"* — show the verified `[1]` `[2]` citations and amber timeline spotlight.
4. **Live Note Ingestion + VA Privacy Story:** Click **`+ Ingest Note`** → **`Sample: Outside Brain MRI`** → **`Analyze & Plot on Timeline`**, then click **`VA On-Prem Architecture →`** in the top bar to show how a single config swap moves this inside the VA firewall.

---

## Roadmap & Checkpoints

See [PLAN.md](./PLAN.md) for the completed step-by-step build and test checkpoints (Chunks 0–6).
