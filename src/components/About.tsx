import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, BrainCircuit, Activity, ChevronDown, 
  Layers, ShieldAlert, Sparkles, Target, 
  BookOpen, ArrowRight, CheckCircle2, XCircle 
} from 'lucide-react';

export function About() {
  const [activeBlueprintTab, setActiveBlueprintTab] = useState<'mvp' | 'enterprise'>('enterprise');

  const bentoItems = [
    {
      title: 'Data Acquisition',
      desc: 'Real-time Europe PMC API integration fetching the latest clinical research.',
      icon: <Database className="w-6 h-6 text-emerald" />,
      colSpan: 'col-span-12 md:col-span-4',
    },
    {
      title: 'Synthesis Engine',
      desc: 'Targeted LLM extraction for Drug Interactions & Efficacy Results, not just generic summaries.',
      icon: <BrainCircuit className="w-6 h-6 text-blue-400" />,
      colSpan: 'col-span-12 md:col-span-8',
    },
    {
      title: 'Agentic UI (Thought Trace)',
      desc: 'Glass-box processing builds stakeholder trust by exposing the AI mental model.',
      icon: <Activity className="w-6 h-6 text-purple-400" />,
      colSpan: 'col-span-12 md:col-span-8',
    },
    {
      title: 'EBM Triage',
      desc: 'Dynamic tagging of clinical evidence tiers (e.g., Phase 3).',
      icon: <Layers className="w-6 h-6 text-orange-400" />,
      colSpan: 'col-span-12 md:col-span-4',
    }
  ];

  const learningSteps = [
    { title: 'Input Topic', desc: 'MSL enters therapeutic area (e.g., "mRNA oncology").' },
    { title: 'API Call', desc: 'Secure query to Europe PMC.' },
    { title: 'Abstract Extraction', desc: 'Parse title, abstract, and author metadata.' },
    { title: 'LLM Synthesis', desc: 'Extraction of Safety & Efficacy markers.' },
    { title: 'Structured Output', desc: 'Markdown-ready report generation.' },
  ];

  return (
    <div className="w-full bg-[#030712] text-slate-200 overflow-x-hidden font-sans">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center">
        {/* Subtle mesh background effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 blur-[120px] rounded-full" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-sm text-emerald-400 mb-6 font-mono">
            <Sparkles className="w-4 h-4" /> Augmented Intelligence for EBM
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-emerald-100 to-slate-400">
            Conquer the Information Blizzard
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Over 1 million papers are added to PubMed annually. 
            Stop drowning in unstructured text. Start extracting structured, clinical insights in seconds.
          </p>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 z-10 cursor-pointer text-slate-500 hover:text-emerald-400 transition-colors"
        >
          <ChevronDown className="w-8 h-8" />
          <span className="sr-only">Scroll to Explore</span>
        </motion.div>
      </section>

      {/* 2. Pain Point Interactive Card */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-100 mb-4">The Knowledge Gap</h2>
          <p className="text-slate-400">Life-saving data exists, but it isn't always applied.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="group relative p-8 rounded-2xl bg-gradient-to-b from-red-500/10 to-[#0b1120] border border-red-500/20 overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center mb-6 text-red-400">
                <XCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-200 mb-2">The Old Way</h3>
              <p className="text-slate-400 mb-6">MSLs spending 4 hours manually reviewing noisy PubMed search results to find relevant efficacy signals.</p>
              <div className="font-mono text-4xl text-red-400/80 font-bold">
                1M+
                <span className="block text-sm text-slate-500 font-sans mt-2">Papers/Year to manually scan</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="group relative p-8 rounded-2xl bg-gradient-to-b from-emerald-500/10 to-[#0b1120] border border-emerald-500/20 overflow-hidden"
          >
             <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50" />
             <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-6 text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-200 mb-2">The Synthesis Agent</h3>
              <p className="text-slate-400 mb-6">Targeted queries map unstructured data into structured insights for adverse events and efficacy.</p>
              <div className="font-mono text-4xl text-emerald-400/80 font-bold">
                4 Min
                <span className="block text-sm text-slate-500 font-sans mt-2">Time-to-Insight</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. The Secret Sauce Bento Grid */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-100 mb-4">The Technical Architecture</h2>
          <p className="text-slate-400">Vibe coding meets rigorous clinical utility.</p>
        </div>

        <div className="grid grid-cols-12 gap-4">
          {bentoItems.map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className={`group p-8 rounded-3xl bg-[#0b1120] border border-slate-800 hover:border-slate-600 transition-colors relative overflow-hidden ${item.colSpan}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800/0 via-slate-800/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <motion.div 
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="mb-6 inline-block p-3 rounded-xl bg-slate-900/50"
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-slate-200 mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Builder’s Blueprint Comparison */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-100 mb-4">Builder's Blueprint</h2>
          <p className="text-slate-400">Why a standard wrapper isn't enough for Medical Affairs.</p>
        </div>

        <div className="bg-[#0b1120] rounded-3xl border border-slate-800 overflow-hidden p-2">
          <div className="flex p-1 bg-slate-900 rounded-2xl mb-6">
            <button 
              onClick={() => setActiveBlueprintTab('mvp')}
              className={`flex-1 py-3 px-6 rounded-xl text-sm font-semibold transition-all ${
                activeBlueprintTab === 'mvp' 
                ? 'bg-slate-800 text-slate-200 shadow-lg' 
                : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              The Standard MVP
            </button>
            <button 
              onClick={() => setActiveBlueprintTab('enterprise')}
              className={`flex-1 py-3 px-6 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                activeBlueprintTab === 'enterprise' 
                ? 'bg-emerald-500/10 text-emerald-400 shadow-lg border border-emerald-500/20' 
                : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Target className="w-4 h-4" /> The Enterprise Standard
            </button>
          </div>

          <div className="p-8 min-h-[300px]">
            <AnimatePresence mode="wait">
              {activeBlueprintTab === 'mvp' ? (
                <motion.div 
                  key="mvp"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6 text-slate-400"
                >
                  <div className="flex items-start gap-4">
                    <XCircle className="w-6 h-6 text-slate-600 shrink-0 mt-1" />
                    <div>
                      <strong className="block text-slate-300 mb-1">Generic Summarization</strong>
                      "Black box" LLMs provide flat paragraphs that miss critical safety contraindications.
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <XCircle className="w-6 h-6 text-slate-600 shrink-0 mt-1" />
                    <div>
                      <strong className="block text-slate-300 mb-1">Opacity</strong>
                      Stakeholders (VPs, MSLs) reject tools they can't trust because the reasoning is hidden.
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="enterprise"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6 text-slate-400"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-1" />
                    <div>
                      <strong className="block text-emerald-100 mb-1">Targeted Extraction</strong>
                      Prompting specifically looks for Efficacy Results (statistical significance) and Safety Signals (Grade 3/4 AEs).
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <ShieldAlert className="w-6 h-6 text-emerald-400 shrink-0 mt-1" />
                    <div>
                      <strong className="block text-emerald-100 mb-1">Agentic Transparency</strong>
                      The "Thought Trace" exposes the mental model of the AI step-by-step, guaranteeing compliance and trust.
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. Interactive Learning Path */}
      <section className="py-24 px-6 max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-100 mb-4">The Data Flow</h2>
          <p className="text-slate-400">Step-by-step augmented intelligence.</p>
        </div>

        <div className="relative border-l border-slate-800 ml-6 md:ml-0 md:pl-0 space-y-12">
          {learningSteps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute left-[-20px] md:left-[-6px] top-1 w-10 h-10 bg-[#0b1120] border border-emerald-500/50 rounded-full flex items-center justify-center text-emerald-400 font-mono text-sm shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                {idx + 1}
              </div>
              <div className="bg-[#0b1120] border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-colors">
                <h3 className="text-lg font-bold text-slate-200 mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. The Domain School Footer */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative p-1 rounded-3xl bg-gradient-to-r from-slate-800 via-emerald-500/50 to-slate-800 p-[1px] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent translate-x-[-100%] animate-[shimmer_3s_infinite]" />
            <div className="bg-[#0b1120] rounded-3xl p-10 md:p-16 text-center relative z-10">
              <BookOpen className="w-12 h-12 text-emerald-400 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-6">The Power of Domain Knowledge</h2>
              <p className="text-slate-400 max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
                Code is becoming a commodity, but Domain Knowledge is becoming a currency. 
                The future belongs to the "T-Shaped" professional: deep technical execution powered by an even deeper understanding of the industry's problems.
              </p>
              
              <button className="group relative inline-flex items-center gap-2 px-8 py-4 bg-slate-100 text-[#0b1120] font-bold rounded-xl overflow-hidden hover:scale-105 transition-transform">
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                Join the Masterclass <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
