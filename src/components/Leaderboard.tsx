import React from 'react';
import { motion } from 'motion/react';
import { UserState } from '../types';
import { Trophy, Medal, ChevronRight, TrendingUp, Star } from 'lucide-react';
import { cn } from '../lib/utils';

interface LeaderboardProps {
  userState: UserState;
  onBack: () => void;
}

const MOCK_LEADERBOARD = [
  { rank: 1, name: 'Alex_Automation', xp: 12450, isUser: false },
  { rank: 2, name: 'PromptMaster99', xp: 11200, isUser: false },
  { rank: 3, name: 'NeuralNinja', xp: 10850, isUser: false },
  { rank: 4, name: 'Sarah_Dev', xp: 9900, isUser: false },
  { rank: 5, name: 'FlowArchitect', xp: 9450, isUser: false },
  { rank: 6, name: 'AIGuru', xp: 8900, isUser: false },
  { rank: 7, name: 'ZapierKing', xp: 8200, isUser: false },
  { rank: 8, name: 'LogicLord', xp: 7800, isUser: false },
  { rank: 9, name: 'DataWizard', xp: 7450, isUser: false },
  { rank: 10, name: 'BotBuilder', xp: 7100, isUser: false },
];

export const Leaderboard: React.FC<LeaderboardProps> = ({ userState, onBack }) => {
  const leaderboard = [
    { name: 'Alex R.', xp: 1240, isUser: false },
    { name: 'Sarah K.', xp: 850, isUser: false },
    { name: 'You', xp: 410, isUser: true },
    { name: 'NeuralNinja', xp: 350, isUser: false },
    { name: 'FlowArchitect', xp: 200, isUser: false },
  ];

  // Strict server-side descending sort by XP value
  leaderboard.sort((a, b) => b.xp - a.xp);

  // Validation check
  for (let i = 0; i < leaderboard.length - 1; i++) {
    if (leaderboard[i].xp < leaderboard[i + 1].xp) {
      console.error("Leaderboard sort broken! Re-sorting...");
      leaderboard.sort((a, b) => b.xp - a.xp);
      break;
    }
  }

  const userRankIndex = leaderboard.findIndex(entry => entry.isUser);
  const userRank = userRankIndex + 1;
  const bestWeekXp = Math.max(...leaderboard.map(e => e.xp));

  return (
    <div className="min-h-screen bg-bg pb-32">
      <header className="p-6 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <ChevronRight className="rotate-180" />
          </button>
          <div>
            <h1 className="text-2xl font-display font-bold text-white">Leaderboard</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Weekly Global Rankings</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-accent-blue/10 border border-accent-blue/20 rounded-xl">
          <TrendingUp size={14} className="text-accent-blue" />
          <span className="text-[10px] font-bold text-accent-blue uppercase tracking-widest">Resets in 2d</span>
        </div>
      </header>

      <main className="max-w-xl mx-auto p-6 space-y-8">
        {/* User Stats Card */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card border-white/5 bg-white/[0.02] p-6 text-center">
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Your Rank</div>
            <div className="text-3xl font-black text-white">#{userRank}</div>
            <div className="text-[10px] text-slate-600 mt-1">Top {Math.round((userRank / leaderboard.length) * 100)}% this week</div>
          </div>
          <div className="glass-card border-white/5 bg-white/[0.02] p-6 text-center">
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Best Week</div>
            <div className="text-3xl font-black text-accent-blue">{bestWeekXp}</div>
            <div className="text-[10px] text-slate-600 mt-1">XP Earned</div>
          </div>
        </div>

        {/* Rankings List */}
        <div className="space-y-3">
          {leaderboard.map((entry, i) => (
            <motion.div
              key={entry.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={cn(
                "flex items-center gap-4 p-5 rounded-3xl border transition-all",
                entry.isUser ? "bg-accent-blue/10 border-accent-blue/30" :
                i === 0 ? "bg-yellow-500/10 border-yellow-500/20" :
                i === 1 ? "bg-slate-300/10 border-slate-300/20" :
                i === 2 ? "bg-orange-500/10 border-orange-500/20" :
                "bg-white/[0.02] border-white/5"
              )}
            >
              <div className="w-10 flex justify-center">
                {i === 0 ? <Trophy className="text-yellow-500" size={24} /> :
                 i === 1 ? <Medal className="text-slate-400" size={24} /> :
                 i === 2 ? <Medal className="text-orange-500" size={24} /> :
                 <span className="text-lg font-black text-slate-600">#{i + 1}</span>}
              </div>
              
              <div className="flex-1">
                <div className={cn("text-sm font-bold", entry.isUser ? "text-accent-blue" : "text-white")}>{entry.name}</div>
                <div className="flex items-center gap-1 text-[10px] text-slate-500 uppercase tracking-widest">
                  <Star size={10} className="fill-slate-500" />
                  <span>Automation Master</span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-lg font-black text-white">{entry.xp.toLocaleString()}</div>
                <div className="text-[10px] font-bold text-slate-600 uppercase">XP</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-6 text-center">
          <p className="text-xs text-slate-600">Keep learning to climb the ranks!</p>
        </div>
      </main>
    </div>
  );
};
