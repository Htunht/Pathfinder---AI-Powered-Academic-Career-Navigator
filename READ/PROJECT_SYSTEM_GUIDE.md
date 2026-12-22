# ဓူဝံကြယ် (Pathfinder) — Project Overview, Workflow, API & System Guide

**နည်းပညာတက္ကသိုလ်(မှော်ဘီ) — စနစ်တစ်ခုလုံး ဖွဲ့စည်းပုံနှင့် အလုပ်လုပ်ပုံ လမ်းညွှန် (Myanmar)**

---

## ၁။ Project Overview (စနစ်ခြုံငုံသုံးသပ်ချက်)

**ဓူဝံကြယ် (Pathfinder)** သည် Grade-12 အောင်မြင်ပြီး နည်းပညာတက္ကသိုလ်(မှော်ဘီ) သို့ တက်ရောက်မည့် ကျောင်းသား/ကျောင်းသူများအတွက် **AI အခြေပြု မေဂျာနှင့် အသက်မွေးဝမ်းကျောင်း လမ်းညွှန် Web Platform** ဖြစ်သည်။

### ပါဝင်သော မေဂျာ ၇ ခု (`2025-2026` TU မှော်ဘီ EMCP ကိုးကားအမှတ်)
| Code | Major | EMCP (400 မှတ်) | Quiz Category |
| --- | --- | --- | --- |
| `CE` | Civil Engineering (မြို့ပြအင်ဂျင်နီယာ) | 279 | `INFRASTRUCTURE` |
| `ARCHI` | Architecture (ဗိသုကာပညာ) | 275 | `ARCHITECTURE` |
| `CEIT` | Computer Engineering & IT (ကွန်ပျူတာအင်ဂျင်နီယာနှင့် IT) | 269 | `TECH` |
| `EC` | Electronics Engineering (အီလက်ထရောနစ်အင်ဂျင်နီယာ) | 256 | `TECH` |
| `EP` | Electrical Power Engineering (လျှပ်စစ်စွမ်းအားအင်ဂျင်နီယာ) | 254 | `ENERGY` |
| `ME` | Mechanical Engineering (စက်မှုအင်ဂျင်နီယာ) | 246 | `INFRASTRUCTURE` |
| `MC` | Mechatronics Engineering (မက္ကာထရိုနစ်အင်ဂျင်နီယာ) | 240 | `TECH` |

*(ဝင်ခွင့်အမှတ်များသည် နှစ်စဉ် ဖြေဆိုသူအရေအတွက်နှင့် ရမှတ်များအပေါ် မူတည်၍ ပြောင်းလဲနိုင်ပါသည်။)*

### Tech Stack
- **Frontend:** React 19, Vite 8, TypeScript, Tailwind CSS 4, React Router 7, Framer Motion, Lucide React, Zod 4
- **Core Backend:** Express 5 (TypeScript), Prisma ORM 7, Neon Serverless PostgreSQL, Better Auth
- **AI / RAG Chatbot:** External FastAPI + ChromaDB RAG Service (`https://momentum-leonard-varieties-suited.trycloudflare.com/chat`, `RAG_CHAT_URL` ဖြင့် ပြောင်းလဲနိုင်) + Google Gemini API (`gemini-3.8-flash` fallback)
- **UX Features:** Myanmar / English (`MY` / `EN`) language switcher, Light / Dark Mode

---

## ၂။ System Workflow (စနစ်တစ်ခုလုံး အလုပ်လုပ်ပုံ)

```mermaid
flowchart LR
    U["Student (Browser)"] --> FE["Frontend\nReact 19 + Vite\n(MY/EN, Light/Dark)"]

    FE -->|"/api/auth/*"| BA["Better Auth\n(Signup / Login / Session)"]
    FE -->|"/api/user/marks\n/api/majors\n/api/recommendations"| API["Express 5 API\n(Validation + Logic)"]
    FE -->|"/api/chat"| CHAT["chatService.ts"]

    BA --> DB[("Neon PostgreSQL\nPrisma ORM 7\nUser, Major, MajorCutoff")]
    API --> DB
    API --> MATCH["matchService.ts\n(3-Tier + Alternative Guidance)"]
    MATCH --> GEM["Google Gemini API\n(Career Mentor Note)"]

    CHAT -->|"Primary"| RAG["FastAPI RAG Service\n(Cloudflare Tunnel /chat)"]
    CHAT -.->|"Fallback"| GEM
```

