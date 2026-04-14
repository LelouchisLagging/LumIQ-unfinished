import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Achievement } from '../achievements';
import * as Icons from 'lucide-react';

interface AchievementModalProps {
  achievement: Achievement;
  onClose: () => void;
}

const RARITY_COLORS = {
  COMMON: 'border-slate-400 text-slate-400 shadow-slate-400/20',
  UNCOMMON: 'border-green-500 text-green-500 shadow-green-500/30',
  RARE: 'border-blue-500 text-blue-500 shadow-blue-500/40',
  EPIC: 'border-purple-500 text-purple-500 shadow-purple-500/50',
  LEGENDARY: 'border-yellow-400 text-yellow-400 shadow-yellow-400/60 animate-pulse',
  SECRET: 'border-black text-white shadow-black/50'
};

export const AchievementModal: React.FC<AchievementModalProps> = ({ achievement, onClose }) => {
  const IconComponent = (Icons as any)[achievement.icon] || Icons.Award;
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    if (achievement.rarity === 'LEGENDARY') {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
    // Auto close after 4 seconds
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [achievement.rarity, onClose]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div 
        animate={isShaking ? { x: [-10, 10, -10, 10, 0], y: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-sm text-center flex flex-col items-center"
      >
        {/* Badge Slams Down */}
        <motion.div
          initial={{ y: -500, scale: 2, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className={`w-32 h-32 rounded-2xl border-4 flex items-center justify-center bg-slate-900 shadow-[0_0_50px_rgba(0,0,0,0.5)] ${RARITY_COLORS[achievement.rarity]}`}
        >
          <IconComponent size={64} className="drop-shadow-lg" />
        </motion.div>

        {/* Name Types Out */}
        <div className="mt-8 h-8">
          <h2 className="text-2xl font-black text-white uppercase tracking-widest font-mono">
            {achievement.name.split('').map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.05 }}
              >
                {char}
              </motion.span>
            ))}
          </h2>
        </div>

        {/* Rarity Fades In */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className={`mt-2 text-xs font-bold tracking-[0.3em] uppercase ${RARITY_COLORS[achievement.rarity].split(' ')[1]}`}
        >
          {achievement.rarity} ACHIEVEMENT
        </motion.div>

        {/* XP Bounces In */}
        <motion.div
          initial={{ x: 200, opacity: 0, scale: 0.5 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 2 }}
          className="mt-6 px-6 py-2 bg-white/10 rounded-full border border-white/20 flex items-center gap-2"
        >
          <span className="text-accent-blue font-bold">+{achievement.xpReward} XP</span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
