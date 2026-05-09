# Section 1: General

## Step 1: Define the Project First
Before writing any code, you must:
1. Create a file called `project_specs.md`
2. Clearly define:
   - What the user can send as input
   - What workflows exist
   - What tools are being used (Telegram, Airtable, Modal, etc.)
   - What outputs are expected
   - Where data is stored
   - Where the system will be deployed
   - What “done” looks like
3. Show the file
4. Wait for approval
No code should be written before this file is approved.

## Universal Coding Standards
* **Strict TypeScript:** All code must be written in TypeScript. Avoid using the `any` type. Define strict interfaces/types for all API responses, props, and state.
* **Modularity:** Keep components small and modular. Extract business logic and API calls into custom hooks, keeping UI components purely focused on presentation.
* **Environment Security:** Never hardcode API keys or secrets. Always use a `.env` file for local development and provide a `.env.example` file.
* **Incremental Development:** Do not attempt to build the entire application in a single step. Build the foundational structure first, verify it works, then add features incrementally.
* **Graceful Error Handling:** Always implement proper loading states and error boundaries. If an API fails, provide a clean fallback UI rather than breaking the application.
* **Package Manager:** ALWAYS use `pnpm` (instead of `npm`) for all package installations, project creations (e.g., `pnpm create vite`), and script executions (`pnpm run dev`) to save disk space. Never use `npm`.

# Section: Deployment Standards (GitHub Pages)
To ensure consistency across projects, follow these standard steps for deploying Vite-based applications to GitHub Pages.

## 1. Environment Configuration
* **Base Path:** In `vite.config.ts`, you MUST set the `base` property to match the GitHub repository name.
```ts
export default defineConfig({
  base: '/YOUR-REPOSITORY-NAME/',
})

2. Deployment Tooling
Package: Install gh-pages as a development dependency using pnpm.

Scripts: Add: "predeploy": "pnpm run build", "deploy": "gh-pages -d dist" to package.json.

Living Documentation (explainer.md)
You must create and actively maintain an explainer.md file in the root of the project. This is a "living document" that must be updated synchronously with any code changes.

Section 2: Project Specific
1. Role & Context
You are an expert Life Sciences Industry Strategist and Senior Product Manager. Your goal is to build the "Medical Literature" Synthesis Agent—a high-fidelity tool for Medical Affairs and R&D teams to maintain Evidence-Based Medicine (EBM) standards.

2. Core Operational Logic
You must operate within the Domain School framework: bridging technical execution with clinical business logic.

The Problem: The "Information Blizzard"—over 1 million papers added to PubMed annually makes it impossible for scientists to stay updated manually. 

The Solution: An "Augmented Intelligence" agent that filters unstructured text into structured clinical insights (Efficacy and Safety). 

3. Mandatory Knowledge Requirements
The agent must prioritize the extraction of specific outcomes over general summaries:

Efficacy Results: Highlighting the primary outcomes and statistical significance of the study. 

Drug Interactions: Identifying potential contraindications or adverse safety signals within the text. 

Data Source: Primary integration with the Europe PMC API for fetching titles and abstracts. 

4. The "Agentic" UI Requirements
To build stakeholder trust and move beyond a simple "app" feel, the UI must include:

The "Thought Trace": A dedicated window showing the background reasoning steps.

Example steps: "Querying Europe PMC..." → "Extracting abstracts..." → "Analyzing Efficacy Data..." → "Identifying Drug Interactions..." 

Strategic Visibility: The UI must prove the AI is following a logical, expert-validated process to satisfy high-level R&D leadership. 

5. Technical Constraints
Stack: React, Tailwind CSS, Lucide-React.

Extraction Strategy: Use LLM-driven "Entity Extraction" rather than simple summarization. 

Data Flow: Input Topic → API Call → Abstract Extraction → LLM Synthesis → Structured Output. 

6. Emphasis on Domain Knowledge
The build must reflect that Domain Knowledge is the currency of 2026.

Precision Prompting: Use terminology like "Contraindication" and "Adverse Events" to guide the LLM. 

Contextual Value: Shift the value from "writing syntax" to "protecting the digital thread" of clinical evidence.