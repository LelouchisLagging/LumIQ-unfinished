import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Course, UserState, Lesson } from '../types';
import * as LucideIcons from 'lucide-react';
import { ArrowLeft, CheckCircle2, Lock, Star, Trophy, Github, ExternalLink, Link as LinkIcon, Zap as ZapIcon } from 'lucide-react';

const DECORATIVE_SYMBOLS = ['{ }', '< >', '//', '[ ]', '=>', 'prompt:', 'output:', 'null', 'true', 'const', 'AI', '>>', '0x1', '::'];

const THIRD_PARTY_LINKS: Record<string, { icon: any, label: string, url: string, color: string }> = {
  'github': { icon: Github, label: 'GitHub', url: 'https://github.com', color: 'bg-[#24292e]' },
  'n8n': { icon: ZapIcon, label: 'n8n', url: 'https://n8n.io', color: 'bg-[#ff6d5a]' },
  'make': { icon: LinkIcon, label: 'Make.com', url: 'https://make.com', color: 'bg-[#6a1b9a]' },
  'zapier': { icon: ZapIcon, label: 'Zapier', url: 'https://zapier.com', color: 'bg-[#ff4f00]' },
};
import { cn } from '../lib/utils';

interface CoursePathProps {
  course: Course;
  userState: UserState;
  onBack: () => void;
  onSelectLesson: (lesson: Lesson) => void;
}

