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

Includes a **12-patient synthetic VA oncology & hematology clinic panel** (searchable switcher with `<` / `>` stepping):
1. **Robert Vance (68M)** — Stage IV NSCLC (`PD-L1 60%`, `KRAS G12C+`, Gr3 pneumonitis, 2L Docetaxel)
2. **James Miller (72M)** — mCRPC (`BRCA2+`, pelvic EBRT, 2L Olaparib)
3. **Patricia Morales (61F)** — HER2+ mBC (cerebellar SRS, Gr1 ILD watch, 2L T-DXd)
4. **David Kowalski (66M)** — mCRC `RAS WT` (outside colectomy/wedge, 2L FOLFIRI + Panitumumab)
5. **Raymond Carter (64M)** — HCC Child-Pugh A (outside Y-90, varices, 2L Lenvatinib)
6. **Thomas Washington (70M)** — Stage IV ccRCC (solitary kidney, Gr3 IO hepatitis, 2L Cabozantinib)
7. **Evelyn Brooks (58F)** — mTNBC `HER2-low` (outside chest wall RT, 2L Sacituzumab)
8. **Marcus Bell (63M)** — Recurrent HPV+ H&N SCC (outside IMRT/PEG, IO hypothyroidism, 1L Pembro)
9. **Gregory Alvarez (67M)** — mUC `FGFR3+` (outside cystectomy/conduit, 1L EV + Pembro)
10. **Kenneth O'Connor (65M)** — Stage IV PDAC (outside biliary stent, mFOLFIRINOX → Gem/nab-Pac)
11. **Charles Bennett (69M)** — Multiple Myeloma IgG κ (`t(11;14)+`, outside ASCT, 2L K-Dd)
12. **Walter Nguyen (74M)** — CLL `del(17p)+` (outside LN biopsy, TLS ramp-up, 2L Ven + Obin)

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

## Roadmap & Checkpoints

See [PLAN.md](./PLAN.md) for the completed step-by-step build and test checkpoints (Chunks 0–6).
