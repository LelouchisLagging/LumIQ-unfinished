import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Sparkles, Send, RotateCcw, Award, AlertCircle, Info } from 'lucide-react';
import { cn, handleGeminiError } from '../lib/utils';
import { GoogleGenAI } from "@google/genai";

interface PlaygroundProps {
  onBack: () => void;
}

interface PromptScore {
  clarity: number;
  specificity: number;
  format: number;
  context: number;
  total: number;
}

export const Playground: React.FC<PlaygroundProps> = ({ onBack }) => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [score, setScore] = useState<PromptScore | null>(null);

  const analyzePrompt = (p: string): PromptScore => {
    // Simulated analysis based on length and keywords
    const clarity = Math.min(25, Math.floor(p.length / 10) + (p.includes('?') ? 5 : 0));
    const specificity = Math.min(25, (p.match(/,/g) || []).length * 5 + (p.length > 50 ? 10 : 0));
    const format = Math.min(25, (p.includes('\n') ? 15 : 5) + (p.includes(':') ? 10 : 0));
    const context = Math.min(25, (p.includes('act as') || p.includes('you are') ? 15 : 5) + (p.length > 100 ? 10 : 0));
    
    const total = clarity + specificity + format + context;
    return { clarity, specificity, format, context, total };
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    
    setIsGenerating(true);
    setScore(null);
    
    try {
      const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await (genAI as any).models.generateContent({
        model: "gemini-1.5-flash",
        contents: prompt
      });
      
      setResponse(response.text || "No response generated.");
      setScore(analyzePrompt(prompt));
    } catch (error) {
      console.error("Generation failed:", error);
      setResponse(handleGeminiError(error));
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg pb-32 flex flex-col">
      <header className="p-6 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <RotateCcw className="rotate-180" />
          </button>
          <div>
            <h1 className="text-2xl font-display font-bold text-white">Prompt Playground</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Free-form AI Interaction</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-accent-blue/10 border border-accent-blue/20 rounded-xl">
          <Sparkles size={14} className="text-accent-blue" />
          <span className="text-[10px] font-bold text-accent-blue uppercase tracking-widest">Experimental</span>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6 flex flex-col">
          <div className="flex-1 flex flex-col glass-card border-white/5 bg-white/[0.01] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Your Prompt</label>
              <span className="text-[10px] font-mono text-slate-600">{prompt.length} chars</span>
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Type any prompt here... (e.g. 'Act as a senior developer and explain recursion using a pizza analogy')"
              className="flex-1 bg-gradient-to-br from-accent-blue/10 via-accent-cyan/5 to-accent-violet/10 animate-gradient-xy rounded-xl p-4 border border-white/5 focus:border-accent-blue/30 focus:ring-0 text-white placeholder-slate-700 resize-none font-mono text-sm leading-relaxed transition-colors"
            />
            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className={cn(
                "w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all",
                isGenerating 
                  ? "bg-slate-800 text-slate-500" 
                  : "bg-accent-blue text-white shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]"
              )}
            >
              {isGenerating ? (
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                >
                  <RotateCcw size={18} />
                </motion.div>
              ) : (
                <Send size={18} />
              )}
              {isGenerating ? "Processing..." : "Execute Prompt"}
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="flex flex-col glass-card border-white/5 bg-black/20 p-8 space-y-6 relative overflow-hidden min-h-[400px]">
          <div className="absolute top-0 left-0 w-1 h-full bg-accent-blue/20" />
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center">
              <Bot size={20} className="text-accent-blue" />
            </div>
            <div>
              <div className="text-xs font-bold text-white uppercase tracking-widest">LUX Neural Response</div>
              <div className="text-[10px] text-slate-500">Real-time Generation</div>
            </div>
          </div>

          <div className="flex-1 text-slate-300 text-sm leading-relaxed font-mono whitespace-pre-wrap">
            {isGenerating ? (
              <div className="space-y-4">
                <div className="h-4 w-3/4 bg-white/5 rounded animate-pulse" />
                <div className="h-4 w-full bg-white/5 rounded animate-pulse" />
                <div className="h-4 w-5/6 bg-white/5 rounded animate-pulse" />
              </div>
            ) : response ? (
              <div className="space-y-8">
                <div>{response}</div>
                
                {/* Prompt Score Breakdown - Moved Inside Output Card */}
                <AnimatePresence>
                  {score && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 space-y-6"
                    >
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Prompt Analytics</h3>
                          <div className="text-3xl font-black text-white">
                            {score.total}<span className="text-slate-500 text-sm font-normal">/100</span>
                          </div>
                        </div>
                        {score.total >= 90 && (
                          <motion.div 
                            initial={{ y: -50, opacity: 0, scale: 1.5 }}
                            animate={{ y: 0, opacity: 1, scale: 1 }}
                            transition={{ type: "spring", bounce: 0.6, duration: 0.8 }}
                            className="px-3 py-1 bg-yellow-500 text-bg text-[10px] font-black rounded uppercase tracking-tighter shadow-[0_0_15px_rgba(234,179,8,0.5)]"
                          >
                            MASTER PROMPT
                          </motion.div>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-y-4">
                        {[
                          { label: 'Clarity', val: score.clarity, color: 'bg-cyan-500' },
                          { label: 'Specificity', val: score.specificity, color: 'bg-indigo-500' },
                          { label: 'Format', val: score.format, color: 'bg-purple-500' },
                          { label: 'Context', val: score.context, color: 'bg-teal-500' },
                        ].map((s, i) => (
                          <div key={s.label} className="space-y-2">
                            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                              <span>{s.label}</span>
                              <span>{s.val}/25</span>
                            </div>
                            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${(s.val / 25) * 100}%` }}
                                transition={{ delay: i * 0.3, duration: 0.8, ease: "easeOut" }}
                                className={cn("h-full", s.color)}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {score.total < 60 && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-center gap-3 p-4 bg-red-500/5 border border-red-500/40 rounded-2xl"
                        >
                          <AlertCircle className="text-red-500" size={24} />
                          <div className="text-[10px] text-red-400 leading-relaxed font-sans">
                            <strong>PROMPT TIP:</strong> Your score is low. Try adding a persona (e.g. "Act as a...") and specific formatting requirements to improve clarity and context.
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-700 space-y-4">
                <Info size={40} />
                <p className="text-center italic">Waiting for prompt execution...</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
