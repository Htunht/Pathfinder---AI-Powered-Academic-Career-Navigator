# Project Proposal — Du Wan Kyal (Pathfinder)

*(Submission Deadline: **Wednesday, December 23, 2026** — Complete **16-Point Proposal Format**)*

---

## 1. Project Title
**Du Wan Kyal (Pathfinder): An AI-Powered Academic & Career Navigator for Technological University Freshers**

---

## 2. Selected Track and Sub-field
- **Selected Track:** AI / Software & Web Platform *(Update to match the exact Track label in the official Google Form)*
- **Sub-field:** Educational Technology (EdTech), Decision Support System & Conversational AI Advisor

---

## 3. Project Background / Problem Statement
Grade-12 graduates in Myanmar preparing to enter technological universities consistently face four major challenges when choosing an undergraduate major:
1. **Fragmented Major Information:** Practical details about the 7 engineering and architecture majors (`CE`, `ARCHI`, `CEIT`, `EC`, `EP`, `ME`, `MC`) — including curriculum, difficulty, required skills, and career outlooks — are scattered across informal sources and rarely comparable in one place.
2. **Mismatch Between Passion and Cutoff Scores:** Students often choose majors purely by EMCP (English, Mathematics, Chemistry, Physics) mark ranking rather than genuine interest or aptitude, leading to disengagement or poor academic fit.
3. **Year-to-Year Cutoff Fluctuations:** EMCP admission cutoffs shift every academic year depending on applicant volume and score distributions. Binary "eligible / not eligible" calculators mislead borderline students (e.g., scoring 1–5 marks below the previous year's cutoff).
4. **Lack of Accessible Student Guidance:** Freshers lack a 24/7 bilingual advisor capable of answering practical questions about majors, EMCP scores, laptop timing, study strategies, and alternative pathways without overwhelming them with irrelevant information.

---

## 4. Project Objectives
1. To develop an unbiased **15-question mental-scenario psychometric assessment** (4 shuffled options `A/B/C/D` per question) that uncovers students' subconscious affinity across four balanced domains: `INFRASTRUCTURE`, `ARCHITECTURE`, `TECH`, and `ENERGY`.
2. To build a **dynamic yearly cutoff management system** (`MajorCutoff` table + JSON-based safe `upsert` seed) and a **3-tier admission estimation engine** (`SAFE` / `BORDERLINE` / `STRETCH`).
3. To provide **empathetic Alternative Major Guidance** that suggests domain-related eligible majors whenever a student's score falls below last year's reference cutoff for their preferred major.
4. To deploy **AI DU WAN**, a grounded, bilingual (**Myanmar / English**) conversational AI advisor that treats all 7 majors equally and gives direct, concise answers.
5. To integrate a **Majors Guide**, **Careers Directory**, **Student Resources Hub**, and **Light / Dark Mode** into a single accessible full-stack web platform.

---

## 5. Proposed Solution
**Du Wan Kyal (Pathfinder)** is a full-stack AI web application designed specifically around Technological University (Hmawbi)'s 7 majors (`CE`, `ARCHI`, `CEIT`, `EC`, `EP`, `ME`, `MC`):
- **EMCP & Psychometric Major Test:** Students enter their Grade-12 EMCP subject marks (`0–100` each) and complete 15 subconscious scenario questions (with live scores hidden to prevent biased picking) to reveal their top domain and matched majors.
- **Dynamic Yearly Cutoff Database:** Instead of overwriting a single static number each year, `MajorCutoff` preserves historical academic-year records. Updating next year's cutoffs requires editing `backend/prisma/data/cutoffs.json` and running `npm run seed`.
- **Empathetic Alternative Major Guidance:** For example, if a student shows strong interest in `Civil Engineering (279)` with an EMCP score of `250`, the system transparently notes the gap and recommends related eligible alternatives such as `Mechanical Engineering (246)` and `Electrical Power Engineering (254)`.
- **AI DU WAN Bilingual Advisor (RAG Architecture):** A fair, concise **RAG-based AI Chatbot** built on **FastAPI** + **ChromaDB** + **`gemini-embedding-001`** + **Google Gemini API (`gemini-3.5-flash-lite` / Gemini Flash)**, grounded in real senior interview records (`READ/`) and switching cleanly between Myanmar and English.
- **Majors, Careers & Resources Hub:** Searchable directories with interactive detail modals showing yearly cutoff history, required skills, core courses, senior tips, and career pathways.

---

## 6. AI/AI-IoT Technology and Methodology
- **AI DU WAN Chatbot — RAG Architecture (Target System):**
  - **Architecture:** **RAG (Retrieval-Augmented Generation)** — indexes senior/junior interview Q&A transcripts (`READ/`) and TU (Hmawbi) EMCP cutoffs as semantic vectors to retrieve verified, relevant context before generating each answer.
  - **LLM / Generation API:** **Google Gemini API — Gemini Flash (`gemini-3.5-flash-lite`)** *(fast, cost-efficient model for concise bilingual Myanmar/English responses)*
  - **Embedding Model:** **`gemini-embedding-001`** *(converts student queries and knowledge-base chunks into semantic embeddings)*
  - **Vector Database:** **ChromaDB** *(stores embeddings and performs similarity search / Top-K retrieval)*
  - **Chatbot Backend Framework:** **FastAPI (Python)** *(serves the RAG ingestion, semantic retrieval, and Gemini generation endpoints)*
- **Methodology & Guardrails:**
  - **RAG Grounding Pipeline:** Document Chunking → `gemini-embedding-001` Embedding → **ChromaDB** Indexing → Top-K Semantic Retrieval → **Google Gemini API (`gemini-3.5-flash-lite`)** Generation (minimizing hallucinations and grounding answers in real alumni insights).
  - **Bias Mitigation & Conciseness Rules:** Explicit prompt guardrails enforce equal treatment across all 7 majors (no defaulting to a single major unless requested), direct concise answers strictly limited to what was asked, and consistent yearly-cutoff disclaimer reminders.
  - **Subconscious Category Scoring:** 15 scenario-based questions × 4 shuffled options covering Attention & Instinct (Q1–Q5), Cognitive & Problem-Solving Style (Q6–Q10), and Emotional Drive & Inner Values (Q11–Q15).
  - **3-Tier Margin Matching Algorithm:** `scoreDiff = totalScore - latestCutoff` → `SAFE` (`>= +5`), `BORDERLINE` (`-10` to `+4`), `STRETCH` (`< -10`).
  - **Related-Major Recommendation Mapping (`RELATED_MAJORS`):** Prioritizes eligible majors in (1) the same interest category, (2) domain-related majors, and (3) closest remaining cutoffs.

---

## 7. System Architecture / Workflow

```mermaid
flowchart LR
    U["Student (Browser)"] --> FE["Frontend: React 19 + Vite 8 + Tailwind CSS 4\n(MY/EN Switcher, Light/Dark Mode)"]
    FE -->|"/api/auth/*"| BA["Better Auth\n(Sessions & User Accounts)"]
    FE -->|"/api/user/marks, /api/majors,\n/api/recommendations"| API["Core Backend: Express 5 API\n(TypeScript + Validation)"]
    BA --> DB[("PostgreSQL (Neon)\nPrisma ORM 7\nUser, Major, MajorCutoff")]
    API --> DB
    API --> MATCH["3-Tier Matching &\nAlternative Guidance Engine"]
    FE -->|"/api/chat (AI DU WAN)"| FAST["RAG Backend: FastAPI (Python)\n(Planned Chatbot Service)"]
    FAST --> EMB["Embedding Model:\ngemini-embedding-001"]
    EMB --> CHROMA[("Vector DB: ChromaDB\n(READ/ Interview Q&A + Cutoffs)")]
    CHROMA --> FAST
    FAST --> GEM["Google Gemini API\nGemini Flash\n(gemini-3.5-flash-lite)"]
```

**End-to-End User Workflow:**
1. The student registers/signs in (or browses Majors, Careers, Resources, and AI DU WAN directly).
2. Enters Grade-12 EMCP subject marks (`0–100` validated server-side and persisted to PostgreSQL for signed-in users).
3. Completes the 15-question mental-scenario quiz (`A/B/C/D`).
4. The Express backend determines the dominant subconscious category, computes 3-tier admission statuses (`SAFE` / `BORDERLINE` / `STRETCH`) against the latest `MajorCutoff` table, and generates `alternativeGuidance` when preferred majors are `STRETCH`.
5. When chatting with **AI DU WAN**, **FastAPI** embeds the query via **`gemini-embedding-001`**, retrieves the most relevant Q&A chunks from **ChromaDB**, and calls **Google Gemini API (`gemini-3.5-flash-lite`)** to return a concise, grounded Myanmar or English answer.

---

## 8. Data/Dataset and Source
*(Disclosure of dataset sources and usage permissions)*

| Dataset / Content | Source | Usage Permission & Notes |
| --- | --- | --- |
| **TU (Hmawbi) 2025-2026 EMCP Cutoff Marks** (`CE: 279, ARCHI: 275, CEIT: 269, EC: 256, EP: 254, ME: 246, MC: 240`) | Technological University (Hmawbi) 2025-2026 academic year admission cutoff table (`backend/prisma/data/cutoffs.json`) | Used solely as educational reference data with explicit disclaimers noting annual fluctuations. |
| **Major Metadata & Career Data** (descriptions, core skills, roadmaps, senior tips, career salaries) | `backend/prisma/seed.ts`, `frontend/src/pages/Major.tsx`, `Career.tsx`, `Resources.tsx` | Team-authored and curated based on academic curriculum standards and public educational references. |
| **15-Question Mental-Scenario Assessment** | `frontend/src/components/quizQuestions.ts` | Original psychometric-style scenario questions authored by the project team across 4 domains (`INFRASTRUCTURE`, `ARCHITECTURE`, `TECH`, `ENERGY`). |
| **Senior & Junior Student Interview Records** (`READ/`) | First-hand interview transcripts (`archi-jr-version.md`, `civil-clean-version.md`, `civil-clean-Jr-version.md`, `Ec-clean-version.md`, `mc-jr-clean.md`, `me-jr-version.md`, `general_question.md`, `general_answer.md`, `common_25_questions.md`) | Collected for educational guidance purposes *(Confirm interviewee consent status before final submission: `[To be confirmed]`)*. |

---

## 9. Prototype / Expected Output
- **Functional Full-Stack Web Prototype** *(Verified: Backend `tsc` 0 errors, Frontend `vite build` 0 errors, ESLint 0 errors/warnings)*:
  - Email/password authentication and persistent EMCP mark storage (`Better Auth` + `PostgreSQL`).
  - 15-question subconscious Major Test (`A/B/C/D`) with 3-tier admission estimation (`SAFE` / `BORDERLINE` / `STRETCH`).
  - Empathetic **Alternative Major Guidance** callout card with clickable related-major modals (`MajorDetailsHub`).
  - Dedicated **AI DU WAN** conversational advisor UI (upgrading to **RAG Architecture: FastAPI + ChromaDB + `gemini-embedding-001` + Google Gemini API `gemini-3.5-flash-lite`**), lightweight safe Markdown rendering (bold, lists, code, blockquotes), copy button, new chat reset, quick starter prompts, and instant Myanmar/English replies.
  - Global **Light / Dark Mode** and **Myanmar / English (`MY` / `EN`)** language switcher.
  - **Majors**, **Careers**, and **Student Resources** directories.
- **Demo Video Clip:** `[Insert Demo Video URL — Full or Partial]`

---

## 10. Application and Benefits
- **Grade-12 Graduates / Prospective Freshers:** Make informed, confidence-backed major choices balancing both passion and EMCP scores, while discovering viable related majors instead of feeling discouraged when below a reference cutoff.
- **Parents & Educators:** Transparent view of yearly cutoff references, required skills, courses, and realistic career paths in one centralized platform.
- **Universities & Departments:** Accurate representation of all 7 majors equally, with effortless annual cutoff maintenance via `cutoffs.json` and safe `upsert` seeding.

---

## 11. Innovation / Novelty
1. **Subconscious Mental-Scenario Assessment:** Moves beyond obvious "do you like coding/bridges?" questions by using 15 indirect psychological scenarios (4 shuffled options, hidden live scores) to reduce confirmation bias.
2. **Yearly-Aware 3-Tier Cutoff Engine:** Replaces brittle pass/fail cutoff checks with historical `MajorCutoff` tracking and `SAFE / BORDERLINE / STRETCH` confidence tiers.
3. **Empathetic Alternative Pathway Guidance:** Dynamically recommends domain-related eligible alternatives with clear Burmese/English explanations when a student's first-choice major is currently a stretch.
4. **Fair, Concise RAG AI Advisor:** Enforces equal treatment of all 7 majors, answers strictly what is asked, and grounds responses via **FastAPI + ChromaDB + `gemini-embedding-001` + Google Gemini API (`gemini-3.5-flash-lite`)**.
5. **Accessible Bilingual UX:** Instant `MY`/`EN` switching (propagated to both UI and AI chat responses) paired with a cohesive Light/Dark theme.

---

## 12. Technology Transfer / Commercialization Potential
- **Multi-University Scalability:** The `MajorCutoff` schema already includes a `university` column, allowing seamless expansion beyond TU (Hmawbi) to other Myanmar technological and computer universities (e.g., YTU, TU Thanlyin, TU Mandalay, UCSY).
- **Phase 2 — Full RAG Knowledge Base Integration:** The standardized 26-question interview dataset in `READ/` will be embedded with **`gemini-embedding-001`**, stored in **ChromaDB**, and served via **FastAPI** + **Google Gemini API (`gemini-3.5-flash-lite`)** to deliver verified real-alumni answers.
- **Sustainability & Revenue Model (Future):** Freemium model for students (core quiz and major explorer free), B2B licensing for high schools, education centers, and universities, plus vetted scholarship and training partnerships.

---

## 13. Implementation Plan

| Phase | Timeline | Key Deliverables | Status |
| --- | --- | --- | --- |
| **Phase 1: Research & Data Collection** | Weeks 1–2 | 7-major overview data, TU (Hmawbi) `2025-2026` EMCP cutoff dataset, standardized 26 interview questions | Completed / Ongoing interviews |
| **Phase 2: Backend, Auth & Database** | Weeks 3–4 | Express 5 REST API, Prisma 7, Neon PostgreSQL, Better Auth, `MajorCutoff` upsert seed, `GET /api/majors`, `POST /api/recommendations` | **Completed** |
| **Phase 3: Core AI & UI/UX** | Weeks 5–6 | 15-Q subconscious quiz (`A/B/C/D`), 3-tier UI, Alternative Guidance card, AI DU WAN UI/UX, `MY/EN`, Light/Dark Mode | **Completed** |
| **Phase 4: RAG Upgrade & Deployment** | Next Step | Build **FastAPI** RAG service, ingest `READ/` Q&As with **`gemini-embedding-001`** into **ChromaDB**, integrate **Google Gemini API (`gemini-3.5-flash-lite`)**, user testing & cloud deployment | Planned |

---

## 14. Required Hardware/Software/Resources
*(Disclosure of hardware, open-source software, third-party services, and AI tools)*

### Hardware
- Development Laptop / PC capable of running Node.js and modern web browsers
- Cloud hosting environment for backend API, frontend SPA, and PostgreSQL database

### Open-Source Software & Frameworks
| Name | Category | Purpose |
| --- | --- | --- |
| **React 19, Vite 8, TypeScript** | Open-source Frontend | Responsive single-page application, type safety, and bundling |
| **Tailwind CSS 4, Framer Motion, Lucide React, Radix UI / shadcn** | Open-source UI/Animation | Tactile cards, Light/Dark theming, icons, and smooth animations |
| **React Router 7, Zod 4** | Open-source Routing/Validation | Client-side navigation and form validation |
| **Express 5, Node.js, CORS, dotenv** | Open-source Core Backend | Auth, EMCP marks, majors/cutoffs, and matching REST API |
| **FastAPI (Python)** | Open-source AI Backend | AI DU WAN **RAG chatbot** service (ingestion, retrieval & generation) |
| **ChromaDB** | Open-source Vector DB | Vector storage and semantic similarity search for senior Q&As & cutoffs |
| **Prisma ORM 7, PostgreSQL** | Open-source ORM/DB | Schema modeling (`User`, `Major`, `MajorCutoff`) and safe `upsert` seeding |
| **Better Auth** | Open-source Auth | Email/password authentication and session management |
| **ESLint, tsx** | Open-source Dev Tools | Code quality linting and TypeScript execution |

### Third-Party Services & AI Tools
| Name | Category | Purpose |
| --- | --- | --- |
| **Neon Serverless PostgreSQL** | Cloud Database | Managed PostgreSQL hosting |
| **Google Gemini API — Gemini Flash (`gemini-3.5-flash-lite`)** | AI API / LLM | Primary generation model for the AI DU WAN RAG chatbot |
| **`gemini-embedding-001`** | AI Embedding Model | Generates semantic vector embeddings for queries and `READ/` Q&A chunks |
| **Google Fonts (`Noto Sans Myanmar`, `Padauk`) & Geist** | Typography | Crisp Myanmar and English rendering |
| **Git & GitHub** | Version Control | Source code management and team collaboration |

---

## 15. Team Members' Details

| No. | Name | Year / Major / Roll No. | Role in Project | Email / Phone |
| --- | --- | --- | --- | --- |
| 1 | Mg Htun Htun Aung | CEIT / V IT - 19 | Full-Stack Developer | htunhtuna02@gmail.com / 09972579229 |
| 2 | Mg Min Pyae Khant | CEIT / Sem V - 20 | RAG & Data Developer | minpyaekhant166@gmail.com / 09781607751 |

---

## 16. Project In-charge Details (If Applicable)
- **Name:** `[To be filled — or write "N/A"]`
- **Position / Department:** `[To be filled]`
- **University:** Technological University (Hmawbi)
- **Email / Phone:** `[To be filled]`

---

### Pre-Submission Checklist
- [ ] Verify exact **Selected Track & Sub-field** name in Section 2 against the Google Form
- [ ] Confirm interviewee consent status for `READ/` senior interview transcripts in Section 8
- [ ] Fill **Team Members' Details** (Section 15) and **Project In-charge Details** (Section 16)
- [ ] *(Optional)* Attach **Demo Video Clip** link (Full / Partial) in Section 9
- [ ] Submit via Google Form on or before **Wednesday, December 23, 2026**
