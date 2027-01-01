# PICK — Digital FNOL & Evidentiary-Integrity Platform

Institutional B2B2C landing page for **PICK**, a working digital First Notice of Loss (FNOL) and evidentiary-integrity MVP built for Ethiopian insurers.

> **Regulatory Notice:** PICK is an IT and claims-evidence intake software platform only. It does not underwrite risk, assess liability, or adjudicate payouts. Licensed insurers retain 100% regulatory authority under NBE Proclamation No. 746/2012.

## Tech Stack

- **Next.js 15** (App Router, Static Export)
- **React 19** + **TypeScript**
- **Tailwind CSS 4**
- **Lucide React** (inline SVG icons)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run lint
npm run build
```

The static bundle exports to `out/` with `output: "export"` configured in `next.config.ts`. Vercel serves the exported site automatically with no environment variables required.

## Key Sections

- **Sticky Navbar** with English / Amharic (`EN | አማ`) toggle and Demo/MOU modal trigger
- **Hero** with interactive mobile + insurer-triage split preview (Steps 4 & 5)
- **National Market Context Strip** (Ethiopian market context metrics)
- **Problem Statement** (incomplete files & unverified evidence)
- **8-Stage Guided FNOL Pipeline** (interactive stage selector highlighting Stages 4 & 5)
- **Comparison Matrix** (WhatsApp / Telegram vs. Google Form vs. PICK)
- **Interactive Insurer ROI Estimator** & **Provisional Pricing Grid**
- **Two-Stage 12-Week Pilot** & **Regulatory Compliance Overview**
- **Interactive Demo / Evaluation MOU Modal** (double-blind safe, no personal PII)
