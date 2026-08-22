import { useState } from 'react';
import { Search, History, FileText, Activity, AlertCircle } from 'lucide-react';
import { useEuropePMC } from './hooks/useEuropePMC';
import { PaperCard } from './components/PaperCard';
import { ThoughtTrace, TraceStep } from './components/ThoughtTrace';
import { synthesizeAbstracts, SynthesisResult } from './services/synthesis';
import { SynthesisReport } from './components/SynthesisReport';
import { Settings } from './components/Settings';
import { About } from './components/About';
import { Prompts } from './components/Prompts';
import { Terminal } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'about' | 'prompts'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [history, setHistory] = useState<string[]>(['mRNA vaccines in Oncology', 'CRISPR Cas9 editing', 'GLP-1 agonists']);
  const { searchPapers, papers, loading, error } = useEuropePMC();
  const [selectedPaperId, setSelectedPaperId] = useState<string | null>(null);
  const [synthesis, setSynthesis] = useState<SynthesisResult | null>(null);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  
  const initialSteps: TraceStep[] = [
    { id: '1', label: 'Searching Europe PMC repositories...', status: 'pending' },
    { id: '2', label: 'Extracting unstructured abstract text...', status: 'pending' },
    { id: '3', label: 'Analyzing data for Efficacy and Safety signals...', status: 'pending' },
    { id: '4', label: 'Synthesizing Key Takeaways...', status: 'pending' }
  ];
  
  const [traceSteps, setTraceSteps] = useState<TraceStep[]>(initialSteps);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    if (!history.includes(searchQuery.trim())) {
      setHistory(prev => [searchQuery.trim(), ...prev]);
    }
    
    // Reset state for new search
    setSelectedPaperId(null);
    setSynthesis(null);
    setIsSynthesizing(true);
    setTraceSteps([
      { id: '1', label: 'Searching Europe PMC repositories...', status: 'active' },
      { id: '2', label: 'Extracting unstructured abstract text...', status: 'pending' },
      { id: '3', label: 'Analyzing data for Efficacy and Safety signals...', status: 'pending' },
      { id: '4', label: 'Synthesizing Key Takeaways...', status: 'pending' }
    ]);

    const results = await searchPapers(searchQuery);
    
    if (results.length > 0) {
      setTraceSteps(prev => prev.map(s => s.id === '1' ? { ...s, status: 'completed' } : s));
      
      // Extraction phase
      setTimeout(async () => {
        setTraceSteps(prev => prev.map(s => s.id === '2' ? { ...s, status: 'active' } : s));
        
        setTimeout(async () => {
          setTraceSteps(prev => prev.map(s => 
            s.id === '2' ? { ...s, status: 'completed' } : 
            s.id === '3' ? { ...s, status: 'active' } : s
          ));
          
          // Trigger synthesis (Mock LLM delay)
          const result = await synthesizeAbstracts(results);
          
          setTraceSteps(prev => prev.map(s => 
            s.id === '3' ? { ...s, status: 'completed' } : 
            s.id === '4' ? { ...s, status: 'active' } : s
          ));
          
          setTimeout(() => {
            setTraceSteps(prev => prev.map(s => s.id === '4' ? { ...s, status: 'completed' } : s));
            setSynthesis(result);
            setIsSynthesizing(false);
          }, 800);
          
        }, 1200);
      }, 500);
    } else {
      setTraceSteps(prev => prev.map(s => s.id === '1' ? { ...s, status: 'error' } : s));
      setIsSynthesizing(false);
    }
  };

  return (
    <div className="flex w-full h-screen bg-navy text-slate-300 font-sans overflow-hidden">
      {/* Sidebar - Search History */}
      <aside className="w-64 border-r border-slate-800 bg-[#0b1120] flex flex-col shrink-0">
        <div className="p-4 border-b border-slate-800 flex items-center gap-2">
          <Activity className="w-6 h-6 text-emerald" />
          <h1 className="font-bold text-slate-100 text-sm tracking-wide">MED-SYNTH</h1>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
          <div>
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              Navigation
            </h2>
            <ul className="space-y-1">
              <li>
                <button 
                  onClick={() => setCurrentView('dashboard')}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors flex items-center gap-2 ${currentView === 'dashboard' ? 'bg-slate-800 text-emerald' : 'text-slate-400 hover:bg-slate-800 hover:text-emerald'}`}
                >
                  <Activity className="w-4 h-4 shrink-0" />
                  Dashboard
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentView('about')}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors flex items-center gap-2 ${currentView === 'about' ? 'bg-slate-800 text-emerald' : 'text-slate-400 hover:bg-slate-800 hover:text-emerald'}`}
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  About the Project
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentView('prompts')}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors flex items-center gap-2 ${currentView === 'prompts' ? 'bg-slate-800 text-emerald' : 'text-slate-400 hover:bg-slate-800 hover:text-emerald'}`}
                >
                  <Terminal className="w-4 h-4 shrink-0" />
                  Build Prompts
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
              <History className="w-4 h-4" />
              Search History
            </h2>
            <ul className="space-y-2">
            {history.map((item, idx) => (
              <li key={idx}>
                <button 
                  onClick={() => setSearchQuery(item)}
                  className="w-full text-left px-3 py-2 rounded-md text-sm text-slate-400 hover:bg-slate-800 hover:text-emerald transition-colors flex items-center gap-2 truncate"
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item}</span>
                </button>
              </li>
            ))}
          </ul>
          </div>
        </div>

        {/* Sidebar Footer - Settings */}
        <div className="p-4 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">System Ready</span>
          </div>
          <Settings />
        </div>
      </aside>

      {/* Main Content Area */}
      {currentView === 'about' ? (
        <main className="flex-1 overflow-y-auto h-full relative min-w-0">
          <About onClose={() => setCurrentView('dashboard')} />
        </main>
      ) : currentView === 'prompts' ? (
        <main className="flex-1 overflow-y-auto h-full relative min-w-0">
          <Prompts />
        </main>
      ) : (
        <main className="flex-1 flex flex-col h-full relative min-w-0">
          {/* Header Search Area */}
          <header className="p-6 border-b border-slate-800 bg-navy/80 backdrop-blur-md z-10">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-semibold text-slate-100 mb-4 tracking-tight">Clinical Evidence Synthesis</h2>
            <form onSubmit={handleSearch} className="relative flex gap-3">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-3 border border-slate-700 rounded-lg leading-5 bg-[#0b1120] text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald focus:border-emerald transition-colors sm:text-sm"
                  placeholder="Enter therapeutic topic (e.g., 'mRNA vaccines in Oncology')..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button 
                type="submit"
                disabled={loading || isSynthesizing}
                className="bg-emerald text-navy hover:bg-emerald/90 px-6 py-3 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Synthesize
              </button>
            </form>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 flex gap-6">
          {/* Main Results Column */}
          <div className="flex-1 max-w-2xl flex flex-col">
            {loading ? (
              <div className="flex flex-col gap-4 animate-pulse mt-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-32 bg-[#0b1120] border border-slate-800 rounded-xl"></div>
                ))}
              </div>
            ) : error ? (
              <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 flex items-start gap-3 mt-4">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Failed to fetch data</h4>
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            ) : papers.length > 0 ? (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Recent Publications ({papers.length})
                </h3>
                {papers.map(paper => (
                  <PaperCard 
                    key={paper.id}
                    paper={paper}
                    isSelected={selectedPaperId === paper.id}
                    onClick={() => setSelectedPaperId(paper.id)}
                  />
                ))}
                
                {synthesis && (
                  <SynthesisReport synthesis={synthesis} />
                )}
                
                {isSynthesizing && !synthesis && !loading && (
                   <div className="mt-6 flex flex-col items-center justify-center p-8 border border-slate-800 rounded-xl bg-[#0b1120] animate-pulse">
                     <Activity className="w-8 h-8 text-emerald mb-3 animate-bounce" />
                     <p className="text-slate-400 text-sm">LLM is synthesizing clinical data...</p>
                   </div>
                )}
              </div>
            ) : (
              <div className="text-center mt-20">
                <Activity className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-400">Ready for Query</h3>
                <p className="text-slate-500 mt-1 text-sm">Enter a topic above to query the Europe PMC API.</p>
              </div>
            )}
          </div>
          
          {/* Right Sidebar - Thought Trace */}
          <div className="w-80 shrink-0">
            <ThoughtTrace steps={traceSteps} />
          </div>
        </div>
      </main>
      )}
    </div>
  );
}

export default App;
