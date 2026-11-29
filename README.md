# CareerPilot AI

**An end-to-end AI career development platform that transforms student profile inputs into personalized career paths, benchmarked skill gap analyses, phased learning roadmaps, and live AI mentorship.**

* **Live Application (Hosted on Vercel):** [https://career-pilot-ai-eight-woad.vercel.app/dashboard](https://YOUR-VERCEL-URL-HERE.vercel.app)
* **Screen Recording Walkthrough (Google Drive):** [Watch Demo Video ](https://drive.google.com/file/d/1VjVWXNo5KG3fISaaY8TUdSW7sID-PV2X/view?usp=drive_link)

---

## Mandatory Disclosure: AI Tools, APIs, Models & Third-Party Services

| Category | Name | Purpose in CareerPilot AI |
| :--- | :--- | :--- |
| **LLM Inference API** | **Groq Cloud API** (`https://api.groq.com/openai/v1/chat/completions`) | Powers real-time conversational responses in the AI Career Mentor and structured JSON gap-improvement plans. |
| **Foundation Model** | **`openai/gpt-oss-20b`** (served via Groq) | Primary language model generating personalized career guidance, study rhythms, and prioritized skill remediation steps. |
| **Fallback Engine** | **Deterministic Local Rule Engine** (`fallbackProvider.ts`) | Context-aware local fallback ensuring zero-downtime responses when offline or if external API limits are reached. |
| **AI Coding Assistants** | **GitHub Copilot & Google Gemini** | Used during development for code scaffolding, TypeScript debugging, API integration, and documentation drafting. |
| **Hosting & Deployment** | **Vercel** | Continuous deployment and static SPA hosting with client-side route rewrites (`vercel.json`). |
| **UI & Charting Libraries** | **React, TypeScript, Tailwind CSS, Recharts, Lucide Icons** | Frontend framework, type safety, responsive dark-mode UI, and interactive Radar/Bar/Line analytics charts. |

---

## How Personalization Works (Input → Output)

CareerPilot AI tailors every recommendation to the student's academic background, current skills, experience level, and career goal:

1. **Career Path Recommendation (Undecided Students):**
   * **Input:** Academic profile (e.g., *B.Tech CSE, 2nd year*), interests (*AI, problem solving*), current skills (*Python, basic maths*), and goal (*Not sure* — via the 60-second Career Match Quiz).
   * **Output:** Ranked role matches (*AI/ML Engineer, Data Scientist*), required core skills (*Python, Statistics, Linear Algebra, ML fundamentals*), and an immediate starter project.
2. **Skill Gap Analysis & Phased Roadmap (Goal-Oriented Students):**
   * **Input:** Target role (e.g., *Full Stack Developer* or *AI/ML Engineer*), current skill self-rating + timed assessment scores (*HTML, CSS, JavaScript*), and experience level (*Beginner*).
   * **Output:** Existing strengths (*Frontend fundamentals*), severity-ranked gaps (*Backend development & databases*), prioritized skills to build (*React, APIs, databases, Git*), and a live-synced phased checklist.

---

## Core Features

* **Executive Readiness Dashboard:** Real-time readiness score, skill mastery breakdown, and weekly study activity that dynamically recalculate as roadmap tasks are completed.
* **Career Explorer & 60-Second Match Quiz:** Compares 8 high-growth tech tracks by salary, demand, and skill fit.
* **Timed Skill Assessments & Radar Gap Analysis:** Domain quizzes feed directly into a benchmark Radar Chart classifying gaps as Critical, Moderate, or Low.
* **One-Click AI Improvement Plan & Phased Roadmap:** Generates prioritized weekly study plans and interactive milestone checklists with persistent local storage.
* **Project Hub & Career Preparation:** Portfolio-ready capstone projects and role-specific interview preparation drills.
* **Context-Aware AI Career Mentor:** Live LLM mentor grounded in the user's active profile and skill gaps.

---

## Local Setup Instructions

```bash
# 1. Clone the repository
git clone [https://github.com/myshr-rgb/CareerPilot_AI.git](https://github.com/myshr-rgb/CareerPilot_AI.git)
cd CareerPilot_AI

# 2. Install dependencies
npm install

# 3. Create a .env file in the root directory and add your API credentials
VITE_AI_PROVIDER=openai
VITE_AI_API_KEY=your_groq_api_key_here
VITE_AI_MODEL=openai/gpt-oss-20b

# 4. Run the local development server
npm run dev