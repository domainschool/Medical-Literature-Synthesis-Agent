Step 1: Foundational Layout & Branding

"Initialize a Vite + React project using TypeScript and Tailwind CSS. Create a professional, 'Bloomberg-style' dashboard for a 'Medical Literature Synthesis Agent.' The UI should use a high-contrast, clinical color palette: Deep Navy (#0f172a), Slate (#64748b), and Emerald Green (#10b981) for 'Efficacy' highlights. Include a header with the title and a sidebar for search history. Use pnpm for all installations."   

Step 2: Search Interface & API Integration

"Add a search bar to the main dashboard where a scientist can enter a therapeutic topic (e.g., 'mRNA vaccines in Oncology'). Implement a custom hook to fetch data from the Europe PMC API. Configure it to return the 5 most recent papers, specifically capturing the title, abstractText, and authorString. Display these results as a list of clean, selectable cards." 

Step 3: The "Thought Trace" Component

"Create a 'Thought Trace' window on the right side of the dashboard. This is a real-time status log that shows what the agent is doing in the background. When a search is triggered, it should show:

'Searching Europe PMC repositories...'

'Filtering for most recent clinical breakthroughs...'

'Extracting unstructured abstract text...'

'Analyzing data for Efficacy and Safety signals...'
This component is crucial for stakeholder trust through transparency." 

Step 4: LLM Synthesis Engine (The Secret Sauce)

"Integrate an LLM to process the abstracts. Do not just summarize. Use 'Entity Extraction' logic to synthesize the 5 abstracts into a 'Key Takeaways' list for a busy doctor. The prompt to the LLM must explicitly require sections for:

Efficacy Results: Highlighting primary outcomes and statistical significance.

Drug Interactions: Identifying potential contraindications or safety signals.
Use Lucide-React icons to visually distinguish these sections (e.g., a shield for safety, a trend-up for efficacy)." 

Step 5: "Glass Box" UI Polish & Interactive States

"Enhance the UI with Framer Motion for smooth transitions between search results and the synthesized report. Add 'loading skeletons' while the API is fetching data. Ensure that if the API fails, a clean fallback UI is shown explaining the error without breaking the app. Add a 'Copy for MSL Report' button that formats the synthesis into a professional markdown snippet." 

Step 6: Domain-Driven Refinement (Safety & EBM)

"Refine the extraction prompt to ensure the LLM uses high-precision terminology like 'Adverse Events' and 'Pharmacokinetics.' Add a small 'Evidence Level' badge to each paper (e.g., 'Phase 3' or 'Meta-Analysis') based on keywords found in the title or abstract. This ensures the tool supports Evidence-Based Medicine (EBM) standards." 

Step 7: Final Documentation & Build

"Create a final explainer.md file in the root directory. Document the architecture (Input -> Europe PMC -> LLM -> Structured UI), the core logic (Entity Extraction for Drug Interactions), and the package list. Prepare the vite.config.ts for deployment to GitHub Pages by setting the base path."
