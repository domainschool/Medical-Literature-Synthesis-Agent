import React from 'react';
import { motion } from 'framer-motion';
import { Loader2, CheckCircle2, Circle, AlertCircle } from 'lucide-react';

export type TraceStepStatus = 'pending' | 'active' | 'completed' | 'error';

export interface TraceStep {
  id: string;
  label: string;
  status: TraceStepStatus;
}

interface ThoughtTraceProps {
  steps: TraceStep[];
}

export const ThoughtTrace: React.FC<ThoughtTraceProps> = ({ steps }) => {
  return (
    <div className="bg-[#0b1120] border border-slate-800 rounded-xl p-5 flex flex-col h-full shadow-lg">
      <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-6 flex items-center gap-2">
        Thought Trace
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald"></span>
        </span>
      </h3>
      
      <div className="flex-1 space-y-6 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px before:h-full before:w-[1px] before:bg-gradient-to-b before:from-slate-800 before:via-slate-800 before:to-transparent">
        {steps.map((step, idx) => (
          <motion.div 
            key={step.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="relative flex items-start gap-4"
          >
            <div className="flex items-center justify-center bg-[#0b1120] py-1 z-10 w-6 h-6 rounded-full shrink-0">
              {step.status === 'completed' && <CheckCircle2 className="w-5 h-5 text-emerald" />}
              {step.status === 'active' && <Loader2 className="w-5 h-5 text-sky-400 animate-spin" />}
              {step.status === 'pending' && <Circle className="w-5 h-5 text-slate-700" />}
              {step.status === 'error' && <AlertCircle className="w-5 h-5 text-red-500" />}
            </div>
            <div className="flex-1 pt-1">
              <p className={`text-sm ${
                step.status === 'completed' ? 'text-slate-300' :
                step.status === 'active' ? 'text-sky-400 font-medium' :
                step.status === 'error' ? 'text-red-400' :
                'text-slate-600'
              }`}>
                {step.label}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
