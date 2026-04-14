import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, Reorder } from 'motion/react';
import { PuzzleData } from '../types';
import { Puzzle, ChevronUp, ChevronDown, CheckCircle2, XCircle, RotateCcw, GripVertical, Code, Zap, Timer, Send, Sparkles, Bot } from 'lucide-react';
import { cn } from '../lib/utils';

interface PuzzleViewProps {
  puzzle: PuzzleData;
  courseTitle: string;
  onCorrect: () => void;
  onWrong?: () => void;
}

export const PuzzleView: React.FC<PuzzleViewProps> = ({ puzzle, courseTitle, onCorrect, onWrong }) => {
  const [reorderItems, setReorderItems] = useState<string[]>(puzzle.items || []);
  const [fillAnswers, setFillAnswers] = useState<string[]>(new Array(puzzle.correctAnswers?.length || 0).fill(''));
  const [matchingSelections, setMatchingSelections] = useState<{ left: string | null, right: string | null }>({ left: null, right: null });
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [rewriteInput, setRewriteInput] = useState('');
  const [speedTime, setSpeedTime] = useState(puzzle.timeLimit || 30);
  const [speedIdx, setSpeedIdx] = useState(0);
  const [speedCorrect, setSpeedCorrect] = useState(0);
  const [showStamp, setShowStamp] = useState(false);
  const [shuffledOptions, setShuffledOptions] = useState<{text: string, originalIndex: number}[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (puzzle.options) {
      const options = puzzle.options.map((text, originalIndex) => ({ text, originalIndex }));
      // Fisher-Yates shuffle
      for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
      }
      setShuffledOptions(options);
    }
  }, [puzzle]);

  useEffect(() => {
    if (puzzle.items) {
      setReorderItems(puzzle.items);
      setHasMoved(false);
      setHasChecked(false);
    }
    if (puzzle.correctAnswers) setFillAnswers(new Array(puzzle.correctAnswers.length).fill(''));
    setMatchedPairs([]);
    setMatchingSelections({ left: null, right: null });
    setRewriteInput('');
    setSpeedIdx(0);
    setSpeedCorrect(0);
    setSpeedTime(puzzle.timeLimit || 30);
    
    if (puzzle.type === 'speed-round') {
      timerRef.current = setInterval(() => {
        setSpeedTime(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            checkAnswer();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [puzzle]);

  const handleReorder = (newItems: string[]) => {
    setReorderItems(newItems);
    setHasMoved(true);
  };

  const checkAnswer = (manualIdx?: number) => {
    if (isChecking) return;
    setIsChecking(true);
    let correct = false;

    if (puzzle.type === 'reorder' || puzzle.type === 'prompt-builder') {
      correct = JSON.stringify(reorderItems) === JSON.stringify(puzzle.correctOrder);
    } else if (puzzle.type === 'fill-blank') {
      correct = JSON.stringify(fillAnswers) === JSON.stringify(puzzle.correctAnswers);
    } else if (puzzle.type === 'matching') {
      correct = matchedPairs.length === (puzzle.pairs?.length || 0);
    } else if (puzzle.type === 'predict-output') {
      correct = manualIdx === puzzle.correctIndex;
      setShowStamp(true);
    } else if (puzzle.type === 'spot-flaw') {
      correct = manualIdx === puzzle.flawIndex;
    } else if (puzzle.type === 'rewrite') {
      // Mock AI evaluation
      const score = Math.random() * 100;
      correct = score >= (puzzle.targetScore || 80);
    } else if (puzzle.type === 'speed-round') {
      correct = speedCorrect >= (puzzle.speedQuestions?.length || 0) * 0.7;
    }

    setFeedback(correct ? 'correct' : 'incorrect');
    setHasChecked(true);

    if (correct) {
      setTimeout(() => {
        onCorrect();
        setShowStamp(false);
      }, 1500);
    } else {
      if (onWrong) onWrong();
      setTimeout(() => {
        setFeedback(null);
        setIsChecking(false);
        setShowStamp(false);
      }, 1500);
    }
  };

  const handleSpeedAnswer = (answer: boolean) => {
    const isCorrect = answer === puzzle.speedQuestions?.[speedIdx].answer;
    if (isCorrect) {
      setSpeedCorrect(prev => prev + 1);
      setSpeedTime(prev => prev + 2);
    }
    
    if (speedIdx < (puzzle.speedQuestions?.length || 0) - 1) {
      setSpeedIdx(prev => prev + 1);
    } else {
      clearInterval(timerRef.current!);
      checkAnswer();
    }
  };

  const handleMatchingClick = (side: 'left' | 'right', value: string) => {
    if (matchedPairs.includes(value)) return;

    const newSelections = { ...matchingSelections, [side]: value };
    setMatchingSelections(newSelections);

    if (newSelections.left && newSelections.right) {
      const isMatch = puzzle.pairs?.some(p => p.left === newSelections.left && p.right === newSelections.right);
      
      if (isMatch) {
        setMatchedPairs(prev => [...prev, newSelections.left!, newSelections.right!]);
        setMatchingSelections({ left: null, right: null });
        
        // Auto-check if all matched
        if (matchedPairs.length + 2 === (puzzle.pairs?.length || 0) * 2) {
          setTimeout(checkAnswer, 500);
        }
      } else {
        // Visual feedback for wrong match
        setFeedback('incorrect');
        setTimeout(() => {
          setMatchingSelections({ left: null, right: null });
          setFeedback(null);
        }, 500);
      }
    }
  };

  const handleFillOption = (option: string) => {
    const nextBlank = fillAnswers.findIndex(a => !a);
    if (nextBlank !== -1) {
      const newAnswers = [...fillAnswers];
      newAnswers[nextBlank] = option;
      setFillAnswers(newAnswers);
    }
  };

  const resetFill = () => {
    setFillAnswers(new Array(fillAnswers.length).fill(''));
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="px-6 pt-12 max-w-md mx-auto space-y-12"
    >
      {/* Puzzle Header */}
      <div className="text-center space-y-4">
        <motion.div 
          animate={feedback === 'incorrect' ? { x: [-10, 10, -10, 10, 0] } : {}}
          className={cn(
            "w-20 h-20 rounded-3xl flex items-center justify-center mx-auto border-2 transition-colors duration-500",
            feedback === 'correct' ? "bg-green-500/20 border-green-500 text-green-500" :
            feedback === 'incorrect' ? "bg-red-500/20 border-red-500 text-red-500" :
            "bg-indigo-500/10 border-indigo-500/20 text-indigo-500"
          )}
        >
          {feedback === 'correct' ? <CheckCircle2 size={40} /> : 
           feedback === 'incorrect' ? <XCircle size={40} /> : 
           <Puzzle size={40} />}
        </motion.div>
        <div className="space-y-2">
          <span className="text-accent-blue font-bold uppercase tracking-widest text-[10px]">Interactive Challenge</span>
          <h2 className="text-2xl font-bold text-white leading-tight">{puzzle.question}</h2>
        </div>
      </div>

      {/* Prompt Builder Puzzle */}
      {(puzzle.type === 'prompt-builder' || puzzle.type === 'reorder') && (
        <div className="space-y-8">
          <Reorder.Group 
            axis="y" 
            values={reorderItems} 
            onReorder={handleReorder}
            className="space-y-3"
          >
            {reorderItems.map((item, idx) => (
              <Reorder.Item key={item} value={item}>
                <div className="flex items-center gap-3 p-4 glass-card border-white/10 hover:border-accent-blue/30 transition-all group cursor-grab active:cursor-grabbing">
                  <GripVertical size={16} className="text-slate-600" />
                  <span className="font-bold text-sm text-white flex-1">{item}</span>
                  <span className="bg-slate-800 text-slate-400 text-[10px] font-bold px-2 py-1 rounded-full">
                    {idx + 1}
                  </span>
                </div>
              </Reorder.Item>
            ))}
          </Reorder.Group>

          <AnimatePresence>
            {hasChecked && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-2xl bg-black/40 border border-white/5 space-y-3"
              >
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  <Bot size={14} />
                  <span>Simulated AI Response</span>
                </div>
                <p className={cn(
                  "text-sm font-mono leading-relaxed",
                  feedback === 'incorrect' ? "text-red-400 animate-pulse" : "text-slate-300"
                )}>
                  {feedback === 'incorrect' ? (puzzle.glitchResponse || "ERROR: MALFORMED_PROMPT_STRUCTURE") : (puzzle.aiResponse || "Waiting for valid structure...")}
                </p>
              </motion.div>
            )}
            {!hasChecked && (
              <div className="p-6 rounded-2xl bg-black/20 border border-white/5 text-center">
                <p className="text-xs text-slate-600 font-medium italic">
                  Arrange the components then verify your solution.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Spot the Flaw Puzzle */}
      {puzzle.type === 'spot-flaw' && (
        <div className="space-y-6">
          <div className="p-8 rounded-3xl bg-[#16161E] border border-white/5 font-mono text-sm leading-relaxed relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-accent-blue/20" />
            <div className="flex flex-wrap gap-x-2 gap-y-1">
              {puzzle.template?.split(' ').map((word, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.1, color: '#4F46E5' }}
                  onClick={() => checkAnswer(i)}
                  className={cn(
                    "transition-colors",
                    feedback === 'incorrect' && i === puzzle.flawIndex ? "text-red-500 underline decoration-wavy" : 
                    feedback === 'correct' && i === puzzle.flawIndex ? "text-green-500 bg-green-500/10 px-1 rounded" :
                    "text-slate-400"
                  )}
                >
                  {word}
                </motion.button>
              ))}
            </div>
          </div>
          {feedback === 'correct' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-xs text-green-400">
              <strong>Correct!</strong> {puzzle.flawExplanation}
            </motion.div>
          )}
        </div>
      )}

      {/* Predict the Output Puzzle */}
      {puzzle.type === 'predict-output' && (
        <div className="space-y-8">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 font-mono text-sm text-accent-cyan">
            <span className="text-[10px] text-slate-500 block mb-2 uppercase tracking-widest">Input Prompt:</span>
            "{puzzle.question}"
          </div>
          <div className="space-y-4">
            {puzzle.options?.map((opt, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => checkAnswer(i)}
                className={cn(
                  "w-full p-6 glass-card text-left text-sm transition-all border-2 relative overflow-hidden",
                  feedback === 'correct' && i === puzzle.correctIndex ? "border-green-500 bg-green-500/10" :
                  feedback === 'incorrect' && i !== puzzle.correctIndex ? "border-red-500 bg-red-500/10" :
                  "border-white/5"
                )}
              >
                {opt}
                {showStamp && i === puzzle.correctIndex && (
                  <motion.div 
                    initial={{ scale: 2, opacity: 0, rotate: -20 }}
                    animate={{ scale: 1, opacity: 1, rotate: -10 }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 border-4 border-green-500 text-green-500 px-4 py-1 font-black text-xl rounded uppercase"
                  >
                    CORRECT OUTPUT
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Rewrite the Prompt Puzzle */}
      {puzzle.type === 'rewrite' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-sm text-slate-400 italic">
            " {puzzle.question} "
          </div>
          <div className="relative">
            <textarea 
              value={rewriteInput}
              onChange={(e) => setRewriteInput(e.target.value)}
              placeholder="Rewrite the prompt to be more effective..."
              className="w-full h-40 bg-black/40 border border-white/10 rounded-2xl p-6 text-sm text-white focus:outline-none focus:border-accent-blue transition-all resize-none font-mono"
            />
            <div className="absolute bottom-4 right-4 text-[10px] font-mono text-slate-600">
              {rewriteInput.length} chars
            </div>
          </div>
          <button 
            onClick={() => checkAnswer()}
            disabled={!rewriteInput.trim() || isChecking}
            className="w-full py-4 bg-accent-blue text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-accent-blue/80 transition-all disabled:opacity-50"
          >
            <Sparkles size={18} />
            Evaluate with LUX
          </button>
        </div>
      )}

      {/* Speed Round Puzzle */}
      {puzzle.type === 'speed-round' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-accent-cyan">
              <Timer size={20} />
              <span className="text-2xl font-mono font-bold">{speedTime}s</span>
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-slate-500">
              Question {speedIdx + 1} / {puzzle.speedQuestions?.length}
            </div>
          </div>
          
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              animate={{ width: `${(speedTime / (puzzle.timeLimit || 30)) * 100}%` }}
              className={cn("h-full transition-colors", speedTime < 10 ? "bg-red-500" : "bg-accent-cyan")}
            />
          </div>

          <div className="p-10 glass-card text-center space-y-8">
            <h3 className="text-2xl font-bold text-white">
              {puzzle.speedQuestions?.[speedIdx].question}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => handleSpeedAnswer(true)}
                className="py-6 bg-green-500/20 border border-green-500/30 rounded-2xl text-green-500 font-bold hover:bg-green-500/30 transition-all"
              >
                TRUE
              </button>
              <button 
                onClick={() => handleSpeedAnswer(false)}
                className="py-6 bg-red-500/20 border border-red-500/30 rounded-2xl text-red-500 font-bold hover:bg-red-500/30 transition-all"
              >
                FALSE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fill in the Blank Puzzle */}
      {puzzle.type === 'fill-blank' && (
        <div className="space-y-12">
          <div className="text-2xl leading-relaxed text-slate-300 text-center font-medium bg-white/5 p-10 rounded-[2.5rem] border border-white/5 shadow-inner">
            {puzzle.template?.split(/\{(\d+)\}/).map((part, i) => {
              if (i % 2 === 1) {
                const blankIdx = parseInt(part);
                const answer = fillAnswers[blankIdx];
                return (
                  <motion.span 
                    key={i}
                    animate={answer ? { scale: [1, 1.1, 1] } : {}}
                    className={cn(
                      "inline-flex items-center justify-center mx-2 border-b-4 min-w-[140px] h-12 transition-all",
                      answer ? "border-accent-blue text-accent-blue font-black" : "border-slate-700 text-slate-700"
                    )}
                  >
                    {answer || '________'}
                  </motion.span>
                );
              }
              return <span key={i}>{part}</span>;
            })}
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap justify-center gap-4">
              {puzzle.options?.map((option) => {
                const isUsed = fillAnswers.includes(option);
                return (
                  <motion.button
                    key={option}
                    disabled={isUsed || isChecking}
                    onClick={() => handleFillOption(option)}
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className={cn(
                      "px-8 py-5 rounded-3xl font-bold text-xl transition-all border-2",
                      isUsed 
                        ? "bg-slate-800/50 border-transparent text-slate-600 cursor-not-allowed" 
                        : "glass-card border-white/10 hover:border-accent-blue text-white shadow-lg"
                    )}
                  >
                    {option}
                  </motion.button>
                );
              })}
            </div>
            
            <button 
              onClick={resetFill}
              disabled={isChecking}
              className="mx-auto flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors"
            >
              <RotateCcw size={12} />
              Reset Blanks
            </button>
          </div>
        </div>
      )}

      {/* Matching Puzzle */}
      {puzzle.type === 'matching' && puzzle.pairs && (
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-4">
            {puzzle.pairs.map((pair, i) => (
              <motion.button
                key={`left-${i}`}
                disabled={matchedPairs.includes(pair.left) || isChecking}
                onClick={() => handleMatchingClick('left', pair.left)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "w-full p-6 rounded-3xl font-bold text-sm transition-all border-2 text-left",
                  matchedPairs.includes(pair.left) ? "bg-green-500/10 border-green-500/50 text-green-500 opacity-50" :
                  matchingSelections.left === pair.left ? "bg-accent-blue/20 border-accent-blue text-accent-blue" :
                  "glass-card border-white/10 text-white"
                )}
              >
                {pair.left}
              </motion.button>
            ))}
          </div>
          <div className="space-y-4">
            {[...puzzle.pairs].sort(() => Math.random() - 0.5).map((pair, i) => (
              <motion.button
                key={`right-${i}`}
                disabled={matchedPairs.includes(pair.right) || isChecking}
                onClick={() => handleMatchingClick('right', pair.right)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "w-full p-6 rounded-3xl font-bold text-sm transition-all border-2 text-left",
                  matchedPairs.includes(pair.right) ? "bg-green-500/10 border-green-500/50 text-green-500 opacity-50" :
                  matchingSelections.right === pair.right ? "bg-accent-blue/20 border-accent-blue text-accent-blue" :
                  "glass-card border-white/10 text-white"
                )}
              >
                {pair.right}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Footer Action */}
      <div className="space-y-4">
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => checkAnswer()}
          disabled={isChecking}
          className={cn(
            "w-full py-6 text-xl font-bold rounded-2xl transition-all duration-500",
            isChecking ? "bg-slate-800 text-slate-500 cursor-not-allowed" :
            "bg-accent-cyan text-bg shadow-[0_0_30px_rgba(34,211,238,0.4)] hover:shadow-[0_0_40px_rgba(34,211,238,0.6)]"
          )}
        >
          {isChecking ? "Checking..." : "Verify Solution"}
        </motion.button>
        
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">
          DRAG ITEMS TO REORDER
        </p>
      </div>
    </motion.div>
  );
};