### အဆင့်ဆင့် User Workflow
1. **Home Page (`/`)** — Language (`MY` / `EN`) နှင့် Theme (`Light` / `Dark`) ပြောင်းနိုင်ပြီး Major Test, Majors, Careers, Resources, AI DU WAN တို့ကို သွားနိုင်သည်။
2. **Authentication (`/signup`, `/login`)** — Better Auth ဖြင့် email/password အကောင့်ဖွင့်/ဝင်နိုင်ပြီး session cookie ဖြင့် ထိန်းသိမ်းသည်။
3. **Major Test (`/major-test`)**:
   - EMCP ၄ ဘာသာ (`English, Math, Physics, Chemistry` — တစ်ဘာသာ `0–100`) ဖြည့်သွင်းသည်။ (Login ဝင်ထားလျှင် PostgreSQL ထဲ သိမ်းဆည်းသည်။)
   - မေဂျာနာမည်မပါသော **Mental-Scenario မေးခွန်း ၁၅ ခု × အဖြေ ၄ ခု (`A/B/C/D`)** ကို ဖြေဆိုသည်။
   - Backend က `calculateMatch()` ဖြင့် အများဆုံးဝါသနာ category ကို ရှာပြီး `MajorCutoff` နဲ့ နှုတ်၍ **3-Tier** ခွဲခြားသည် —
     - **`SAFE` (`စိတ်ချရ`):** `scoreDiff >= +5`
     - **`BORDERLINE` (`အလားအလာရှိ`):** `-10 <= scoreDiff < +5`
     - **`STRETCH` (`ခက်ခဲနိုင်`):** `scoreDiff < -10`
   - ဝါသနာပါသော မေဂျာက `STRETCH` ဖြစ်နေပါက **`RELATED_MAJORS`** map ဖြင့် **same-category → domain-related → closest cutoff** အစဉ်လိုက် **Alternative Major Guidance** ကတ် ပြသပေးသည်။
   - မေဂျာကတ်တိုင်းကို နှိပ်လျှင် **`MajorDetailsHub`** modal ပွင့်ပြီး နှစ်အလိုက် cutoff မှတ်တမ်း၊ skills နှင့် senior advice များ မြင်ရသည်။
4. **AI DU WAN Chatbot (`/mentorship`)**:
   - Frontend က `POST /api/chat` (`{ message, history, lang }`) ခေါ်သည်။
   - Backend `chatService.ts` က **FastAPI RAG URL** (`POST /chat` with `{ question }`) ကို ပထမဦးစားပေး ခေါ်သည်။
   - RAG server ခဏမရပါက **Google Gemini API** (`gemini-3.8-flash` → `gemini-flash-latest`) သို့ အလိုအလျောက် fallback လုပ်သည်။
   - အားလုံးမရပါက Frontend က အခြေခံ offline guide ပြန်ပြပေးသည်။
5. **Directories (`/major`, `/career`, `/resources`)** — ရှာဖွေမှု (search)၊ filter နှင့် အသေးစိတ်ကြည့်ရှုမှုများ ပြုလုပ်နိုင်သည်။

---

## ၃။ API Endpoints (Express Backend)

**Base URL:** `http://localhost:3000` (သို့မဟုတ် `VITE_API_URL`)