export const CoursePath: React.FC<CoursePathProps> = ({ course, userState, onBack, onSelectLesson }) => {
  const allLessons = course.units.flatMap(u => u.lessons);
  const completedCount = allLessons.filter(l => userState.completedLessons.includes(l.id)).length;
  const progress = (completedCount / allLessons.length) * 100;

  const thirdParty = Object.entries(THIRD_PARTY_LINKS).find(([key]) => course.id.toLowerCase().includes(key));

  const decorativeSymbols = useMemo(() => {
    const result = [];
    const countPerSide = 8;
    const colors = ['#00E5FF', '#6366F1'];
    for (let i = 0; i < countPerSide; i++) {
      // Left side
      result.push({
        id: `left-${i}`,
        text: DECORATIVE_SYMBOLS[i % DECORATIVE_SYMBOLS.length],
        left: `${Math.random() * 15}%`,
        top: `${(i / countPerSide) * 100 + (Math.random() * 10)}%`,
        size: Math.floor(Math.random() * 10) + 11,
        opacity: (Math.random() * 0.18) + 0.12,
        duration: (Math.random() * 4) + 4,
        delay: Math.random() * 2,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
      // Right side
      result.push({
        id: `right-${i}`,
        text: DECORATIVE_SYMBOLS[(i + 5) % DECORATIVE_SYMBOLS.length],
        right: `${Math.random() * 15}%`,
        top: `${(i / countPerSide) * 100 + (Math.random() * 10)}%`,
        size: Math.floor(Math.random() * 10) + 11,
        opacity: (Math.random() * 0.18) + 0.12,
        duration: (Math.random() * 4) + 4,
        delay: Math.random() * 2,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    return result;
  }, []);

  return (
    <div className="pb-32 min-h-screen relative overflow-hidden">
      {/* Background Dot Matrix */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{ 
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', 
          backgroundSize: '20px 20px' 
        }} 
      />

      {/* Floating Code Symbols */}
      {decorativeSymbols.map((s) => (
        <motion.div
          key={s.id}
          initial={{ opacity: s.opacity }}
          animate={{ 
            y: [0, -5, 0],
            opacity: [s.opacity, s.opacity - 0.05, s.opacity]
          }}
          transition={{ 
            duration: s.duration, 
            repeat: Infinity, 
            delay: s.delay,
            ease: "easeInOut" 
          }}
          className="absolute pointer-events-none z-0"
          style={{
            left: s.left,
            right: s.right,
            top: s.top,
            fontSize: `${s.size}px`,
            fontFamily: '"Fira Code", "Courier New", monospace',
            color: s.color,
            textShadow: `0 0 8px ${s.color}`,
          }}
        >
          {s.text}
        </motion.div>
      ))}

      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-bg/80 backdrop-blur-xl border-b border-white/5 px-6 py-4">
        <div className="max-w-md mx-auto flex items-center justify-between gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white/5 rounded-full transition-colors shrink-0">
            <ArrowLeft size={24} />
          </button>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display font-bold text-sm truncate uppercase tracking-widest text-slate-400">{course.title}</h2>
              <span className="text-[10px] font-bold text-accent-blue">{Math.round(progress)}%</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5">
              <motion.div 
                className="h-full bg-gradient-to-r from-accent-blue to-accent-violet"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {thirdParty && (() => {
              const Icon = thirdParty[1].icon;
              return (
                <a 
                  href={thirdParty[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "p-2 rounded-xl text-white hover:scale-110 transition-all shadow-lg",
                    thirdParty[1].color
                  )}
                  title={`Open ${thirdParty[1].label}`}
                >
                  <Icon size={20} />
                </a>
              );
            })()}
            <div className="flex items-center gap-1 text-accent-violet font-bold bg-accent-violet/10 px-3 py-1.5 rounded-xl border border-accent-violet/20">
              <Trophy size={16} />
              <span className="text-sm">{completedCount}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 py-12">
        {/* Daily Challenge Banner */}
        {userState.dailyChallenge && !userState.dailyChallenge.completed && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 p-6 glass-card border-yellow-500/20 bg-yellow-500/5 rounded-3xl flex items-center gap-6"
          >
            <div className="w-12 h-12 rounded-2xl bg-yellow-500/20 flex items-center justify-center shrink-0">
              <ZapIcon size={24} className="text-yellow-500 fill-yellow-500" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold text-white mb-1">Daily Challenge</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{userState.dailyChallenge.description}</p>
            </div>
            <div className="text-right shrink-0">
              <span className="text-xs font-bold text-yellow-500">+{userState.dailyChallenge.rewardXp} XP</span>
            </div>
          </motion.div>
        )}

        <div className="space-y-24 relative">
          {/* Path Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-2 bg-slate-800 -z-10">
            {/* Electricity Fill Simulation */}
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: `${progress}%` }}
              className="w-full bg-gradient-to-b from-accent-blue via-accent-cyan to-accent-blue shadow-[0_0_15px_rgba(59,130,246,0.5)]"
            />
          </div>

          {/* Glowing Connecting Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-[#00E5FF]/20 shadow-[0_0_8px_rgba(0,229,255,0.5)] -z-10">
            <motion.div
              animate={{ top: ['-10%', '110%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 w-full h-32 bg-gradient-to-b from-transparent via-[#00E5FF] to-transparent shadow-[0_0_15px_#00E5FF] blur-[1px]"
            />
          </div>

          {course.units.map((unit, unitIdx) => (
            <section key={unit.id} className="space-y-12">
              <div className="relative z-10 w-full max-w-sm mx-auto rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(99,102,241,0.15)] border border-[#6366F1]/40 bg-gradient-to-r from-[#1a1a2e] to-[#16213e] p-6 flex flex-col items-center text-center">
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#00E5FF]" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#00E5FF] mb-2">Unit {unitIdx + 1}</span>
                <h3 className="text-2xl font-serif font-bold text-white mb-2">{unit.title}</h3>
                <p className="text-white/60 text-xs">{unit.description}</p>
              </div>

              <div className="flex flex-col items-center gap-12">
                {unit.lessons.map((lesson, lessonIdx) => {
                  const isCompleted = userState.completedLessons.includes(lesson.id);
                  const lessonGlobalIdx = allLessons.findIndex(l => l.id === lesson.id);
                  const isLocked = lessonGlobalIdx > 0 && !userState.completedLessons.includes(allLessons[lessonGlobalIdx - 1].id);
                  const isCurrent = !isCompleted && !isLocked;
                  
                  // Zig-zag pattern
                  const xOffset = Math.sin(lessonIdx * 0.8) * 60;

                  return (
                    <motion.button
                      key={lesson.id}
                      disabled={isLocked}
                      onClick={() => onSelectLesson(lesson)}
                      whileHover={!isLocked ? { scale: 1.1 } : {}}
                      whileTap={!isLocked ? { scale: 0.9 } : {}}
                      initial={isLocked ? { opacity: 0.6, scale: 0.9 } : { opacity: 1, scale: 1 }}
                      animate={isCurrent ? { y: [0, -10, 0] } : {}}
                      transition={isCurrent ? { repeat: Infinity, duration: 2 } : {}}
                      style={{ x: xOffset }}
                      className={cn(
                        "relative group",
                        isLocked && "grayscale"
                      )}
                    >
                      {isCurrent && (
                        <div className="absolute inset-0 -m-4 rounded-full bg-accent-blue/20 animate-ping" />
                      )}
                      
                      <div className={cn(
                        "w-20 h-20 rounded-full flex items-center justify-center border-b-8 transition-all relative z-10 overflow-hidden",
                        isCompleted ? "bg-white border-slate-300 text-black" :
                        isCurrent ? "bg-white border-slate-300 text-black shadow-[0_0_30px_rgba(99,102,241,0.6)]" :
                        "bg-slate-800 border-slate-900 text-slate-600"
                      )}>
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={isLocked ? "locked" : isCompleted ? "completed" : "current"}
                            animate={isCurrent ? { 
                              scale: [0.95, 1, 0.95],
                            } : {}}
                            transition={isCurrent ? { repeat: Infinity, duration: 2, ease: "easeInOut" } : {}}
                            className={cn("relative z-10 flex items-center justify-center", isLocked && "opacity-30 grayscale")}
                          >
                            {(() => {
                              const Icon = (LucideIcons as any)[lesson.conceptCard?.icon || 'Star'];
                              return (
                                <div className="relative">
                                  <Icon size={32} className={lesson.conceptCard?.icon ? "" : "fill-current"} />
                                  {isLocked && (
                                    <div className="absolute -bottom-2 -right-2 bg-slate-800 rounded-full p-1 border-2 border-slate-900">
                                      <Lock size={12} className="text-slate-400" />
                                    </div>
                                  )}
                                  {isCompleted && (
                                    <>
                                      <motion.div 
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                        className="absolute -inset-3 rounded-full border-2 border-accent-cyan border-dashed opacity-50 pointer-events-none"
                                      />
                                      <div className="absolute -bottom-2 -right-2 bg-bg rounded-full p-0.5 border-2 border-accent-cyan">
                                        <CheckCircle2 size={14} className="text-accent-cyan" />
                                      </div>
                                    </>
                                  )}
                                </div>
                              );
                            })()}
                          </motion.div>
                        </AnimatePresence>

                        {/* Lock Shatter Effect Simulation */}
                        {!isLocked && !isCompleted && (
                          <motion.div 
                            initial={{ opacity: 1 }}
                            animate={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-900/50 flex items-center justify-center pointer-events-none"
                          >
                            <div className="w-full h-full animate-pulse bg-accent-blue/10" />
                          </motion.div>
                        )}
                      </div>

                      {/* Tooltip-style label */}
                      <div className={cn(
                        "absolute top-full mt-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-opacity",
                        isLocked ? "opacity-40 bg-slate-900 text-slate-600" : "opacity-100 bg-slate-800 text-slate-300"
                      )}>
                        {lesson.title.split(':')[0]}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
};
