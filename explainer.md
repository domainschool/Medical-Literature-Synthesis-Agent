# Medical Literature Synthesis Agent - Living Documentation

## 1. Architectural Overview
This application serves as an "Augmented Intelligence" layer for Medical Affairs and R&D teams, accelerating the review of medical literature.

**Data Flow Pipeline:**
`[User Topic Input] → [Europe PMC API Call] → [Abstract Data Extraction] → [LLM Synthesis Engine] → [Structured Clinical UI]`

1. **Input:** User enters a therapeutic topic (e.g., "mRNA vaccines in Oncology").
2. **Data Acquisition:** The system queries the `Europe PMC REST API`, filtering for the 5 most recent papers containing the query (using `sort_date:y`), fetching `title`, `abstractText`, and `authorString`.
3. **Synthesis Engine:** A (simulated) LLM engine performs **Entity Extraction** on the abstract text. It goes beyond generic summarization to explicitly seek out:
   - **Efficacy Results:** Statistical significance, primary outcomes, and cohort improvements.
   - **Drug Interactions & Safety:** Contraindications, grade 3/4 adverse events, and pharmacokinetic signals.
4. **Agentic UI:** A continuous "Thought Trace" provides a glass-box view into the AI's processing steps to build stakeholder trust by showing exactly what the background job is doing.

## 2. Core Logic & Features
*   **Domain-Driven Entity Extraction:** Prompting the LLM directly for "Safety Signals" and "Efficacy" ensures the output is actionable for clinical strategists, maintaining Evidence-Based Medicine (EBM) standards.
*   **Evidence Level Triage:** Papers are dynamically tagged with clinical evidence tiers (e.g., "Phase 3 Trial", "Meta-Analysis") based on title and abstract heuristics.
*   **MSL Report Export:** The final synthesis is formatted into a clean markdown snippet tailored for a Medical Science Liaison (MSL) copy-paste workflow.

## 3. Technology Stack & Packages
*   **Framework:** React 18, Vite
*   **Language:** Strict TypeScript
*   **Styling:** Tailwind CSS v3 (Custom Clinical Palette: Navy, Slate, Emerald)
*   **Icons:** `lucide-react`
*   **Animations:** `framer-motion` (for "Glass Box" Thought Trace UI and smooth transitions)
*   **Deployment Tools:** `gh-pages`

## 4. Deployment
The project is configured for GitHub Pages via Vite's `base` path property (`/Medical-Literature-Synthesis-Agent/`). It is deployable using the command: `pnpm run deploy`.