| Method | Endpoint | Auth | Request Body | Response / လုပ်ဆောင်ချက် |
| --- | --- | --- | --- | --- |
| `GET` | `/` | No | — | API health check (`{ status: "ok" }`) |
| `ALL` | `/api/auth/*` | Public/Session | Better Auth standard | Signup, Login, Logout, Get Session (`better-auth/node`) |
| `GET` | `/api/user/marks` | **Yes** (`401` if guest) | — | လက်ရှိ user ၏ `english, math, physics, chemistry` marks ပြန်ပေး |
| `POST` | `/api/user/marks` | **Yes** (`401` if guest) | `{ english, math, physics, chemistry }` (`0–100` integer သို့မဟုတ် `null`) | Validation စစ်ပြီး user ၏ EMCP ရမှတ်များကို DB တွင် သိမ်းဆည်း |
| `GET` | `/api/majors` | No | — | `Major` + `latestCutoff`, `cutoffHistory`, `cutoffRange` အပြည့်အစုံ ပြန်ပေး |
| `POST` | `/api/recommendations` | No | `{ totalScore: 0–400, quizScores: { INFRASTRUCTURE, ARCHITECTURE?, TECH, ENERGY } }` | `topMatches`, `otherEligible`, `ineligible`, `aiInsight`, `alternativeGuidance`, `referenceYear`, `university` |
| `POST` | `/api/chat` | No | `{ message: string (1–2000), history?: [{ role, text }], lang?: "my" \| "en" }` | External RAG API (သို့) Gemini fallback မှ `{ reply, model }` ပြန်ပေး |

### External RAG Chatbot Endpoint (called by `chatService.ts`)
- **URL:** `process.env.RAG_CHAT_URL` (default: `https://momentum-leonard-varieties-suited.trycloudflare.com/chat`)
- **Method:** `POST`
- **Request:** `{ "question": "<student message>" }`
- **Response:** `{ "answer": "<reply text>", "sources": ["..."] }`

---

## ၄။ Work System File Structure (ဖိုင်ဖွဲ့စည်းပုံနှင့် တာဝန်များ)

### Backend (`backend/`)
| File | တာဝန် (Role) |
| --- | --- |
| `src/index.ts` | `dotenv/config` ကို ထိပ်ဆုံးမှ load လုပ်ပြီး Express server စတင် run ပေးသည် |
| `src/app.ts` | CORS (`FRONTEND_URL`), Better Auth handler, JSON parser, `/api/user/marks` endpoints, routes mounting |
| `src/lib/prisma.ts` | Neon Serverless PostgreSQL + Prisma 7 client singleton |
| `src/lib/auth.ts` | Better Auth configuration (email/password + trusted origin) |
| `src/repositories/majorRepository.ts` | DB မှ `Major` + `MajorCutoff` ဆွဲထုတ်ပြီး `latestCutoff`, `cutoffHistory`, `cutoffRange` format ပေးသည် |
| `src/routes/matchRoute.ts` | `GET /api/majors` နှင့် `POST /api/recommendations` route definitions |
| `src/controllers/matchController.ts` | Request validation (`totalScore`, `quizScores`) နှင့် response formatting |
| `src/services/matchService.ts` | **3-Tier Evaluation** (`SAFE`/`BORDERLINE`/`STRETCH`), **`RELATED_MAJORS`**, **`buildAlternativeGuidance()`**, Gemini insight |
| `src/routes/chatRoute.ts` | `POST /api/chat` route definition |
| `src/controllers/chatController.ts` | Chat message validation (max 2000 chars), history sanitization, `lang` handling |
| `src/services/chatService.ts` | External FastAPI RAG API proxy (`RAG_CHAT_URL`) + Gemini API fallback |
| `prisma/schema.prisma` | `User`, `Session`, `Account`, `Verification`, `Major`, `MajorCutoff`, `Post` models |
| `prisma/data/cutoffs.json` | နှစ်အလိုက် update လုပ်ရန် EMCP cutoff data (`2025-2026` TU မှော်ဘီ) |
| `prisma/seed.ts` | Safe `upsert` seed script (`npm run seed` — `deleteMany()` မသုံးဘဲ နှစ်ဟောင်း history မပျက်အောင် သိမ်း) |

