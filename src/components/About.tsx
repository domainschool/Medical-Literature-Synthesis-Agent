import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, HelpCircle, Compass, BookOpen, Database, Users, DollarSign, 
  GraduationCap, Terminal, Star, Copy, Check, Activity, ArrowRight,
  CheckCircle2, FileText, Brain, Briefcase, TrendingUp, ShieldAlert
} from 'lucide-react';

interface AboutProps {
  onClose: () => void;
}

export function About({ onClose }: AboutProps) {
  const [activeTab, setActiveTab] = useState<number>(1);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [expandedPrompt, setExpandedPrompt] = useState<number | null>(null);

  const tabs = [
    { id: 1, label: 'Problem & Core Concept', icon: <Compass className="w-4 h-4" /> },
    { id: 2, label: 'Required Domain Knowledge', icon: <BookOpen className="w-4 h-4" /> },
    { id: 3, label: 'Data Pipeline & Integration', icon: <Database className="w-4 h-4" /> },
    { id: 4, label: 'Stakeholders & Personas', icon: <Users className="w-4 h-4" /> },
    { id: 5, label: 'Commercial Valuations', icon: <DollarSign className="w-4 h-4" /> },
    { id: 6, label: 'College & Resume Strategy', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 7, label: 'AI Vibe-Coding Prompts', icon: <Terminal className="w-4 h-4" /> },
    { id: 8, label: 'Further Enhancements', icon: <Star className="w-4 h-4" /> },
  ];

  const promptsList = [
    {
      id: 1,
      step: 'Step 1',
      title: 'Foundational Layout & Branding',
      prompt: `Initialize a Vite + React project using TypeScript and Tailwind CSS. Create a professional, 'Bloomberg-style' dashboard for a 'Medical Literature Synthesis Agent.' The UI should use a high-contrast, clinical color palette: Deep Navy (#0f172a), Slate (#64748b), and Emerald Green (#10b981) for 'Efficacy' highlights. Include a header with the title and a sidebar for search history. Use pnpm for all installations.`
    },
    {
      id: 2,
      step: 'Step 2',
      title: 'Search Interface & API Integration',
      prompt: `Add a search bar to the main dashboard where a scientist can enter a therapeutic topic (e.g., 'mRNA vaccines in Oncology'). Implement a custom hook to fetch data from the Europe PMC API. Configure it to return the 5 most recent papers, specifically capturing the title, abstractText, and authorString. Display these results as a list of clean, selectable cards.`
    },
    {
      id: 3,
      step: 'Step 3',
      title: "The 'Thought Trace' Component",
      prompt: `Create a 'Thought Trace' window on the right side of the dashboard. This is a real-time status log that shows what the agent is doing in the background. When a search is triggered, it should show:
- 'Searching Europe PMC repositories...'
- 'Filtering for most recent clinical breakthroughs...'
- 'Extracting unstructured abstract text...'
- 'Analyzing data for Efficacy and Safety signals...'
This component is crucial for stakeholder trust through transparency.`
    },
    {
      id: 4,
      step: 'Step 4',
      title: 'LLM Synthesis Engine (The Secret Sauce)',
      prompt: `Integrate an LLM to process the abstracts. Do not just summarize. Use 'Entity Extraction' logic to synthesize the 5 abstracts into a 'Key Takeaways' list for a busy doctor. The prompt to the LLM must explicitly require sections for:
- Efficacy Results: Highlighting primary outcomes and statistical significance.
- Drug Interactions: Identifying potential contraindications or safety signals.
Use Lucide-React icons to visually distinguish these sections (e.g., a shield for safety, a trend-up for efficacy).`
    },
    {
      id: 5,
      step: 'Step 5',
      title: "'Glass Box' UI Polish & Interactive States",
      prompt: `Enhance the UI with Framer Motion for smooth transitions between search results and the synthesized report. Add 'loading skeletons' while the API is fetching data. Ensure that if the API fails, a clean fallback UI is shown explaining the error without breaking the app. Add a 'Copy for MSL Report' button that formats the synthesis into a professional markdown snippet.`
    },
    {
      id: 6,
      step: 'Step 6',
      title: 'Domain-Driven Refinement (Safety & EBM)',
      prompt: `Refine the extraction prompt to ensure the LLM uses high-precision terminology like 'Adverse Events' and 'Pharmacokinetics.' Add a small 'Evidence Level' badge to each paper (e.g., 'Phase 3' or 'Meta-Analysis') based on keywords found in the title or abstract. This ensures the tool supports Evidence-Based Medicine (EBM) standards.`
    },
    {
      id: 7,
      step: 'Step 7',
      title: 'Final Documentation & Build',
      prompt: `Create a final explainer.md file in the root directory. Document the architecture (Input -> Europe PMC -> LLM -> Structured UI), the core logic (Entity Extraction for Drug Interactions), and the package list. Prepare the vite.config.ts for deployment to GitHub Pages by setting the base path.`
    }
  ];

  const handleCopy = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="flex flex-col h-full bg-[#080d19] text-slate-300 overflow-hidden font-sans border-l border-slate-800">
      {/* Top Header Deck Bar */}
      <header className="flex items-center justify-between px-6 py-4 bg-[#0b1325] border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald/10 border border-emerald/20 text-emerald">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-slate-100 uppercase tracking-widest">
              AEGIS MEDICAL LITERATURE SYNTHESIS LEARNING DECK & SYSTEMS ARCHITECTURE
            </h1>
            <p className="text-[11px] text-slate-500 font-mono">
              Domain School Interactive Masterclass Prototype Documentation
            </p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-1.5 rounded-lg border border-slate-800 hover:border-slate-600 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-all"
          title="Return to Workspace"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

      {/* Outer Body Container */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Side Tab Navigation */}
        <aside className="w-72 border-r border-slate-800/80 bg-[#070b16] p-4 flex flex-col shrink-0 overflow-y-auto">
          <div className="mb-4 px-2">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Deck Navigation</span>
          </div>
          <nav className="flex flex-col gap-1.5">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-xs font-semibold tracking-wide border transition-all ${
                    isActive 
                      ? 'bg-emerald text-slate-900 border-emerald shadow-[0_0_12px_rgba(16,185,129,0.15)] font-bold' 
                      : 'bg-transparent text-slate-400 border-transparent hover:bg-slate-800/40 hover:text-slate-200'
                  }`}
                >
                  <span className={`flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-mono border ${
                    isActive ? 'bg-slate-900/10 border-slate-900/20 text-slate-900' : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}>
                    {tab.id}
                  </span>
                  <span className="truncate flex-1">{tab.label}</span>
                  <ChevronRightIcon className={`w-3.5 h-3.5 transition-transform shrink-0 ${isActive ? 'rotate-90 text-slate-900' : 'text-slate-600'}`} />
                </button>
              );
            })}
          </nav>
          <div className="mt-auto p-3 rounded-lg border border-slate-800 bg-[#090f1d] text-center">
            <span className="text-[10px] text-slate-500 block mb-1">Interactive Syllabus</span>
            <span className="text-xs font-mono font-bold text-slate-300">Biomedical AI Design</span>
          </div>
        </aside>

        {/* Right Dynamic Content Pane */}
        <main className="flex-1 bg-[#080d19] p-8 overflow-y-auto min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="h-full max-w-4xl"
            >
              {/* Tab Content Render Switch */}
              
              {/* Slide 1: Problem & Core Concept */}
              {activeTab === 1 && (
                <div className="space-y-6">
                  <div className="border-b border-slate-800 pb-4">
                    <span className="text-emerald text-xs font-mono font-bold uppercase tracking-wider block mb-1">
                      1. Problem & Core Concept
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-100 tracking-tight">
                      The Business Problem: Preventing the "Information Blizzard"
                    </h2>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    Medical affairs executives, R&D researchers, and Medical Science Liaisons (MSLs) in global biopharma operate in a hyper-saturated scientific landscape. Over <strong>1 million new biomedical research papers</strong> are published annually on PubMed alone. 
                    Manually fetching, reading, and synthesizing these papers to extract critical evidence and safety signals creates a severe resource bottleneck.
                  </p>

                  {/* Flowchart container */}
                  <div className="p-5 rounded-xl border border-slate-800 bg-[#0b1325]">
                    <h3 className="text-xs font-bold uppercase text-slate-400 mb-4 tracking-wider">
                      The Literature Bottleneck Flow:
                    </h3>
                    <div className="flex flex-col md:flex-row items-center gap-4 justify-between font-mono text-center">
                      <div className="flex-1 w-full p-3 rounded-lg border border-red-500/20 bg-red-950/10 text-red-400 text-xs">
                        <strong className="block text-slate-200 mb-1">Unstructured Papers</strong>
                        PubMed / PMC Scientific Literature
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-600 hidden md:block shrink-0" />
                      <div className="flex-1 w-full p-3 rounded-lg border border-red-500/20 bg-red-950/10 text-red-400 text-xs">
                        <strong className="block text-slate-200 mb-1">Manual Extraction</strong>
                        Scientists reading for 4+ hours per topic
                      </div>
                      <ArrowRight className="w-5 h-5 text-slate-600 hidden md:block shrink-0" />
                      <div className="flex-1 w-full p-3 rounded-lg border border-red-500/20 bg-red-950/10 text-red-400 text-xs">
                        <strong className="block text-slate-200 mb-1">Delayed Decisions</strong>
                        Lag in incorporating safety & efficacy markers
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl border border-emerald/20 bg-emerald-950/5">
                    <h3 className="text-xs font-bold uppercase text-emerald mb-3 tracking-wider flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" /> The Augmented Intelligence Solution:
                    </h3>
                    <p className="text-slate-300 text-xs leading-relaxed">
                      By integrating programmatic literature search (Europe PMC API) with domain-specific LLM entity extraction (focused target prompts), this agent extracts and structures key evidence parameters within seconds. This helps biopharma teams maintain strict Evidence-Based Medicine (EBM) standards, allowing MSLs to shift their time from manual parsing to strategic scientific communications.
                    </p>
                  </div>
                </div>
              )}

              {/* Slide 2: Required Domain Knowledge */}
              {activeTab === 2 && (
                <div className="space-y-6">
                  <div className="border-b border-slate-800 pb-4">
                    <span className="text-emerald text-xs font-mono font-bold uppercase tracking-wider block mb-1">
                      2. Required Domain Knowledge
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-100 tracking-tight">
                      Clinical Domain Knowledge & Key Terms
                    </h2>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    Developing a literature synthesis dashboard requires engineering teams to master critical clinical and operational vocabulary to ensure accurate AI prompting and UI representations.
                  </p>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0a101f]">
                      <h3 className="text-slate-200 font-bold text-xs mb-1">Evidence-Based Medicine (EBM)</h3>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        The conscientious, explicit, and judicious use of current best evidence in making decisions about the care of individual patients.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0a101f]">
                      <h3 className="text-slate-200 font-bold text-xs mb-1">Medical Science Liaison (MSL)</h3>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Bio-scientific consultants who communicate complex clinical facts to medical doctors and Key Opinion Leaders (KOLs).
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0a101f]">
                      <h3 className="text-slate-200 font-bold text-xs mb-1">Entity Extraction vs. Summarization</h3>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Summaries capture main points generally; entity extraction isolates specific parameters (e.g. adverse events, p-values, endpoints) into structured data.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0a101f]">
                      <h3 className="text-slate-200 font-bold text-xs mb-1">Efficacy vs. Safety Signals</h3>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Efficacy represents treatment success indicators (primary endpoints, survival rates). Safety monitors adverse events (Grade 3/4 AEs) and drug interactions.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0a101f]">
                      <h3 className="text-slate-200 font-bold text-xs mb-1">Evidence Level Triage</h3>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Categorizing clinical trial formats based on design weight (e.g. Phase III RCTs vs. Retrospective Studies vs. Meta-Analyses).
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0a101f]">
                      <h3 className="text-slate-200 font-bold text-xs mb-1">Pharmacokinetics & Contraindications</h3>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Pharmacokinetics details how bodies absorb, distribute, and excrete drugs. Contraindications warn where specific drug-drug interactions make administration unsafe.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-800 bg-[#0b1325] border-l-4 border-l-emerald text-xs">
                    <p className="italic text-slate-400">
                      "Code is becoming a commodity, but Domain Knowledge is becoming a currency. A developer who understands why an MSL requires safety signals vs. general summary paragraphs holds ten times the organizational value."
                    </p>
                  </div>
                </div>
              )}

              {/* Slide 3: Data Pipeline & Integration */}
              {activeTab === 3 && (
                <div className="space-y-6">
                  <div className="border-b border-slate-800 pb-4">
                    <span className="text-emerald text-xs font-mono font-bold uppercase tracking-wider block mb-1">
                      3. Data Pipeline & Integration
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-100 tracking-tight">
                      High-Level Systems Architecture & Data Flow
                    </h2>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    The platform processes unstructured scientific papers into clean insights via a modular data pipeline. Below is the technical architecture diagram showing each validation and synthesis boundary:
                  </p>

                  <div className="relative border-l border-slate-800 pl-6 ml-4 space-y-6 font-sans">
                    <div className="relative">
                      <div className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-emerald border border-slate-900" />
                      <h3 className="text-slate-200 font-bold text-xs uppercase tracking-wider">Step 1: User Request Ingestion</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">
                        Scientist enters a therapeutic topic query (e.g. 'mRNA vaccines in Oncology') on the React client.
                      </p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-slate-800 border border-slate-700" />
                      <h3 className="text-slate-200 font-bold text-xs uppercase tracking-wider">Step 2: Programmatic API Query</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">
                        System queries the Europe PMC REST API, filtering the 5 most recent papers sorted by date (using <code className="font-mono text-emerald bg-slate-900 px-1 py-0.5 rounded text-[10px]">sort_date:y</code>).
                      </p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-slate-800 border border-slate-700" />
                      <h3 className="text-slate-200 font-bold text-xs uppercase tracking-wider">Step 3: Clinical Evidence Triage</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">
                        Heuristic text parsers scan metadata keywords (e.g., 'Phase 3', 'Cohort', 'Randomized') and automatically attach Evidence Level Triage badges.
                      </p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-emerald border border-slate-900" />
                      <h3 className="text-slate-200 font-bold text-xs uppercase tracking-wider">Step 4: LLM Entity Extraction Engine</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">
                        Extracted abstract payloads are formatted into a prompt and submitted to the Gemini LLM for strict JSON-formatted safety (Adverse Events) and efficacy data.
                      </p>
                    </div>

                    <div className="relative">
                      <div className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-slate-800 border border-slate-700" />
                      <h3 className="text-slate-200 font-bold text-xs uppercase tracking-wider">Step 5: Glass-Box Thought Trace</h3>
                      <p className="text-slate-400 text-[11px] mt-0.5">
                        Real-time state updates are visually pushed to the UI, proving clinical alignment at each boundary to build scientist trust.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 4: Stakeholders & Personas */}
              {activeTab === 4 && (
                <div className="space-y-6">
                  <div className="border-b border-slate-800 pb-4">
                    <span className="text-emerald text-xs font-mono font-bold uppercase tracking-wider block mb-1">
                      4. Stakeholders & Personas
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-100 tracking-tight">
                      Target Audience & User Personas
                    </h2>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    This application was engineered specifically to satisfy the productivity needs of stakeholders across pharmaceutical R&D, clinical operations, and medical communications.
                  </p>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-slate-800 bg-[#0a101f] hover:border-emerald/30 transition-all">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-1 rounded bg-emerald/10 text-emerald">
                          <Activity className="w-4 h-4" />
                        </div>
                        <h3 className="text-slate-200 font-bold text-xs">Medical Science Liaisons (MSLs)</h3>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        <strong>Use Case:</strong> Spend minutes instead of hours preparing evidence-based summaries before high-value discussions with Key Opinion Leaders (KOLs).
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800 bg-[#0a101f] hover:border-emerald/30 transition-all">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-1 rounded bg-blue-500/10 text-blue-400">
                          <Brain className="w-4 h-4" />
                        </div>
                        <h3 className="text-slate-200 font-bold text-xs">R&D Clinical Strategists</h3>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        <strong>Use Case:</strong> Query therapeutic trends dynamically to stay abreast of competitor pipeline developments and early Phase trial readouts.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800 bg-[#0a101f] hover:border-emerald/30 transition-all">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-1 rounded bg-purple-500/10 text-purple-400">
                          <FileText className="w-4 h-4" />
                        </div>
                        <h3 className="text-slate-200 font-bold text-xs">Medical Affairs Directors</h3>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        <strong>Use Case:</strong> Oversee aggregate evidence profiles of active treatments to generate clinical guides, fact sheets, and scientific disclosures.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800 bg-[#0a101f] hover:border-emerald/30 transition-all">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-1 rounded bg-orange-500/10 text-orange-400">
                          <Briefcase className="w-4 h-4" />
                        </div>
                        <h3 className="text-slate-200 font-bold text-xs">R&D Program Managers</h3>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        <strong>Use Case:</strong> Assess preclinical and early safety profiles to make informed Go/No-Go investment recommendations on pipeline therapeutics.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 5: Commercial Valuations */}
              {activeTab === 5 && (
                <div className="space-y-6">
                  <div className="border-b border-slate-800 pb-4">
                    <span className="text-emerald text-xs font-mono font-bold uppercase tracking-wider block mb-1">
                      5. Commercial Valuations
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-100 tracking-tight">
                      Consulting Commercial Valuation Metrics
                    </h2>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    If a biopharmaceutical enterprise commissioned a professional IT consulting agency to design, build, and deploy this custom application with clinical-grade integration, the estimated cost structure would fall between <strong>$190,000 and $280,000</strong>:
                  </p>

                  <div className="overflow-hidden border border-slate-800 rounded-xl bg-[#0b1325] text-xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-900 border-b border-slate-800 text-slate-300 font-bold">
                          <th className="p-3">Phase / Scope Element</th>
                          <th className="p-3">Estimated Timeline</th>
                          <th className="p-3 text-right">Consulting Valuation</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/80 text-slate-400">
                        <tr>
                          <td className="p-3 font-semibold text-slate-300">Scoping & Discovery Workshop</td>
                          <td className="p-3">2-3 Weeks</td>
                          <td className="p-3 text-right text-emerald font-mono">$25,000 - $35,000</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold text-slate-300">UX/UI High-Fidelity Prototyping</td>
                          <td className="p-3">3-4 Weeks</td>
                          <td className="p-3 text-right text-emerald font-mono">$30,000 - $45,000</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold text-slate-300">Full-Stack Development (React/Vite/TS/LLM integration)</td>
                          <td className="p-3">6-8 Weeks</td>
                          <td className="p-3 text-right text-emerald font-mono">$80,000 - $110,000</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold text-slate-300">Security Audit & Clinical Compliance Review</td>
                          <td className="p-3">3-4 Weeks</td>
                          <td className="p-3 text-right text-emerald font-mono">$25,000 - $40,000</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold text-slate-300">CI/CD Setup & Cloud Deployment (DevOps)</td>
                          <td className="p-3">2 Weeks</td>
                          <td className="p-3 text-right text-emerald font-mono">$15,000 - $25,000</td>
                        </tr>
                        <tr className="bg-slate-900/30">
                          <td className="p-3 font-bold text-slate-200">Total Consulting Value</td>
                          <td className="p-3 font-bold text-slate-200">16-21 Weeks</td>
                          <td className="p-3 text-right text-emerald font-bold font-mono">$190,000 - $280,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-800 bg-[#0a101f] text-xs">
                    <h4 className="font-bold text-slate-200 mb-1">Why Bio-Tech Applications Command a Premium:</h4>
                    <p className="text-slate-400 leading-relaxed">
                      Unlike generic software dashboards, clinical applications require strict alignment with Evidence-Based Medicine (EBM) standards, strict interface predictability (reasoning trace, source validation), and robust data privacy guardrails to protect clinical development processes.
                    </p>
                  </div>
                </div>
              )}

              {/* Slide 6: College & Resume Strategy */}
              {activeTab === 6 && (
                <div className="space-y-6">
                  <div className="border-b border-slate-800 pb-4">
                    <span className="text-emerald text-xs font-mono font-bold uppercase tracking-wider block mb-1">
                      6. College & Resume Strategy
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-100 tracking-tight">
                      Differentiating on College & Job Applications
                    </h2>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    This project goes beyond typical classroom coding assignments by linking technical engineering to high-value life sciences domain requirements. Here is how you can pitch this on your resume or applications:
                  </p>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl border border-slate-800 bg-[#0a101f]">
                      <h3 className="text-slate-200 font-bold text-xs mb-1.5 flex items-center gap-1.5">
                        <TrendingUp className="w-4 h-4 text-emerald" /> Value Pitch 1: T-Shaped Engineering Profile
                      </h3>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Demonstrate that you do not just write code, but understand industry-specific business problems. Building an AI interface tailored specifically for biopharma MSLs shows cross-disciplinary capability between software engineering and biomedical sciences.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800 bg-[#0a101f]">
                      <h3 className="text-slate-200 font-bold text-xs mb-1.5 flex items-center gap-1.5">
                        <Activity className="w-4 h-4 text-blue-400" /> Value Pitch 2: Advanced AI UX Patterns
                      </h3>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Most applicant portfolios contain simple chatbot wrappers. Proving that you designed an "Agentic UI" with a "Thought Trace" to build user trust showcases a sophisticated understanding of human-AI collaboration.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800 bg-[#0a101f]">
                      <h3 className="text-slate-200 font-bold text-xs mb-2">Ready-to-Use Resume Bullet Points:</h3>
                      <ul className="space-y-2 text-[11px] text-slate-400 list-disc pl-5">
                        <li>
                          <strong className="text-slate-300">"Designed and engineered an AI-powered Medical Literature Synthesis Agent querying the Europe PMC API, reducing clinical search-to-insight time from hours to minutes."</strong>
                        </li>
                        <li>
                          <strong className="text-slate-300">"Architected a 'Thought Trace' UI to expose real-time LLM processing steps, increasing dashboard transparency and trust for clinical stakeholders."</strong>
                        </li>
                        <li>
                          <strong className="text-slate-300">"Implemented automated study classification heuristics to triage clinical trial phases (Phase 1-3, Meta-Analysis) directly from abstract metadata."</strong>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 7: AI Vibe-Coding Prompts */}
              {activeTab === 7 && (
                <div className="space-y-6">
                  <div className="border-b border-slate-800 pb-4">
                    <span className="text-emerald text-xs font-mono font-bold uppercase tracking-wider block mb-1">
                      7. AI Vibe-Coding Prompts
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-100 tracking-tight">
                      AI Vibe-Coding Prompt Runway
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Copy and click any prompt block below to review the exact instructions used to prompt this dashboard into existence:
                    </p>
                  </div>

                  <div className="space-y-4">
                    {promptsList.map((item) => {
                      const isExpanded = expandedPrompt === item.id;
                      return (
                        <div 
                          key={item.id}
                          className="rounded-xl border border-slate-800 bg-[#0b1325] overflow-hidden"
                        >
                          <div 
                            onClick={() => setExpandedPrompt(isExpanded ? null : item.id)}
                            className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-800/20 transition-all"
                          >
                            <div className="flex items-center gap-3">
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 border border-slate-800 text-emerald font-bold shrink-0">
                                {item.step}
                              </span>
                              <h3 className="font-bold text-xs text-slate-200 truncate">{item.title}</h3>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCopy(item.prompt, item.id);
                                }}
                                className="p-1.5 rounded-lg border border-slate-800 hover:border-slate-600 bg-slate-900/60 text-slate-400 hover:text-slate-200 transition-colors shrink-0"
                                title="Copy Prompt"
                              >
                                {copiedId === item.id ? (
                                  <Check className="w-3.5 h-3.5 text-emerald" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <span className="text-[10px] text-slate-500 font-mono">
                                {isExpanded ? 'Collapse' : 'Expand'}
                              </span>
                            </div>
                          </div>

                          {isExpanded && (
                            <div className="p-4 border-t border-slate-800 bg-[#070b16] font-mono text-[11px] leading-relaxed text-slate-400 overflow-x-auto select-all max-h-60">
                              {item.prompt}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Slide 8: Further Enhancements */}
              {activeTab === 8 && (
                <div className="space-y-6">
                  <div className="border-b border-slate-800 pb-4">
                    <span className="text-emerald text-xs font-mono font-bold uppercase tracking-wider block mb-1">
                      8. Further Enhancements
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-100 tracking-tight">
                      Enterprise Roadmap & Further Enhancements
                    </h2>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    This application acts as a foundational prototype. For institutional and clinical environments, the following roadmap features can be integrated:
                  </p>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl border border-slate-800 bg-[#0a101f]">
                      <div className="flex items-center gap-2 mb-2">
                        <ShieldAlert className="w-4 h-4 text-orange-400" />
                        <h3 className="text-slate-200 font-bold text-xs">Full-Text PDF RAG</h3>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Transition from indexing paper abstracts to ingesting full-text clinical study PDFs using vector databases, ensuring deep retrieval-augmented clinical evidence verification.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800 bg-[#0a101f]">
                      <div className="flex items-center gap-2 mb-2">
                        <Database className="w-4 h-4 text-blue-400" />
                        <h3 className="text-slate-200 font-bold text-xs">Multi-Source Ingestion</h3>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Expand queries beyond Europe PMC to include parallel endpoints like PubMed, ClinicalTrials.gov, and bioRxiv for cross-source comparison and validation.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800 bg-[#0a101f]">
                      <div className="flex items-center gap-2 mb-2">
                        <Activity className="w-4 h-4 text-emerald" />
                        <h3 className="text-slate-200 font-bold text-xs">Active Monitoring Alerts</h3>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Implement automated cron tasks that query literature endpoints daily, immediately alert key stakeholders (e.g. via Slack/Email) if a new safety signal is published.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800 bg-[#0a101f]">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="w-4 h-4 text-purple-400" />
                        <h3 className="text-slate-200 font-bold text-xs">Biopharma Workspace Sharing</h3>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        Provide multi-user workspace access, allowing medical teams to annotate extracts, tag researchers, and export findings into pre-formatted PowerPoint decks.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

// Simple Helper Icon components to avoid complex imports if needed
function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}
