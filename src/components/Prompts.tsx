import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Terminal, Code2, Search, Activity, 
  BrainCircuit, Sparkles, ShieldCheck, 
  BookOpen, Copy, Check
} from 'lucide-react';

interface PromptStep {
  id: number;
  title: string;
  prompt: string;
  icon: JSX.Element;
  color: string;
}

export function Prompts() {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const promptSteps: PromptStep[] = [
    {
      id: 1,
      title: "Foundational Layout & Branding",
      icon: <Terminal className="w-5 h-5" />,
      color: "blue",
      prompt: "Initialize a Vite + React project using TypeScript and Tailwind CSS. Create a professional, 'Bloomberg-style' dashboard for a 'Medical Literature Synthesis Agent.' The UI should use a high-contrast, clinical color palette: Deep Navy (#0f172a), Slate (#64748b), and Emerald Green (#10b981) for 'Efficacy' highlights. Include a header with the title and a sidebar for search history. Use pnpm for all installations."
    },
    {
      id: 2,
      title: "Search Interface & API Integration",
      icon: <Search className="w-5 h-5" />,
      color: "emerald",
      prompt: "Add a search bar to the main dashboard where a scientist can enter a therapeutic topic (e.g., 'mRNA vaccines in Oncology'). Implement a custom hook to fetch data from the Europe PMC API. Configure it to return the 5 most recent papers, specifically capturing the title, abstractText, and authorString. Display these results as a list of clean, selectable cards."
    },
    {
      id: 3,
      title: "The 'Thought Trace' Component",
      icon: <Activity className="w-5 h-5" />,
      color: "purple",
      prompt: "Create a 'Thought Trace' window on the right side of the dashboard. This is a real-time status log that shows what the agent is doing in the background. When a search is triggered, it should show: 'Searching Europe PMC repositories...', 'Filtering for most recent clinical breakthroughs...', 'Extracting unstructured abstract text...', 'Analyzing data for Efficacy and Safety signals...'. This component is crucial for stakeholder trust through transparency."
    },
    {
      id: 4,
      title: "LLM Synthesis Engine",
      icon: <BrainCircuit className="w-5 h-5" />,
      color: "orange",
      prompt: "Integrate an LLM to process the abstracts. Do not just summarize. Use 'Entity Extraction' logic to synthesize the 5 abstracts into a 'Key Takeaways' list for a busy doctor. The prompt to the LLM must explicitly require sections for: Efficacy Results (highlighting primary outcomes and statistical significance) and Drug Interactions (identifying potential contraindications or safety signals). Use Lucide-React icons to visually distinguish these sections."
    },
    {
      id: 5,
      title: "Interactive States & UI Polish",
      icon: <Sparkles className="w-5 h-5" />,
      color: "pink",
      prompt: "Enhance the UI with Framer Motion for smooth transitions between search results and the synthesized report. Add 'loading skeletons' while the API is fetching data. Ensure that if the API fails, a clean fallback UI is shown explaining the error without breaking the app. Add a 'Copy for MSL Report' button that formats the synthesis into a professional markdown snippet."
    },
    {
      id: 6,
      title: "Domain-Driven Refinement",
      icon: <ShieldCheck className="w-5 h-5" />,
      color: "emerald",
      prompt: "Refine the extraction prompt to ensure the LLM uses high-precision terminology like 'Adverse Events' and 'Pharmacokinetics.' Add a small 'Evidence Level' badge to each paper (e.g., 'Phase 3' or 'Meta-Analysis') based on keywords found in the title or abstract. This ensures the tool supports Evidence-Based Medicine (EBM) standards."
    },
    {
      id: 7,
      title: "Documentation & Build",
      icon: <BookOpen className="w-5 h-5" />,
      color: "slate",
      prompt: "Create a final explainer.md file in the root directory. Document the architecture (Input -> Europe PMC -> LLM -> Structured UI), the core logic (Entity Extraction for Drug Interactions), and the package list. Prepare the vite.config.ts for deployment to GitHub Pages by setting the base path."
    }
  ];

  const handleCopy = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="w-full bg-[#030712] text-slate-200 min-h-screen font-sans py-20 px-6 overflow-x-hidden">
      
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center mb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-6"
        >
          <Code2 className="w-4 h-4" /> Vibe Coding Blueprint
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-100 via-blue-100 to-slate-500"
        >
          The Prompt Engineering Stack
        </motion.h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
          The exact logic and natural language instructions used to architect the Medical Literature Synthesis Agent from scratch.
        </p>
      </div>

      {/* Steps List */}
      <div className="max-w-4xl mx-auto space-y-16 relative">
        {/* Vertical line connecting steps */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-slate-800 hidden md:block" />

        {promptSteps.map((step, index) => (
          <motion.div 
            key={step.id}
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className={`relative flex flex-col md:flex-row items-center gap-8 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
          >
            {/* Step Marker */}
            <div className="absolute left-6 md:left-1/2 top-0 -translate-x-1/2 z-10 hidden md:block">
              <div className={`w-12 h-12 rounded-full bg-[#030712] border border-slate-800 flex items-center justify-center text-slate-400 shadow-[0_0_20px_rgba(0,0,0,0.5)]`}>
                {step.id}
              </div>
            </div>

            {/* Content Card */}
            <div className="w-full md:w-[calc(50%-2rem)]">
              <div className="group relative p-6 rounded-2xl bg-[#0b1120] border border-slate-800 hover:border-blue-500/50 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg bg-slate-900 border border-slate-800 group-hover:scale-110 transition-transform`}>
                    {step.icon}
                  </div>
                  <h3 className="font-bold text-slate-100">{step.title}</h3>
                </div>

                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/10 to-transparent blur opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative bg-black/40 rounded-xl p-4 border border-slate-800/50 font-mono text-xs leading-relaxed text-slate-400">
                    <div className="flex items-center justify-between mb-2 border-b border-slate-800 pb-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                      </div>
                      <button 
                        onClick={() => handleCopy(step.prompt, step.id)}
                        className="hover:text-blue-400 transition-colors"
                      >
                        {copiedId === step.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    {step.prompt}
                  </div>
                </div>
              </div>
            </div>

            {/* Spacer for MD screens to handle the alternate side */}
            <div className="hidden md:block w-[calc(50%-2rem)]" />
          </motion.div>
        ))}
      </div>

      {/* Footer CTA */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center mt-32 p-8 rounded-3xl bg-gradient-to-b from-blue-500/5 to-transparent border border-blue-500/10"
      >
        <h2 className="text-2xl font-bold mb-4">Ready to Build?</h2>
        <p className="text-slate-500 mb-8 text-sm">
          These prompts form the core reasoning of the agent. By combining clear domain intent with structured output requirements, we transform "vibe coding" into production-grade clinical software.
        </p>
        <div className="flex items-center justify-center gap-4">
           <div className="flex -space-x-2">
             {[...Array(4)].map((_, i) => (
               <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-[#030712] flex items-center justify-center text-[10px] font-bold">
                 {String.fromCharCode(65 + i)}
               </div>
             ))}
           </div>
           <span className="text-xs text-slate-500 font-medium">Join 2,400+ builders</span>
        </div>
      </motion.div>

    </div>
  );
}
