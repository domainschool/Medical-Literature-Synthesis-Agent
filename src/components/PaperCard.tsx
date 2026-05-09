import React from 'react';
import { FileText, Calendar, Beaker } from 'lucide-react';
import { PMCPaper } from '../hooks/useEuropePMC';
import { determineEvidenceLevel } from '../utils/evidence';

interface PaperCardProps {
  paper: PMCPaper;
  isSelected: boolean;
  onClick: () => void;
}

export const PaperCard: React.FC<PaperCardProps> = ({ paper, isSelected, onClick }) => {
  const evidenceLevel = determineEvidenceLevel(paper.title, paper.abstractText);

  return (
    <div 
      onClick={onClick}
      className={`p-4 rounded-xl border transition-all cursor-pointer ${
        isSelected 
          ? 'bg-emerald/10 border-emerald/50' 
          : 'bg-[#0b1120] border-slate-800 hover:border-slate-600'
      }`}
    >
      <div className="flex gap-3">
        <div className="mt-1">
          <FileText className={`w-5 h-5 ${isSelected ? 'text-emerald' : 'text-slate-500'}`} />
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2 gap-2">
            <h3 className={`font-semibold text-sm leading-snug ${isSelected ? 'text-slate-100' : 'text-slate-300'}`}>
              {paper.title}
            </h3>
            <span className="shrink-0 flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider bg-slate-800 text-slate-300 px-2 py-1 rounded-md border border-slate-700">
              <Beaker className="w-3 h-3 text-emerald" />
              {evidenceLevel}
            </span>
          </div>
          <p className="text-xs text-slate-500 mb-3 line-clamp-2 leading-relaxed">
            {paper.abstractText.replace(/<[^>]*>?/gm, '')}
          </p>
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="truncate max-w-[200px]">{paper.authorString}</span>
            <div className="flex items-center gap-1 shrink-0">
              <Calendar className="w-3 h-3" />
              <span>{paper.firstPublicationDate}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
