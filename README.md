# MBC Atlas: Stage 4 Breast Cancer Research & Learning Guide

An open-source, calm, evidence-backed web guide designed to help patients, caregivers, researchers, and allies understand modern Stage 4 (metastatic) breast cancer treatments, biomarkers, cure-oriented research, clinical trials, and practical ways to support scientific progress.

## Mission

Stage 4 breast cancer information online is often either outdated, overwhelming, or filled with sensational claims. MBC Atlas aims to provide a clear, peaceful, and scientifically honest companion that:

- Explains subtypes, biomarkers, approved therapies, and supportive care in plain language without walls of clinical jargon.
- Tracks frontier cure research (including dormancy clearance, blood-based resistance interception, immune therapies, and treatment-free remission trials) with direct citations to peer-reviewed publications and trial registries.
- Helps patients prepare for oncology appointments with printable handouts, checklists, and local-only browser storage (no accounts, no tracking, and no server-side health data collection).
- Connects anyone who wants to help with verified research registries, Stage 4 research funds, and free clinical trial navigation services.

## Strict Medical Disclaimer

**This project is strictly for educational and informational purposes. It is NOT medical advice, diagnosis, or treatment guidance.**

- Never start, stop, or change any medication, scan schedule, or clinical trial decision based on content from this website.
- Always review pathology results, genomic reports, symptom changes, and clinical trial eligibility with a qualified oncology team.
- If you or someone you care for experiences urgent symptoms (such as fever during therapy, sudden shortness of breath, new severe weakness, or sudden confusion), contact your oncology triage line or local emergency services immediately.

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v3 with a warm, low-glare daylight and evening reading palette
- **Icons:** Lucide React
- **Architecture:** Static and server-rendered pages backed by structured TypeScript datasets in `src/data/`

## Local Development

### Prerequisites

- Node.js 18.18 or later (Node.js 20 LTS recommended)
- npm (included with Node.js)

### Setup and Commands

Run all commands from the `web` directory:

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server (http://localhost:3000)
npm run dev

# 3. Create an optimized production build (also runs TypeScript & lint verification)
npm run build

# 4. Preview the production build locally
npm run start
```

Optional helper scripts available in `package.json`:

- `npm run lint`: Run Next.js ESLint checks.
- `npm run alt`: Run the local development server on port `3001`.

## Deployment Guide

Because MBC Atlas has no required database, API keys, or third-party backend dependencies, it deploys cleanly to any Node.js or Next.js host.

### Option 1: Deploy to Vercel (Recommended)

**Via Git Import (1-Click Dashboard Setup):**

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Open [vercel.com/new](https://vercel.com/new) and import the repository.
3. Set the **Root Directory** to `web`.
4. Leave the default Next.js build settings (`npm run build`) and click **Deploy**.

**Via Vercel CLI:**

```bash
npm install -g vercel
cd web
vercel
# Deploy to production when ready:
vercel --prod
```

### Option 2: Self-Hosted Node.js Server

```bash
cd web
npm ci
npm run build
PORT=3000 npm run start
```

Place the Node process behind a reverse proxy such as Nginx, Caddy, or Cloudflare Tunnel with HTTPS enabled.

## Data Verification & Contribution Guidelines

Scientific integrity and emotional respect are the core standards of this repository. Every pull request that adds or updates clinical content must follow these rules.

### 1. Mandatory Primary Citations

Every scientific claim, trial outcome, drug approval, or biomarker recommendation must include at least one verifiable primary identifier:

- **Peer-reviewed publications:** Verified PubMed ID (`pmid`) and/or `doi` linking to PubMed (`https://pubmed.ncbi.nlm.nih.gov/...`) or Crossref (`https://doi.org/...`).
- **Clinical trials:** Official ClinicalTrials.gov identifier (`NCT...`) or EU CTIS identifier, with recruitment status verified directly against the registry.
- **Guidelines and organizations:** Official URLs from recognized authorities (such as NCCN, ESMO, ASCO, FDA, EMA, DBCG, or registered 501(c)(3) / national cancer charities).

Do not copy statistics from secondary news summaries, blog posts, or unverified AI outputs without checking the original paper or registry record first.

### 2. Calm, Grounded, and Respectful Language

People reading this site may be newly diagnosed, waiting for scan results, or caring for a loved one. All UI copy and dataset entries must follow these tone standards:

- **No sensationalism or miracle-cure headlines:** Clearly distinguish preclinical research, early-phase trials, and established standard-of-care therapies.
- **No toxic positivity or blame:** Avoid phrases that imply mindset alone cures cancer or pressure readers into "fighting" language.
- **Plain language first:** Explain medical terms gently and put practical takeaways before technical details.
- **No unverified complementary cure claims:** Integrative care entries should focus strictly on evidence-based symptom and quality-of-life support alongside oncology care.

### 3. Project Structure & Pull Request Checklist

Structured datasets live under `src/data/`:

- `src/data/atlas.ts`: Subtypes, therapies, landmark trials, biomarkers, frontier papers, side effects, myths, and glossary terms.
- `src/data/roadmap.ts`: Curative research roadmap milestones and recruiting trial records.
- `src/data/shareAndAction.ts`: Printable fact sheets, share snippets, multilingual starters, and verified action organizations.

Before opening a pull request:

1. Verify every new PMID, DOI, NCT ID, and external URL manually.
2. Confirm TypeScript compiles cleanly with zero errors via `npm run build`.
3. Confirm both default daylight mode and Evening reading mode preserve comfortable contrast and readability.
4. Keep patient privacy intact: never introduce analytics trackers, advertising pixels, or external form submissions that transmit personal health information.
