import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserState, AccountLink, Certificate as CertificateType } from '../types';
import * as Icons from 'lucide-react';
import { User, Settings, Shield, LogOut, Award, Star, Github, Plus, TrendingUp, CheckCircle2, Layout, Cpu, Zap, Download, Brain, Share2 } from 'lucide-react';
import { RANKS } from '../constants';
import { cn } from '../lib/utils';
import { Certificate } from './Certificate';
import { ACHIEVEMENTS } from '../achievements';

interface ProfileProps {
  userState: UserState;
  onUpdateAccount: (id: string, email: string) => void;
  onReset: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ userState, onUpdateAccount, onReset }) => {
  const [selectedCert, setSelectedCert] = React.useState<CertificateType | null>(null);
  const currentRankIdx = RANKS.findLastIndex(r => userState.xp >= r.minXp);
  const currentRank = RANKS[currentRankIdx] || RANKS[0];
  const nextRank = RANKS[currentRankIdx + 1];
  
  const rankProgress = nextRank 
    ? ((userState.xp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp)) * 100 
    : 100;

  const isBuilderOrAbove = currentRankIdx >= 5; // Builder is index 5 in the new 10-tier system

  // Calculate LumIQ Score (0-1000)
  const calculateLumIQScore = () => {
    let score = 0;
    // Lessons (up to 300)
    score += Math.min(userState.completedLessons.length * 10, 300);
    // Sandbox Missions (up to 200)
    score += Math.min(userState.sandboxMissionsCompleted.length * 20, 200);
    // Automations Built (up to 150)
    score += Math.min(userState.automationsBuilt * 15, 150);
    // Streak (up to 150)
    score += Math.min(userState.streak * 5, 150);
    // XP contribution (up to 200)
    score += Math.min(Math.floor(userState.xp / 50), 200);
    
    return Math.min(score, 1000);
  };

  const lumiqScore = calculateLumIQScore();

  return (
    <div className="pb-32 px-6 pt-12 max-w-md mx-auto space-y-10">
      <header className="text-center space-y-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative inline-block"
        >
          <div className="w-28 h-28 rounded-full bg-slate-800 border-2 border-accent-blue flex items-center justify-center mx-auto overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.2)]">
            <User size={56} className="text-slate-600" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-accent-blue p-2.5 rounded-full border-4 border-bg shadow-lg">
            <Award size={20} className="text-white" />
          </div>
        </motion.div>
        <div>
          <h2 className="text-2xl font-display font-bold text-white">Visionary Learner</h2>
          <p className="text-accent-blue font-bold text-xs uppercase tracking-[0.2em] mt-1">{currentRank.name}</p>
        </div>
      </header>

      {/* LumIQ Score Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <Brain size={18} className="text-accent-cyan" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">LumIQ Score</h3>
        </div>

        <div className="glass-card p-6 border-white/5 bg-white/[0.02] flex flex-col items-center text-center space-y-6 relative overflow-hidden">
          {/* Background Glow */}
          <div className="absolute inset-0 bg-accent-cyan/5 blur-3xl rounded-full" />
          
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background Circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="8"
              />
              {/* Progress Circle */}
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="283"
                initial={{ strokeDashoffset: 283 }}
                animate={{ strokeDashoffset: 283 - (283 * lumiqScore) / 1000 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-accent-cyan to-accent-blue">
                {lumiqScore}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mt-1">/ 1000</span>
            </div>
          </div>

          <div className="space-y-2 relative z-10">
            <p className="text-sm text-slate-300">Your overall AI competency score.</p>
            <p className="text-[10px] text-slate-500">Based on lessons, accuracy, and sandbox activity.</p>
          </div>

          <button 
            onClick={() => {
              // Simple share action
              if (navigator.share) {
                navigator.share({
                  title: 'My LumIQ Score',
                  text: `I just hit a LumIQ Score of ${lumiqScore} on LUMIQ! 🧠✨`,
                  url: window.location.href,
                }).catch(console.error);
              } else {
                alert(`Shareable Card:\n\nLumIQ Score: ${lumiqScore}/1000\nRank: ${currentRank.name}`);
              }
            }}
            className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest text-white transition-colors flex items-center justify-center gap-2"
          >
            <Share2 size={16} />
            Share Score Card
          </button>
        </div>
      </section>

      {/* My Progress Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <TrendingUp size={18} className="text-accent-blue" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">My Progress</h3>
        </div>

        <div className="glass-card p-6 border-white/5 bg-white/[0.02] space-y-8">
          {/* Rank Progress */}
          <div className="space-y-3">
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Current Rank</span>
                <p className="text-sm font-bold text-white">{currentRank.name}</p>
              </div>
              {nextRank && (
                <div className="text-right space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Next Tier</span>
                  <p className="text-[10px] font-bold text-accent-blue">{nextRank.minXp - userState.xp} XP to {nextRank.name}</p>
                </div>
              )}
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${rankProgress}%` }}
                className="h-full bg-accent-blue shadow-[0_0_15px_rgba(79,70,229,0.3)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Lessons</span>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-accent-blue" />
                <span className="text-xl font-bold text-white">{userState.completedLessons.length}</span>
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Weekly XP</span>
              <div className="flex items-center gap-2">
                <TrendingUp size={16} className="text-green-500" />
                <span className="text-xl font-bold text-white">{userState.dailyXp * 7}</span>
              </div>
            </div>
          </div>

          {/* Sandbox Stats */}
          <div className="pt-6 border-t border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layout size={14} className="text-accent-violet" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">SANDBOX TIER</span>
              </div>
              <span className="text-[10px] font-bold text-accent-violet uppercase tracking-widest">{userState.sandboxRank}</span>
            </div>
            
            <div className="space-y-2">
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((userState.automationsBuilt / 10) * 100, 100)}%` }}
                  className="h-full bg-accent-violet shadow-[0_0_15px_rgba(139,92,246,0.3)]"
                />
              </div>
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <span>{userState.automationsBuilt} / 10 Automations Built</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
                <div className="text-[8px] font-bold uppercase tracking-widest text-slate-500 mb-1">Automations</div>
                <div className="text-lg font-bold text-white">{userState.automationsBuilt}</div>
              </div>
              <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
                <div className="text-[8px] font-bold uppercase tracking-widest text-slate-500 mb-1">Missions</div>
                <div className="text-lg font-bold text-white">{userState.sandboxMissionsCompleted.length}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <Star size={18} className="text-yellow-400" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Achievements</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map(ach => {
            const isUnlocked = userState.unlockedAchievements.includes(ach.id);
            const IconComponent = (Icons as any)[ach.icon] || Icons.Award;
            
            const RARITY_COLORS = {
              COMMON: 'border-slate-500 text-slate-400 shadow-slate-400/10',
              UNCOMMON: 'border-green-500 text-green-500 shadow-green-500/20',
              RARE: 'border-blue-500 text-blue-500 shadow-blue-500/30',
              EPIC: 'border-purple-500 text-purple-500 shadow-purple-500/40',
              LEGENDARY: 'border-yellow-400 text-yellow-400 shadow-yellow-400/50 animate-pulse',
              SECRET: 'border-black text-white shadow-black/50'
            };

            if (ach.rarity === 'SECRET' && !isUnlocked) {
              return (
                <div key={ach.id} className="p-4 glass-card border-slate-800 bg-slate-900/50 flex flex-col items-center text-center opacity-50 grayscale">
                  <div className="w-12 h-12 rounded-full border-2 border-slate-700 flex items-center justify-center mb-3">
                    <span className="text-xl font-bold text-slate-600">?</span>
                  </div>
                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Secret Achievement</h4>
                </div>
              );
            }

            return (
              <div 
                key={ach.id} 
                className={cn(
                  "p-4 glass-card flex flex-col items-center text-center transition-all",
                  isUnlocked ? `border-2 ${RARITY_COLORS[ach.rarity]} bg-white/[0.02]` : "border-white/5 bg-black/40 opacity-50 grayscale"
                )}
              >
                <div className={cn(
                  "w-12 h-12 rounded-full border-2 flex items-center justify-center mb-3",
                  isUnlocked ? RARITY_COLORS[ach.rarity] : "border-slate-700 text-slate-600"
                )}>
                  <IconComponent size={24} />
                </div>
                <h4 className="text-xs font-bold text-white mb-1 line-clamp-1">{isUnlocked ? ach.name : '???'}</h4>
                <p className="text-[9px] text-slate-400 mb-2 line-clamp-2 min-h-[26px]">{isUnlocked ? ach.description : 'Locked'}</p>
                <div className="mt-auto flex items-center justify-between w-full">
                  <span className={cn("text-[8px] font-bold uppercase tracking-widest", isUnlocked ? RARITY_COLORS[ach.rarity].split(' ')[1] : "text-slate-600")}>
                    {ach.rarity}
                  </span>
                  <span className="text-[8px] font-bold text-accent-blue">+{ach.xpReward} XP</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Certificates Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <Award size={18} className="text-yellow-500" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Certificates</h3>
        </div>
        
        {userState.certificates.length > 0 ? (
          <div className="grid grid-cols-1 gap-3">
            {userState.certificates.map((cert) => (
              <button
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className="w-full p-4 glass-card border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-500 group-hover:scale-110 transition-transform">
                    <Award size={24} />
                  </div>
                  <div className="text-left">
                    <h4 className="text-sm font-bold text-white">{cert.courseTitle}</h4>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">Issued: {cert.completionDate}</p>
                  </div>
                </div>
                <Download size={16} className="text-slate-600 group-hover:text-white transition-colors" />
              </button>
            ))}
          </div>
        ) : (
          <div className="p-8 glass-card border-white/5 bg-white/[0.01] text-center space-y-2">
            <Award size={32} className="text-slate-800 mx-auto" />
            <p className="text-xs text-slate-600">Complete a course to earn your first certificate.</p>
          </div>
        )}
      </section>

      {/* Integrations - Gated */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Integrations</h3>
          {!isBuilderOrAbove && (
            <span className="text-[8px] font-bold uppercase tracking-widest text-accent-violet bg-accent-violet/10 px-2 py-1 rounded-full border border-accent-violet/20">
              Unlocks at Builder Rank
            </span>
          )}
        </div>
        
        <div className={cn("space-y-3", !isBuilderOrAbove && "opacity-40 pointer-events-none grayscale")}>
          {userState.accountLinks.map((account) => (
            <div key={account.id} className="glass-card p-4 flex items-center justify-between border-white/5 bg-white/[0.01]">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "p-2 rounded-lg",
                  account.connected ? 'bg-accent-blue/20 text-accent-blue' : 'bg-slate-800 text-slate-500'
                )}>
                  {account.id === 'github' ? <Github size={18} /> : <Plus size={18} />}
                </div>
                <div>
                  <p className="font-bold text-sm text-white">{account.name}</p>
                  <p className="text-[10px] text-slate-500">{account.connected ? account.email : 'Not connected'}</p>
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const email = prompt(`Enter your ${account.name} email:`, account.email);
                  if (email !== null) onUpdateAccount(account.id, email);
                }}
                className="text-[10px] font-bold uppercase tracking-widest text-accent-blue hover:text-white transition-colors"
              >
                {account.connected ? 'Edit' : 'Connect'}
              </motion.button>
            </div>
          ))}
        </div>
      </section>

      {/* Settings */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 px-2">Settings</h3>
        <div className="glass-card overflow-hidden border-white/5 bg-white/[0.01]">
          <button className="w-full flex items-center gap-4 p-4 hover:bg-white/5 transition-colors border-b border-white/5 text-slate-300">
            <Shield size={20} className="text-slate-500" />
            <span className="font-medium text-sm">Privacy Policy</span>
          </button>
          <button className="w-full flex items-center gap-4 p-4 hover:bg-white/5 transition-colors border-b border-white/5 text-slate-300">
            <Settings size={20} className="text-slate-500" />
            <span className="font-medium text-sm">App Preferences</span>
          </button>
          <motion.button 
            whileHover={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
            onClick={onReset}
            className="w-full flex items-center gap-4 p-4 transition-colors text-red-400"
          >
            <LogOut size={20} />
            <span className="font-medium text-sm">Reset Progress</span>
          </motion.button>
        </div>
      </div>

      <footer className="text-center pt-8 space-y-1">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600">LUMIQ v1.2.0</p>
        <p className="text-[10px] text-slate-700">Local Storage Only • No Account Required</p>
      </footer>

      <AnimatePresence>
        {selectedCert && (
          <Certificate 
            certificate={selectedCert} 
            userName="Visionary Learner" 
            onClose={() => setSelectedCert(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};
