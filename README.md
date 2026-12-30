# OncoSnap

A visual **VA Oncology Timeline & Click-to-Proof Chart Companion** prototype built for community medical oncologists.

OncoSnap turns fragmented VA CPRS progress notes and outside Community Care records into a single-screen, synchronized oncology timeline paired with **Ask the Chart** Q&A and exact click-to-proof source citations.

> **Important:** This prototype uses **100% synthetic (fake) patient data** — no real PHI is stored or processed.

## Roadmap

See [PLAN.md](./PLAN.md) for the full checkpointed, step-by-step build and test plan (Chunks 0–6) designed so work can be verified, rolled back, or resumed at any checkpoint.

## Planned Architecture

- **Frontend / API:** Next.js (App Router, TypeScript, Tailwind CSS), deployable free on Vercel.
- **Data Model:** Static 2-layer synthetic VA charts (`SourceDocument` raw notes + structured timeline events with verbatim `EvidenceRef` proof links).
- **Search & LLM:** Works out-of-the-box in **Offline Demo** mode (local hybrid search + precomputed responses). Automatically upgrades to **Gemini Live** (`gemini-2.5-flash-lite`) for free-form Q&A and live **+ Ingest New Note** extraction when you configure `.env.local` (added in **Chunk 1**).
- **VA Privacy Story:** The LLM layer sits behind a thin, pluggable server adapter so a future VA deployment can point to an internal/on-prem endpoint with a single config change.

## Getting Started

The Next.js app and `.env.example` template will be scaffolded in **Chunk 1**. Once scaffolded, you will copy `.env.example` to `.env.local` and optionally add your `GEMINI_API_KEY`.
