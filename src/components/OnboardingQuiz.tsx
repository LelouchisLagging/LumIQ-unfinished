import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ONBOARDING_QUESTIONS } from '../constants';
import { UserTier } from '../types';
import { ChevronRight, Sparkles } from 'lucide-react';

interface OnboardingQuizProps {
  onComplete: (tier: UserTier) => void;
}

export const OnboardingQuiz: React.FC<OnboardingQuizProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState<Record<Exclude<UserTier, null>, number>>({
    RECRUIT: 0,
    NOVICE: 0,
    APPRENTICE: 0,
    AMATEUR: 0,
    PRACTITIONER: 0,
    BUILDER: 0,
    ARCHITECT: 0,
    ENGINEER: 0,
    EXPERT: 0,
    'AUTOMATION MASTER': 0
  });

  const handleAnswer = (weight: Record<Exclude<UserTier, null>, number>) => {
    const newScores = { ...scores };
    Object.keys(weight).forEach((tier) => {
      newScores[tier as Exclude<UserTier, null>] += weight[tier as Exclude<UserTier, null>];
    });
    setScores(newScores);

    if (currentStep < ONBOARDING_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate final tier
      const finalTier = Object.entries(newScores).reduce((a, b) => (a[1] > b[1] ? a : b))[0] as UserTier;
      onComplete(finalTier);
    }
  };

  const question = ONBOARDING_QUESTIONS[currentStep];
  const progress = ((currentStep + 1) / ONBOARDING_QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen flex flex-col px-6 py-12 max-w-md mx-auto relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-accent-blue/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-accent-violet/20 rounded-full blur-[100px]" />

      <header className="mb-12">
        <div className="flex justify-between items-end mb-4">
          <span className="text-accent-blue font-bold tracking-tighter text-sm uppercase">Level Up Quiz</span>
          <span className="text-slate-500 text-xs font-mono">{currentStep + 1} / {ONBOARDING_QUESTIONS.length}</span>
        </div>
        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-accent-blue to-accent-violet"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <h2 className="text-3xl font-display font-bold mb-8 leading-tight">
              {question.question}
            </h2>

            <div className="space-y-4">
              {question.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(option.weight)}
                  className="w-full text-left p-6 glass-card hover:bg-white/10 hover:border-accent-blue/50 transition-all group flex items-center justify-between"
                >
                  <span className="text-lg font-medium group-hover:text-white transition-colors">{option.text}</span>
                  <ChevronRight className="text-slate-600 group-hover:text-accent-blue transition-colors" size={20} />
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="mt-12 text-center">
        <div className="flex items-center justify-center gap-2 text-slate-500 text-xs uppercase tracking-widest font-bold">
          <Sparkles size={14} className="text-accent-blue" />
          <span>LUMIQ AI ANALYZING...</span>
        </div>
      </footer>
    </div>
  );
};
