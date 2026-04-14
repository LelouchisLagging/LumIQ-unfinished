import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserState, Course } from '../types';
import { Lock, Zap, ChevronRight, Play, CheckCircle2, Layers, Puzzle, Cpu } from 'lucide-react';
import { cn } from '../lib/utils';
import { COURSES } from '../constants';

interface SandboxListProps {
  userState: UserState;
  onSelectSandbox: (tool: string) => void;
  onBack: () => void;
}

const TOOLS = [
  { id: 'zapier', name: 'Zapier', icon: Zap, color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500', lessonsLeft: 30 },
  { id: 'make', name: 'Make.com', icon: Layers, color: 'text-purple-500', bg: 'bg-purple-500/10', border: 'border-purple-500', lessonsLeft: 35 },
  { id: 'activepieces', name: 'ActivePieces', icon: Puzzle, color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500', lessonsLeft: 25 },
  { id: 'n8n', name: 'n8n', icon: Cpu, color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500', lessonsLeft: 40 },
];

export const SandboxList: React.FC<SandboxListProps> = ({ userState, onSelectSandbox, onBack }) => {
  const getUnlockProgress = (toolId: string) => {
    const course = COURSES.find(c => c.id.toLowerCase().includes(toolId));
    if (!course) return { unlocked: false, lessonsLeft: 3 };
    
    // Calculate progress for the whole course
    const allLessonIds = course.units.flatMap(u => u.lessons.map(l => l.id));
    const completedCount = allLessonIds.filter(id => userState.completedLessons.includes(id)).length;
    
    const unlocked = completedCount >= allLessonIds.length;
    
    return {
      unlocked,
      lessonsLeft: Math.max(0, allLessonIds.length - completedCount),
      total: allLessonIds.length
    };
  };

  return (
    <div className="min-h-screen bg-bg pb-32">
      <header className="p-6 border-b border-white/5 flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <ChevronRight className="rotate-180" />
        </button>
        <div>
          <h1 className="text-2xl font-display font-bold text-white">Automation Sandboxes</h1>
          <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Build & Simulate Flows</p>
        </div>
      </header>

      <main className="p-6 grid grid-cols-1 gap-6 max-w-2xl mx-auto">
        {TOOLS.map((tool) => {
          const unlocked = false; // Force locked for now to show the progress bar and remaining lessons as requested
          const lessonsLeft = tool.lessonsLeft;
          const total = tool.lessonsLeft; // 0% fill
          
          return (
            <motion.button
              key={tool.id}
              disabled={!unlocked}
              onClick={() => onSelectSandbox(tool.id)}
              whileHover={unlocked ? { scale: 1.02, y: -5 } : {}}
              whileTap={unlocked ? { scale: 0.98 } : {}}
              className={cn(
                "relative overflow-hidden p-8 rounded-[2.5rem] border-2 transition-all text-left group",
                unlocked 
                  ? "glass-card border-white/10 bg-white/[0.02] hover:border-accent-blue/50" 
                  : "bg-slate-900/80 border-white/5"
              )}
            >
              {/* Top Border Accent */}
              <div className={cn("absolute top-0 left-0 right-0 h-2", tool.bg.replace('/10', ''))} />

              <AnimatePresence>
                {!unlocked && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 z-20 pointer-events-none"
                  >
                    <div className="absolute top-6 right-6 w-10 h-10 rounded-xl bg-slate-800/80 flex items-center justify-center border border-white/10">
                      <Lock size={18} className="text-slate-400" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative z-10 flex flex-col h-full">
                <div className="space-y-6">
                  <div className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110",
                    tool.bg
                  )}>
                    <tool.icon size={32} className={cn(tool.color, "drop-shadow-[0_0_8px_rgba(0,0,0,0.5)] opacity-100")} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-white mb-2 tracking-tight opacity-100">{tool.name}</h3>
                    <p className="text-xs font-mono font-bold text-accent-cyan uppercase tracking-widest opacity-100">
                      {unlocked ? "Sandbox Active" : `${lessonsLeft} LESSONS REMAINING`}
                    </p>
                  </div>
                </div>

                {unlocked ? (
                  <div className="mt-auto pt-8 flex items-center gap-3 text-white font-bold text-sm group-hover:text-accent-blue transition-colors">
                    <div className="w-10 h-10 rounded-full bg-accent-blue flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] transition-all">
                      <Play size={16} className="fill-white ml-1" />
                    </div>
                    <span>Enter Sandbox</span>
                  </div>
                ) : (
                  <div className="mt-auto pt-8 flex flex-col gap-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Lock size={14} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Locked Content</span>
                    </div>
                    <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `0%` }} 
                        className="h-full bg-accent-cyan" 
                      />
                    </div>
                  </div>
                )}
              </div>
            </motion.button>
          );
        })}
      </main>
    </div>
  );
};
