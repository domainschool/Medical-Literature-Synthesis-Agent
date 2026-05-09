# Project Specifications: Medical Literature Synthesis Agent

## 1. User Input
*   **Search Query:** A therapeutic topic (e.g., "mRNA vaccines in Oncology") entered via a main dashboard search bar by a scientist or Medical Science Liaison (MSL).

## 2. Workflows
*   **Search & Fetch:** User submits a topic. The system calls the Europe PMC API to fetch the 5 most recent relevant clinical papers (Title, Abstract Text, Author String).
*   **Thought Trace Visibility:** As the system processes the request, a "Thought Trace" window displays real-time status updates (e.g., "Searching Europe PMC repositories...", "Extracting unstructured abstract text...").
*   **LLM Synthesis:** The retrieved abstracts are passed to an LLM for "Entity Extraction". The LLM is prompted specifically to extract "Efficacy Results" and "Drug Interactions" / "Safety Signals", rather than generic summaries.
*   **Report Generation:** The UI presents the synthesized results, tagged with Evidence Level badges (e.g., "Phase 3"), and provides a "Copy for MSL Report" button to export a clean markdown snippet.

## 3. Tools Being Used
*   **Frontend Framework:** React (initialized via Vite).
*   **Language:** Strict TypeScript.
*   **Styling:** Tailwind CSS (using a clinical palette: Deep Navy `#0f172a`, Slate `#64748b`, Emerald Green `#10b981`).
*   **Icons:** Lucide-React.
*   **Animations:** Framer Motion (for transitions and states).
*   **Package Manager:** pnpm.
*   **Data Source:** Europe PMC API.
*   **AI Engine:** An LLM API (e.g., Gemini, OpenAI, Anthropic) via environment variables to handle the synthesis engine.

## 4. Expected Outputs
*   A clean, professional, "Bloomberg-style" dashboard UI.
*   A sidebar displaying search history.
*   A list of 5 recent clinical papers with Title, Abstract Text, Author String, and Evidence Level badges.
*   A synthesized "Key Takeaways" section highlighting Efficacy Results and Drug Interactions, complete with visual icon indicators.
*   A markdown-formatted MSL report ready for copying.
*   A living `explainer.md` file documenting architecture and logic.

## 5. Data Storage
*   **State:** Temporary in-memory state management (React state/hooks) for current search results and thought trace logs.
*   **Search History:** Client-side storage (e.g., `localStorage`) for the sidebar search history. No backend database required.

## 6. Deployment Strategy
*   **Platform:** GitHub Pages.
*   **Process:** Configured using the Vite `base` path property matching the repository name, and deployed via the `gh-pages` pnpm package with standard deployment scripts in `package.json`.

## 7. Definition of "Done"
*   The application is fully written in strict TypeScript with modular components.
*   The Europe PMC API successfully fetches the latest 5 papers for a query.
*   The LLM successfully extracts and structures the Efficacy and Safety data based on precision prompting.
*   The "Thought Trace" updates dynamically to provide transparency during the data fetching and synthesis phases.
*   The UI matches the required high-fidelity, high-contrast clinical aesthetic and includes loading skeletons/graceful error boundaries.
*   The project builds successfully (`pnpm run build`).
*   The `explainer.md` is populated with the project's architecture.
*   The app is successfully deployed and accessible on GitHub Pages.
