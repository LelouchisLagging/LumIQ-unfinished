import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Zap, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

interface RankUpModalProps {
  rankName: string;
  onClose: () => void;
}

export const RankUpModal: React.FC<RankUpModalProps> = ({ rankName, onClose }) => {
  const [isAssembled, setIsAssembled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsAssembled(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
    >
      <div className="relative w-full max-w-sm text-center space-y-8">
        {/* Shatter/Assemble Animation */}
        <div className="relative h-48 flex items-center justify-center">
          <AnimatePresence>
            {!isAssembled ? (
              <motion.div 
                key="shattered"
                className="absolute inset-0 flex items-center justify-center"
                exit={{ opacity: 0, scale: 1.5, filter: 'blur(10px)' }}
              >
                {/* Fragmented pieces flying out */}
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ x: 0, y: 0, rotate: 0 }}
                    animate={{ 
                      x: (Math.random() - 0.5) * 300, 
                      y: (Math.random() - 0.5) * 300,
                      rotate: Math.random() * 360,
                      opacity: 0
                    }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="absolute w-4 h-4 bg-slate-600 rounded-sm"
                  />
                ))}
                <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-slate-700 flex items-center justify-center">
                  <Award size={48} className="text-slate-600" />
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="assembled"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative"
              >
                {/* Glow Burst */}
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="absolute inset-0 rounded-full bg-accent-blue blur-3xl"
                />
                
                <div className="relative w-32 h-32 rounded-full bg-gradient-to-tr from-accent-blue via-accent-violet to-accent-blue p-1 shadow-[0_0_50px_rgba(59,130,246,0.5)]">
                  <div className="w-full h-full rounded-full bg-bg flex items-center justify-center">
                    <Award size={64} className="text-accent-blue animate-pulse" />
                  </div>
                </div>

                {/* Floating Sparkles */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      y: [0, -20, 0],
                      opacity: [0, 1, 0],
                      scale: [0.5, 1, 0.5]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      delay: i * 0.3 
                    }}
                    className="absolute"
                    style={{ 
                      top: `${Math.random() * 100}%`, 
                      left: `${Math.random() * 100}%` 
                    }}
                  >
                    <Sparkles size={12} className="text-yellow-400" />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="space-y-2"
          >
            <span className="text-accent-blue font-mono font-bold uppercase tracking-[0.4em] text-xs">+RANK UP</span>
            <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase">
              {rankName.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 + i * 0.05 }}
                >
                  {char}
                </motion.span>
              ))}
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            className="text-slate-400 text-sm max-w-[250px] mx-auto"
          >
            Your neural capacity has expanded. New systems are now online.
          </motion.p>
        </div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3 }}
          onClick={onClose}
          className="px-8 py-3 bg-white text-bg font-bold rounded-full hover:bg-accent-blue hover:text-white transition-all shadow-xl"
        >
          Continue Journey
        </motion.button>
      </div>

      {/* Sound Cue Simulation (Visual) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-mono text-xs uppercase tracking-widest pointer-events-none"
      >
        +RANK UP
      </motion.div>
    </motion.div>
  );
};
