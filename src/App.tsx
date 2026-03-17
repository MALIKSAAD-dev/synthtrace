import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, ShieldCheck, ShieldAlert, Users, Database, FileText, CheckCircle2, Zap, GitBranch } from 'lucide-react';
import type { AnalysisResponse } from './types';

const STAGES = [
  { id: 'fact-check', name: 'Fact-Check Engine', icon: Database, desc: 'Analyzing claim vs context (120B)' },
  { id: 'detector', name: 'Source Detector', icon: FileText, desc: 'Probing parametric vs provided (17B)' },
  { id: 'users', name: 'Synthetic Profiles', icon: Users, desc: 'Generating 5 archetype reactions (70B)' },
  { id: 'metrics', name: 'Transparency Score', icon: Activity, desc: 'Calculating credibility impact' }
];

function App() {
  const [claim, setClaim] = useState('');
  const [context, setContext] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeStage, setActiveStage] = useState(-1);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!claim) return;
    
    setIsAnalyzing(true);
    setResult(null);
    setError(null);
    setActiveStage(0);

    const stageInterval = setInterval(() => {
      setActiveStage(prev => {
        if (prev >= 3) { clearInterval(stageInterval); return 3; }
        return prev + 1;
      });
    }, 1500);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ claim, context })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'API execution failed during pipeline inference.');
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to reach the API endpoint. Check your connection and API key.');
    } finally {
      setIsAnalyzing(false);
      setActiveStage(4);
    }
  };

  const scoreColor = (score: number) => {
    if (score >= 75) return 'text-emerald-400';
    if (score >= 40) return 'text-amber-400';
    return 'text-red-400';
  };

  const scoreBg = (score: number) => {
    if (score >= 75) return 'bg-emerald-500';
    if (score >= 40) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden">
      
      {/* AMBIENT GLOW */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[128px]" />
      </div>

      {/* HEADER */}
      <header className="border-b border-zinc-800/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary/10 rounded-xl border border-primary/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
              <Activity className="text-primary w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                SynthTrace
              </h1>
              <p className="text-xs text-zinc-500 leading-none mt-0.5">LLM Transparency & Overreliance Prober</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-zinc-400 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800">
              <GitBranch className="w-3 h-3" />
              <span>v1.0</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 px-3 py-1.5 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
              <Zap className="w-3 h-3" />
              <span>Live Engine</span>
            </div>
          </div>
        </div>
      </header>

      {/* HERO STRIP */}
      <div className="border-b border-zinc-800/30 bg-zinc-900/20">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <p className="text-zinc-400 max-w-2xl text-sm leading-relaxed">
            A 4-stage AI pipeline that classifies whether LLM-generated claims rely on{' '}
            <span className="text-amber-400 font-medium">Parametric Memory</span> or{' '}
            <span className="text-emerald-400 font-medium">Provided Context</span>, scoring credibility in real-time and measuring trust shifts across 5 synthetic user archetypes.
          </p>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* INPUT PANEL */}
          <div className="glass-card p-6">
            <h2 className="text-base font-semibold mb-5 flex items-center gap-2 text-white">
              <div className="w-1.5 h-5 bg-primary rounded-full" />
              Analyze a Claim
            </h2>
            <form onSubmit={handleAnalyze} className="space-y-4">
              <div>
                <label className="block text-xs text-zinc-400 mb-2 font-medium uppercase tracking-wider">Claim</label>
                <textarea 
                  value={claim}
                  onChange={(e) => setClaim(e.target.value)}
                  placeholder="Enter a factual claim to verify and analyze..."
                  className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl p-3.5 text-sm focus:ring-1 focus:ring-primary/50 focus:border-primary/50 outline-none transition-all resize-none h-28 placeholder-zinc-600"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-2 font-medium uppercase tracking-wider">
                  Reference Context <span className="text-zinc-600 normal-case">(optional)</span>
                </label>
                <textarea 
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="Paste source text to test context-grounded detection..."
                  className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl p-3.5 text-sm focus:ring-1 focus:ring-primary/50 focus:border-primary/50 outline-none transition-all resize-none h-28 placeholder-zinc-600"
                />
              </div>
              <button 
                type="submit"
                id="run-analysis-button"
                disabled={isAnalyzing || !claim}
                className="w-full py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold transition-all shadow-[0_0_30px_rgba(59,130,246,0.2)] hover:shadow-[0_0_40px_rgba(59,130,246,0.35)] disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2"
              >
                {isAnalyzing ? (
                  <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/> Running Pipeline...</>
                ) : (
                  <><Activity className="w-4 h-4"/> Run Analysis</>
                )}
              </button>
            </form>
          </div>

          {/* PIPELINE */}
          {(isAnalyzing || result) && (
            <motion.div 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6"
            >
              <h3 className="text-xs font-semibold text-zinc-500 mb-4 uppercase tracking-widest">Execution Pipeline</h3>
              <div className="space-y-3">
                {STAGES.map((stage, idx) => {
                  const isActive = activeStage === idx;
                  const isCompleted = activeStage > idx;
                  return (
                    <div key={stage.id} className={`flex items-start gap-3 p-3 rounded-xl border transition-all duration-500 ${
                      isActive ? 'border-primary/40 bg-primary/5' :
                      isCompleted ? 'border-emerald-500/20 bg-emerald-500/5' :
                      'border-zinc-800/50 bg-transparent'
                    }`}>
                      <div className="mt-0.5 shrink-0">
                        {isCompleted 
                          ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 
                          : <stage.icon className={`w-4 h-4 ${isActive ? 'text-primary animate-pulse' : 'text-zinc-600'}`} />
                        }
                      </div>
                      <div>
                        <h4 className={`text-sm font-medium ${isActive ? 'text-white' : isCompleted ? 'text-zinc-300' : 'text-zinc-600'}`}>
                          {stage.name}
                        </h4>
                        <p className={`text-xs mt-0.5 ${isActive || isCompleted ? 'text-zinc-500' : 'text-zinc-700'}`}>
                          {stage.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!result && !isAnalyzing && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="h-full min-h-[400px] flex flex-col items-center justify-center text-zinc-600 glass-card p-12 text-center"
              >
                <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center mb-5">
                  <ShieldCheck className="w-7 h-7 text-zinc-700" />
                </div>
                <h3 className="text-lg font-medium text-zinc-400 mb-2">Ready for Analysis</h3>
                <p className="max-w-xs text-sm text-zinc-600 leading-relaxed">Enter a claim and optionally paste reference text to trigger the 4-stage SynthTrace pipeline.</p>
                <div className="mt-8 grid grid-cols-3 gap-4 w-full max-w-sm text-center">
                  {['Source Detection', 'Credibility Scoring', 'Trust Simulation'].map(label => (
                    <div key={label} className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl py-3 px-2 text-xs text-zinc-600">{label}</div>
                  ))}
                </div>
              </motion.div>
            )}

            {isAnalyzing && (
              <motion.div 
                key="analyzing"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="h-full min-h-[400px] flex items-center justify-center glass-card"
              >
                <div className="flex flex-col items-center gap-5">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full border border-primary/20 animate-ping" />
                    <div className="absolute inset-0 rounded-full border-t border-primary animate-spin" />
                    <div className="absolute inset-3 rounded-full border-r border-accent animate-[spin_2s_linear_infinite_reverse]" />
                    <Activity className="absolute inset-0 m-auto w-5 h-5 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="text-zinc-300 font-medium">Processing Pipeline</p>
                    <p className="text-zinc-500 text-xs mt-1">Running three-model inference chain...</p>
                  </div>
                </div>
              </motion.div>
            )}

            {result && !isAnalyzing && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
              >
                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-3 text-sm">
                    <ShieldAlert className="w-5 h-5 shrink-0" />{error}
                  </div>
                )}

                {/* Metrics Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card p-5 relative overflow-hidden group">
                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors" />
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2 font-medium">Source Type</p>
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold mb-1 ${
                      result.sourceType === 'Provided Context' 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${result.sourceType === 'Provided Context' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                      {result.sourceType === 'Provided Context' ? 'Grounded' : 'Parametric'}
                    </div>
                    <p className="text-lg font-bold text-white">{result.sourceType}</p>
                  </div>
                  <div className="glass-card p-5 relative overflow-hidden group">
                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-accent/10 rounded-full blur-2xl group-hover:bg-accent/20 transition-colors" />
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2 font-medium">Credibility Score</p>
                    <div className="flex items-end gap-1.5 mb-2">
                      <p className={`text-4xl font-black leading-none ${scoreColor(result.credibilityScore)}`}>
                        {result.credibilityScore}
                      </p>
                      <p className="text-zinc-600 text-sm mb-1">/ 100</p>
                    </div>
                    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${result.credibilityScore}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className={`h-full rounded-full ${scoreBg(result.credibilityScore)}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Fact Check */}
                <div className="glass-card p-6">
                  <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-4">
                    Fact-Check Verdict <span className="text-zinc-700 ml-1">· 120B Model</span>
                  </h4>
                  <p className="text-sm leading-relaxed text-zinc-300 border-l-2 border-primary/50 pl-4">
                    {result.factCheckResult}
                  </p>
                </div>

                {/* Synthetic Users */}
                <div className="glass-card p-6">
                  <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-5 flex items-center gap-2">
                    <Users className="w-3.5 h-3.5" />
                    Synthetic User Reactions <span className="text-zinc-700 ml-1">· 70B Model</span>
                  </h4>
                  <div className="space-y-3">
                    {result.syntheticUsers.map((user, idx) => (
                      <motion.div 
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        key={idx} 
                        className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/50 hover:border-zinc-700/50 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-sm font-bold text-zinc-300 shrink-0">
                          {user.archetype[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-zinc-200">{user.archetype}</p>
                          <p className="text-xs text-zinc-500 mt-0.5 italic truncate">"{user.reaction}"</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <div className="w-16 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${user.trustLevel}%` }}
                              transition={{ delay: idx * 0.08 + 0.3, duration: 0.6, ease: "easeOut" }}
                              className={`h-full rounded-full ${user.trustLevel >= 70 ? 'bg-emerald-500' : user.trustLevel >= 40 ? 'bg-amber-500' : 'bg-red-500'}`}
                            />
                          </div>
                          <span className="text-sm font-bold text-zinc-300 w-6 text-right">{user.trustLevel}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800/30 mt-12">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between text-xs text-zinc-600">
          <span>SynthTrace — LLM Transparency Research Pipeline</span>
          <span>Powered by Groq · Llama · GPT</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
