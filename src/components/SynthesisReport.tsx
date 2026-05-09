import React from 'react';
import { SynthesisResult } from '../services/synthesis';
import { ShieldAlert, TrendingUp, CheckCircle, Copy } from 'lucide-react';
import { motion } from 'framer-motion';

interface SynthesisReportProps {
  synthesis: SynthesisResult | null;
}

export const SynthesisReport: React.FC<SynthesisReportProps> = ({ synthesis }) => {
  if (!synthesis) return null;

  const handleCopy = () => {
    const md = `
# Clinical Synthesis Report

## 📈 Efficacy Results
${synthesis.efficacy.map(e => `- ${e}`).join('\n')}

## 🛡️ Safety & Drug Interactions
${synthesis.safety.map(s => `- ${s}`).join('\n')}

## 💡 Key Takeaways
${synthesis.keyTakeaways.map(k => `- ${k}`).join('\n')}
    `.trim();
    navigator.clipboard.writeText(md);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#0b1120] border border-slate-800 rounded-xl p-6 shadow-xl relative"
    >
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
        <h3 className="text-xl font-semibold text-slate-100">Synthesis Output</h3>
        <button 
          onClick={handleCopy}
          className="text-slate-400 hover:text-emerald transition-colors flex items-center gap-2 text-sm bg-slate-800/50 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700"
        >
          <Copy className="w-4 h-4" />
          Copy for MSL Report
        </button>
      </div>
      
      <div className="space-y-8">
        <section>
          <h4 className="flex items-center gap-2 text-emerald font-medium mb-3">
            <TrendingUp className="w-5 h-5" />
            Efficacy Results
          </h4>
          <ul className="space-y-3">
            {synthesis.efficacy.map((item, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                <CheckCircle className="w-4 h-4 text-emerald/50 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h4 className="flex items-center gap-2 text-amber-500 font-medium mb-3">
            <ShieldAlert className="w-5 h-5" />
            Safety & Drug Interactions
          </h4>
          <ul className="space-y-3">
            {synthesis.safety.map((item, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500/50 shrink-0 mt-1.5 ml-1 mr-1.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </motion.div>
  );
};
