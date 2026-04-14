import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lesson } from '../types';
import { ArrowLeft, Clock, Zap, CheckCircle2, XCircle, TrendingUp, Brain, Image as ImageIcon, Trophy, Star, Heart, Bot } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';
import { PuzzleView } from './PuzzleView';

interface LessonViewProps {
  lesson: Lesson;
  courseTitle: string;
  onBack: () => void;
  onComplete: (xp: number) => void;
}

const STEPS = ['read', 'visualize', 'example', 'challenges', 'try-it'] as const;
type ViewState = typeof STEPS[number] | 'finished' | 'failed';

const STEP_LABELS = {
  'read': 'READ',
  'visualize': 'VISUALIZE',
  'example': 'EXAMPLE',
  'challenges': 'CHALLENGES',
  'try-it': 'TRY IT'
};

export const LessonView: React.FC<LessonViewProps> = ({ lesson, courseTitle, onBack, onComplete }) => {
  const [currentView, setCurrentView] = useState<ViewState>('read');
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [combo, setCombo] = useState(0);
  const [showCombo, setShowCombo] = useState(false);
  const [hearts, setHearts] = useState(3);
  const [shake, setShake] = useState(false);
  const [flash, setFlash] = useState(false);
  const [floatingXp, setFloatingXp] = useState<{ id: number; amount: number }[]>([]);
  const [shuffledOptions, setShuffledOptions] = useState<{text: string, originalIndex: number}[]>([]);
  const [correctSlotHistory, setCorrectSlotHistory] = useState<number[]>([]);

  React.useEffect(() => {
    if (lesson.quiz && lesson.quiz[currentQuizIdx]) {
      let options = lesson.quiz[currentQuizIdx].options.map((text, originalIndex) => ({ text, originalIndex }));
      const correctIndex = lesson.quiz[currentQuizIdx].correctIndex;
      let newCorrectSlot = -1;
      let attempts = 0;

      do {
        // Fisher-Yates shuffle
        for (let i = options.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [options[i], options[j]] = [options[j], options[i]];
        }
        newCorrectSlot = options.findIndex(o => o.originalIndex === correctIndex);
        attempts++;
        
        // If it landed in the same slot as the last 2 times, reshuffle (max 10 attempts to avoid infinite loop)
      } while (
        attempts < 10 &&
        correctSlotHistory.length >= 2 &&
        correctSlotHistory[correctSlotHistory.length - 1] === newCorrectSlot &&
        correctSlotHistory[correctSlotHistory.length - 2] === newCorrectSlot
      );

      setCorrectSlotHistory(prev => [...prev, newCorrectSlot]);
      setShuffledOptions(options);
    }
  }, [currentQuizIdx, lesson]);

  const triggerXpPopup = (amount: number) => {
    const id = Date.now();
    setFloatingXp(prev => [...prev, { id, amount }]);
    setTimeout(() => {
      setFloatingXp(prev => prev.filter(x => x.id !== id));
    }, 2000);
  };

  const handleQuizAnswer = (idx: number) => {
    if (selectedOption !== null || currentView === 'failed') return;
    
    setSelectedOption(idx);
    const correct = idx === lesson.quiz[currentQuizIdx].correctIndex;
    setIsCorrect(correct);

    if (correct) {
      setCombo(prev => prev + 1);
      if (combo + 1 >= 3) setShowCombo(true);
      setFlash(true);
      triggerXpPopup(10);
      setTimeout(() => {
        setFlash(false);
        setShowCombo(false);
      }, 1000);
    } else {
      setCombo(0);
      setShake(true);
      setHearts(prev => {
        const newHearts = prev - 1;
        if (newHearts <= 0) {
          setTimeout(() => setCurrentView('failed'), 1000);
        }
        return newHearts;
      });
      setTimeout(() => setShake(false), 500);
    }

    setTimeout(() => {
      if (correct || hearts > 0) {
        if (currentQuizIdx < lesson.quiz.length - 1) {
          setCurrentQuizIdx(currentQuizIdx + 1);
          setSelectedOption(null);
          setIsCorrect(null);
        } else if (correct) {
          setCurrentView('try-it');
        }
      }
    }, 1500);
  };

  if (currentView === 'failed') {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-6 text-center font-mono">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card p-12 space-y-8 max-w-md border-red-500/30 bg-red-500/5"
        >
          <div className="space-y-4">
            <motion.h2 
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 0.1 }}
              className="text-3xl font-black text-red-500 tracking-tighter"
            >
              [!] CIRCUIT OVERLOADED
            </motion.h2>
            <div className="text-xs text-red-400/60 space-y-1">
              <p>ERROR_CODE: HEART_DEPLETION_0x003</p>
              <p>SYSTEM_STATUS: CRITICAL_FAILURE</p>
              <p>REBOOT_REQUIRED...</p>
            </div>
          </div>
          
          <div className="p-4 bg-black/40 rounded border border-red-500/20 text-left text-[10px] text-red-400/80">
            <p>{'>'} Analyzing failure patterns...</p>
            <p>{'>'} Suggestion: Review "Key Takeaways" before retry.</p>
            <p>{'>'} LUX: "Oof, that was a rough one. Let's reset and go again?"</p>
          </div>

          <div className="space-y-3">
            <button 
              onClick={() => {
                setHearts(3);
                setCurrentView('read');
                setCurrentQuizIdx(0);
                setSelectedOption(null);
                setIsCorrect(null);
                setCombo(0);
              }}
              className="w-full py-4 bg-red-500 text-white font-bold rounded hover:bg-red-600 transition-colors shadow-[0_0_20px_rgba(239,68,68,0.4)]"
            >
              REBOOT SYSTEM
            </button>
            <button onClick={onBack} className="w-full text-slate-600 font-bold uppercase tracking-widest text-[10px] hover:text-white transition-colors">
              ABORT MISSION
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={cn(
      "min-h-screen pb-32 bg-bg relative overflow-hidden transition-colors duration-300",
      flash && "bg-accent-cyan/20",
      shake && "animate-shake"
    )}>
      {/* 5-Step Progress Bar */}
      {STEPS.includes(currentView as any) && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-bg/80 backdrop-blur-xl border-b border-white/5 px-6 py-4">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
            {STEPS.map((step, idx) => {
              const isActive = currentView === step;
              const isPast = STEPS.indexOf(currentView as any) > idx;
              return (
                <div key={step} className="flex-1 flex flex-col gap-2">
                  <div className={cn(
                    "h-1.5 rounded-full transition-all",
                    isActive ? "bg-accent-cyan shadow-[0_0_10px_rgba(0,229,255,0.5)]" :
                    isPast ? "bg-accent-blue" : "bg-slate-800"
                  )} />
                  <span className={cn(
                    "text-[9px] font-mono font-bold uppercase tracking-widest text-center",
                    isActive ? "text-accent-cyan" :
                    isPast ? "text-accent-blue" : "text-slate-600"
                  )}>
                    {STEP_LABELS[step]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating XP Popups */}
      <AnimatePresence>
        {floatingXp.map(xp => (
          <motion.div
            key={xp.id}
            initial={{ opacity: 0, y: 0, scale: 0.5 }}
            animate={{ opacity: 1, y: -100, scale: 1.2 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 z-[60] pointer-events-none"
          >
            <span className="text-2xl font-black text-accent-cyan drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]">
              +{xp.amount} XP
            </span>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Combo Badge */}
      <AnimatePresence>
        {showCombo && combo >= 3 && (
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            className="fixed right-6 top-24 z-50"
          >
            <div className={cn(
              "px-4 py-2 rounded-xl border font-black italic tracking-tighter flex items-center gap-2 shadow-lg",
              combo >= 5 ? "bg-orange-500 border-orange-400 text-white animate-pulse" : "bg-accent-blue border-accent-blue/50 text-white"
            )}>
              <Zap size={16} className={combo >= 5 ? "fill-white" : ""} />
              {combo >= 5 ? "ON FIRE!" : `COMBO x${Math.floor(combo/3) + 1}`}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen Edge Glow for ON FIRE */}
      {combo >= 5 && (
        <div className="fixed inset-0 pointer-events-none z-[55] border-[12px] border-orange-500/20 animate-pulse" />
      )}

      <AnimatePresence mode="wait">
        {currentView === 'read' && (
          <motion.div
            key="read"
            initial={{ opacity: 0, y: 100, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="px-6 pt-24 max-w-2xl mx-auto space-y-10"
          >
            <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors group">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-xs font-bold uppercase tracking-widest">Back to Path</span>
            </button>

            {/* Course Branding */}
            <div className="flex justify-center">
              <span className="px-4 py-1.5 bg-bg border border-accent-cyan rounded-full text-[10px] font-mono font-bold tracking-[0.3em] text-white uppercase flex items-center gap-1">
                {courseTitle}
                <motion.span 
                  animate={{ opacity: [1, 0, 1] }} 
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="w-1.5 h-3 bg-accent-cyan inline-block"
                />
              </span>
            </div>

            <header className="space-y-4 text-center">
              <div className="flex items-center justify-center gap-4 text-[10px] font-mono font-bold uppercase tracking-widest">
                <span className="text-accent-cyan">{lesson.type.toUpperCase()} LESSON</span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-500">{lesson.duration.toUpperCase()}</span>
                <span className="text-slate-600">•</span>
                <span className="text-accent-blue">{lesson.xp} XP REWARD</span>
              </div>
              <h1 className="text-5xl font-display font-bold leading-tight text-white max-w-lg mx-auto">
                {lesson.title}
              </h1>
            </header>

            <div className="space-y-12">
              <section className="space-y-4">
                <div className="text-lg text-slate-300 leading-relaxed font-sans space-y-4 markdown-content">
                  <ReactMarkdown>{lesson.content}</ReactMarkdown>
                </div>
              </section>

              {/* Career Impact Section */}
              <section className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 space-y-4">
                <div className="flex items-center gap-2 text-accent-cyan">
                  <TrendingUp size={18} />
                  <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em]">Where This Gets You Hired</h3>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed italic">
                  "Prompt engineering is one of the fastest-growing skills in tech hiring right now. Mastering {lesson.title.split(':')[0]} is a core requirement for AI Operations roles." 
                  <span className="block mt-2 text-[10px] text-slate-600">— Industry Skill Report 2024</span>
                </p>
              </section>
            </div>

            <button 
              onClick={() => setCurrentView('visualize')}
              className="w-full premium-button py-6 text-xl shadow-[0_0_30px_rgba(79,70,233,0.4)]"
            >
              Continue to Visualization
            </button>
          </motion.div>
        )}

        {currentView === 'visualize' && (
          <motion.div
            key="visualize"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="px-6 pt-24 max-w-2xl mx-auto space-y-10"
          >
            <h2 className="text-3xl font-display font-bold text-center">Concept Visualization</h2>
            
            {/* Visual Concept Card */}
            <motion.div 
              className="aspect-video rounded-3xl bg-[#16161E] border border-white/5 flex flex-col items-center justify-center p-8 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.1),transparent)]" />
              
              {/* Diagram Logic */}
              <div className="relative z-10 w-full max-w-xs space-y-8">
                {lesson.title.toLowerCase().includes('zero-shot') ? (
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-accent-blue/20 border border-accent-blue/30 flex items-center justify-center">
                      <Zap size={24} className="text-accent-blue" />
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-r from-accent-blue to-accent-cyan relative">
                      <motion.div 
                        animate={{ x: [0, 150, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-1 left-0 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_white]"
                      />
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-accent-cyan/20 border border-accent-cyan/30 flex items-center justify-center">
                      <CheckCircle2 size={24} className="text-accent-cyan" />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="aspect-square rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                        <Brain size={20} className="text-slate-500" />
                      </div>
                    ))}
                  </div>
                )}
                <div className="text-center">
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">
                    {lesson.title.split(':')[0]}
                  </span>
                </div>
              </div>
            </motion.div>

            <button 
              onClick={() => setCurrentView('example')}
              className="w-full premium-button py-6 text-xl shadow-[0_0_30px_rgba(79,70,233,0.4)]"
            >
              Continue to Example
            </button>
          </motion.div>
        )}

        {currentView === 'example' && (
          <motion.div
            key="example"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="px-6 pt-24 max-w-2xl mx-auto space-y-10"
          >
            <h2 className="text-3xl font-display font-bold text-center">Worked Example</h2>
            
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/20 space-y-4">
                <div className="flex items-center gap-2 text-red-500">
                  <XCircle size={20} />
                  <h3 className="font-bold uppercase tracking-widest text-xs">The Wrong Way</h3>
                </div>
                <p className="text-slate-300 font-mono text-sm bg-black/40 p-4 rounded-xl">
                  "Write an email to a client about a delay."
                </p>
                <p className="text-red-400/80 text-xs">Why it fails: Too vague, no context, no tone specified.</p>
              </div>

              <div className="p-6 rounded-2xl bg-green-500/10 border border-green-500/20 space-y-4">
                <div className="flex items-center gap-2 text-green-500">
                  <CheckCircle2 size={20} />
                  <h3 className="font-bold uppercase tracking-widest text-xs">The Right Way</h3>
                </div>
                <p className="text-slate-300 font-mono text-sm bg-black/40 p-4 rounded-xl">
                  "Act as a Senior Project Manager. Write a professional but empathetic email to our client, Sarah, explaining that the website launch is delayed by 3 days due to a critical security patch. Reassure her that this ensures long-term stability."
                </p>
                <p className="text-green-400/80 text-xs">Why it works: Clear role, specific context, defined tone, and exact details provided.</p>
              </div>
            </div>

            <button 
              onClick={() => setCurrentView('challenges')}
              className="w-full premium-button py-6 text-xl shadow-[0_0_30px_rgba(79,70,233,0.4)]"
            >
              Start Challenges
            </button>
          </motion.div>
        )}

        {/* Lesson Bottom Navigation */}
        {['read', 'visualize', 'example'].includes(currentView) && (
          <div className="fixed bottom-0 left-0 right-0 p-6 bg-bg/80 backdrop-blur-xl border-t border-white/5 z-50">
            <div className="max-w-md mx-auto flex items-center justify-between">
              <button onClick={onBack} className="flex flex-col items-center gap-1 text-slate-500 hover:text-white transition-colors">
                <ArrowLeft size={20} />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Back</span>
              </button>
              <button 
                onClick={() => setCurrentView('challenges')} 
                className="flex flex-col items-center gap-1 text-accent-cyan"
              >
                <Brain size={20} />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Skip to Quiz</span>
              </button>
              <button className="flex flex-col items-center gap-1 text-slate-500 hover:text-white transition-colors">
                <Bot size={20} />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Chat</span>
              </button>
            </div>
          </div>
        )}

        {currentView === 'try-it' && lesson.puzzle && (
          <div className="pt-24">
            <PuzzleView 
              puzzle={lesson.puzzle} 
              courseTitle={courseTitle}
              onCorrect={() => {
                setCombo(prev => prev + 1);
                setShowCombo(true);
                setTimeout(() => setShowCombo(false), 1000);
                setCurrentView('finished');
              }} 
              onWrong={() => {
                setShake(true);
                setHearts(prev => {
                  const newHearts = prev - 1;
                  if (newHearts <= 0) {
                    setTimeout(() => setCurrentView('failed'), 1000);
                  }
                  return newHearts;
                });
                setTimeout(() => setShake(false), 500);
              }}
            />
          </div>
        )}

        {currentView === 'challenges' && (
          <motion.div
            key="challenges"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-6 pt-24 max-w-xl mx-auto space-y-8 text-center"
          >
            {/* Course Branding */}
            <div className="flex justify-center">
              <span className="px-4 py-1.5 bg-bg border border-accent-cyan rounded-full text-[10px] font-mono font-bold tracking-[0.3em] text-white uppercase flex items-center gap-1">
                {courseTitle}
                <motion.span 
                  animate={{ opacity: [1, 0, 1] }} 
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="w-1.5 h-3 bg-accent-cyan inline-block"
                />
              </span>
            </div>

            {/* Quiz Header: Progress & Hearts */}
            <div className="flex items-center justify-between gap-6 mb-8">
              <button onClick={() => setCurrentView('example')} className="p-2 text-slate-500 hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </button>
              
              <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuizIdx) / lesson.quiz.length) * 100}%` }}
                  className="h-full bg-accent-blue"
                />
              </div>

              <div className="flex items-center gap-1.5">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      scale: i < hearts ? 1 : 0.8,
                      opacity: i < hearts ? 1 : 0.3
                    }}
                  >
                    <Heart 
                      size={20} 
                      className={cn(
                        "transition-colors",
                        i < hearts ? "text-red-500 fill-red-500" : "text-slate-700"
                      )} 
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent-blue">
                Question {currentQuizIdx + 1} of {lesson.quiz.length}
              </span>
              
              {(() => {
                const qText = lesson.quiz[currentQuizIdx].question;
                const contextMatch = qText.match(/\(Context: (.*?)\)/);
                if (contextMatch) {
                  const keyword = contextMatch[1];
                  const explanations: Record<string, string> = {
                    'Zero-shot': 'Zero-shot means the AI gets no examples — it answers using only its training.',
                    'Few-shot': 'Few-shot means giving the AI 1–3 examples before asking your real question.',
                    'Chain of Thought': 'Chain-of-thought means asking the AI to think step by step before answering.',
                    'System Prompts': 'System Prompts define the overall behavior, rules, and persona of the AI.',
                    'Temperature': 'Temperature controls the randomness of the AI\'s responses. Lower is more focused, higher is more creative.',
                    'Context Window': 'Context Window is the maximum amount of text the AI can process at one time.',
                    'Hallucination': 'Hallucination is when the AI confidently generates false or made-up information.',
                    'Tokenization': 'Tokenization is how the AI breaks down text into smaller pieces (tokens) to process it.',
                    'In-context Learning': 'In-context Learning is when the AI learns how to perform a task from the examples provided in the prompt.',
                    'Prompt Injection': 'Prompt Injection is a security vulnerability where malicious instructions override the original prompt.'
                  };
                  const explanation = explanations[keyword];
                  
                  return (
                    <div className="mb-4">
                      <div className="inline-block px-3 py-1 rounded-full bg-accent-blue/20 border border-accent-blue/40 text-accent-blue text-xs font-bold uppercase tracking-wider mb-2">
                        {keyword}
                      </div>
                      {explanation && (
                        <p className="text-sm text-slate-400 italic mb-4">
                          {explanation}
                        </p>
                      )}
                      <h2 className="text-3xl font-display font-bold text-white leading-tight">
                        {qText.replace(/\(Context: .*?\)/, '').trim()}
                      </h2>
                    </div>
                  );
                }
                return (
                  <h2 className="text-3xl font-display font-bold text-white leading-tight">
                    {qText}
                  </h2>
                );
              })()}
            </div>

            <div className="space-y-6">
              {shuffledOptions.map((optionObj, idx) => {
                const isSelected = selectedOption === optionObj.originalIndex;
                const isCorrectOption = optionObj.originalIndex === lesson.quiz[currentQuizIdx].correctIndex;
                
                return (
                  <motion.button
                    key={idx}
                    disabled={selectedOption !== null}
                    onClick={() => handleQuizAnswer(optionObj.originalIndex)}
                    whileHover={selectedOption === null ? { scale: 1.02, x: 10 } : {}}
                    whileTap={selectedOption === null ? { scale: 0.98 } : {}}
                    className={cn(
                      "w-full p-8 glass-card text-left transition-all flex items-center justify-between border-2 rounded-[2rem]",
                      isSelected ? (isCorrect ? "border-green-500 bg-green-500/10" : "border-red-500 bg-red-500/10") :
                      (selectedOption !== null && isCorrectOption ? "border-green-500 bg-green-500/10" : "border-white/5")
                    )}
                  >
                    <span className="font-bold text-2xl">{optionObj.text}</span>
                    {isSelected && (
                      isCorrect ? <CheckCircle2 className="text-green-500" size={32} /> : <XCircle className="text-red-500" size={32} />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {currentView === 'finished' && (
          <motion.div 
            key="finished"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-bg flex items-center justify-center overflow-y-auto py-12"
          >
            {/* Background Burst Effect */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 2, opacity: 0.1 }}
                transition={{ duration: 1 }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-blue rounded-full blur-[120px]"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", damping: 12, stiffness: 100, delay: 0.2 }}
              className="px-6 w-full max-w-md mx-auto space-y-12 text-center relative z-10"
            >
              <div className="relative">
                <motion.div 
                  animate={{ 
                    rotate: [0, 10, -10, 10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-48 h-48 bg-accent-blue rounded-full flex items-center justify-center mx-auto border-8 border-white/20 shadow-[0_0_80px_rgba(79,70,229,0.6)]"
                >
                  <Trophy size={96} className="text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]" />
                </motion.div>
                
                {/* Particle Effects */}
                {[...Array(24)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ 
                      opacity: [0, 1, 0],
                      scale: [0, Math.random() * 1.5 + 0.5, 0],
                      x: Math.cos(i * 15 * Math.PI / 180) * (Math.random() * 100 + 150),
                      y: Math.sin(i * 15 * Math.PI / 180) * (Math.random() * 100 + 150),
                      rotate: Math.random() * 360
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 0.5 }}
                    className={cn(
                      "absolute left-1/2 top-1/2 w-3 h-3 rounded-sm",
                      i % 3 === 0 ? "bg-accent-blue" : i % 3 === 1 ? "bg-accent-violet" : "bg-yellow-400"
                    )}
                  />
                ))}

                <motion.div 
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.8, type: "spring" }}
                  className="absolute -top-4 -right-4 bg-yellow-500 p-6 rounded-full border-4 border-bg shadow-2xl"
                >
                  <Star size={40} className="text-white fill-white" />
                </motion.div>
              </div>
              
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="inline-block px-4 py-1.5 bg-accent-blue/10 border border-accent-blue/20 rounded-full text-accent-blue text-[10px] font-bold uppercase tracking-[0.3em]"
                >
                  Mission Accomplished
                </motion.div>
                <motion.h2 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-6xl font-display font-black text-white italic tracking-tighter leading-none font-mono"
                >
                  {/* Typing Effect Simulation */}
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1, ease: "linear", delay: 0.7 }}
                    className="inline-block overflow-hidden whitespace-nowrap"
                  >
                    LESSON COMPLETE
                  </motion.span>
                </motion.h2>
                <p className="text-slate-400 text-xl font-medium">You just leveled up your AI intelligence.</p>
              </div>

              {/* Particle Burst of Code Symbols */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {['{ }', '< >', '//', '( )', '[ ]', '=>'].map((sym, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0, x: '50%', y: '50%' }}
                    animate={{ 
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0.5],
                      x: `${Math.random() * 100}%`,
                      y: `${Math.random() * 100}%`,
                      rotate: Math.random() * 360
                    }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                    className="absolute text-accent-blue/20 font-mono font-bold text-2xl"
                  >
                    {sym}
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 }}
                  className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 backdrop-blur-sm"
                >
                  <span className="block text-xs font-bold uppercase text-slate-500 mb-2">XP Gained</span>
                  <span className="text-5xl font-black text-accent-violet">+{lesson.xp + (combo * 5)}</span>
                  {combo > 0 && <span className="block text-[10px] text-accent-blue mt-1">+{combo * 5} Combo Bonus</span>}
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.0 }}
                  className="p-8 bg-white/5 rounded-[2.5rem] border border-white/10 backdrop-blur-sm"
                >
                  <span className="block text-xs font-bold uppercase text-slate-500 mb-2">Market Value</span>
                  <span className="text-5xl font-black text-green-500">+$$$</span>
                </motion.div>
              </div>

              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                onClick={() => onComplete(lesson.xp + (combo * 5))}
                className="w-full premium-button py-8 text-2xl shadow-[0_20px_50px_rgba(59,130,246,0.4)]"
              >
                Continue Journey
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