### Frontend (`frontend/`)
| File | တာဝန် (Role) |
| --- | --- |
| `src/main.tsx` | React root entry point (`auth/App.tsx` ကို mount) |
| `auth/App.tsx` | `PreferencesProvider` (theme + language) နှင့် `RouterProvider` wrapper |
| `src/routes.tsx` | Route definitions (`/`, `/major-test`, `/major`, `/career`, `/mentorship`, `/resources`, `/login`, `/signup`) |
| `src/contexts/PreferencesContext.tsx` | `theme` (`light`/`dark`) နှင့် `lang` (`my`/`en`) state + `localStorage` persistence |
| `src/i18n/translations.ts` | Myanmar (`my`) နှင့် English (`en`) UI စာသား dictionary |
| `src/index.css` | Tailwind CSS 4 theme နှင့် global `html.dark` dark-mode style rules |
| `src/lib/auth-client.ts` | Better Auth React client (`VITE_API_URL`) |
| `src/components/Layout.tsx` | Navbar, Language toggle (`MY`/`EN`), Theme toggle (☀️/🌙), Profile dropdown, Mobile menu, Footer |
| `src/components/quizQuestions.ts` | Mental-scenario မေးခွန်း ၁၅ ခု × အဖြေ ၄ ခု (`INFRASTRUCTURE`, `ARCHITECTURE`, `TECH`, `ENERGY`) |
| `src/components/QuizAssessment.tsx` | Unbiased quiz UI (`A/B/C/D`, progress bar, live scores hidden) |
| `src/components/MajorDetailsHub.tsx` | Major detail modal (overview, yearly EMCP cutoff history, status badge, skills, senior advice) |
| `src/pages/Home.tsx` | Landing hero နှင့် main directory cards |
| `src/pages/MajorTest.tsx` | EMCP input step, Quiz step, Results page, 3-tier badges, Alternative Guidance card & offline fallback |
| `src/pages/Major.tsx` | မေဂျာ ၇ ခု ရှာဖွေ/ကြည့်ရှုရန် page |
| `src/pages/Career.tsx` | အလုပ်အကိုင်လမ်းညွှန် (search, category filter, sticky detail panel) |
| `src/pages/Resources.tsx` | ကျောင်းသားအရင်းအမြစ်များ (search, category filter) |
| `src/pages/Mentorship.tsx` | **AI DU WAN** chatbot UI (starter cards, quick chips, safe markdown rendering, copy, new chat, scroll-to-bottom) |
| `src/components/auth/login-form.tsx` & `signup-form.tsx` | Login / Signup page layout wrappers (theme + language toggles) |
| `src/pages/auth/login-form.tsx` & `signup-form.tsx` | Email/password form + Zod validation + Google social button UI |

### Reference & Research Data (`READ/`)
- `PROJECT_PROPOSAL.md` / `PROJECT_PROPOSAL_EN.md` — 16-point ပြိုင်ပွဲ Proposal (Myanmar & English)
- `PROJECT_SYSTEM_GUIDE.md` — ဤစနစ်လမ်းညွှန်ဖိုင်
- `common_25_questions.md` — မေဂျာ ၇ ခုလုံးအတွက် တူညီမေးခွန်း ၂၆ ခု
- `archi-jr-version.md`, `civil-clean-version.md`, `civil-clean-Jr-version.md`, `Ec-clean-version.md`, `mc-jr-clean.md`, `me-jr-version.md`, `general_question.md`, `general_answer.md` — Senior/Junior interview datasets

---

## ၅။ Environment Variables & Run Commands

### Environment Variables (`backend/.env` / `frontend/.env`)
- **Backend:** `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `FRONTEND_URL` *(default `http://localhost:5173`)*, `PORT` *(default `3000`)*, `RAG_CHAT_URL` *(optional override)*, `GEMINI_API_KEY` (သို့ `GEMINI_KEY`), `GEMINI_MODEL` *(default `gemini-3.8-flash`)*
- **Frontend:** `VITE_API_URL` *(default `http://localhost:3000`)*

### Run Commands
```powershell
# Backend
cd backend
npm install
npx prisma db push
npm run seed
npm run dev

# Frontend (terminal အသစ်တွင်)
cd frontend
npm install
npm run dev
```

### နှစ်သစ် EMCP အမှတ် Update လုပ်နည်း
1. `backend/prisma/data/cutoffs.json` တွင် `latestAcademicYear` ပြောင်းပြီး `records` ထဲ year object အသစ် ထည့်ပါ (နှစ်ဟောင်းကို မဖျက်ပါနှင့်)။
2. `backend` folder တွင် `npm run seed` ပြန် run ပါ။
