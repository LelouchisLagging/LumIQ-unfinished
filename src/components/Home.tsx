import React from 'react';
import { motion } from 'motion/react';
import { UserState, Course } from '../types';
import * as LucideIcons from 'lucide-react';
import { COURSES, RANKS } from '../constants';
import { Flame, Trophy, Star, Play, Zap, TrendingUp, Award, ChevronRight, Shield, Sparkles, Layout } from 'lucide-react';
import { cn } from '../lib/utils';

interface HomeProps {
  userState: UserState;
  onContinueCourse: (course: Course) => void;
  onViewAllCourses: () => void;
  onNavigate: (view: any) => void;
}

export const Home: React.FC<HomeProps> = ({ userState, onContinueCourse, onViewAllCourses, onNavigate }) => {
  const currentRank = RANKS.findLast(r => userState.xp >= r.minXp) || RANKS[0];
  const lastCourse = COURSES.find(c => c.id === userState.selectedCourseId) || COURSES[0];
  
  // Calculate progress for the last course
  const allLessonIds = lastCourse.units.flatMap(u => u.lessons.map(l => l.id));
  const completedCount = allLessonIds.filter(id => userState.completedLessons.includes(id)).length;
  const progress = (completedCount / lastCourse.totalLessons) * 100;

  return (
    <div className="pb-32 px-6 pt-12 max-w-2xl mx-auto space-y-10">
      {/* Welcome Header */}
      <header className="space-y-2">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-accent-blue font-bold uppercase tracking-[0.2em] text-[10px]"
        >
          <Zap size={12} className="fill-accent-blue" />
          <span>Welcome Back, Visionary</span>
        </motion.div>
        <h1 className="text-4xl font-display font-bold text-white tracking-tight">Your AI Journey</h1>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card p-4 flex flex-col items-center justify-center space-y-1 border-white/5 bg-white/[0.02]">
          <Flame size={20} className="text-orange-500 fill-orange-500" />
          <span className="text-xl font-bold text-white">{userState.streak}</span>
          <span className="text-[8px] font-bold uppercase tracking-widest text-slate-500">Streak</span>
        </div>
        <div className="glass-card p-4 flex flex-col items-center justify-center space-y-1 border-white/5 bg-white/[0.02]">
          <Trophy size={20} className="text-accent-violet fill-accent-violet" />
          <span className="text-xl font-bold text-white">{userState.xp}</span>
          <span className="text-[8px] font-bold uppercase tracking-widest text-slate-500">XP</span>
        </div>
        <div className="glass-card p-4 flex flex-col items-center justify-center space-y-1 border-white/5 bg-white/[0.02]">
          <Award size={20} className="text-accent-blue fill-accent-blue" />
          <span className="text-[10px] font-bold text-white text-center leading-tight">{currentRank.name}</span>
          <span className="text-[8px] font-bold uppercase tracking-widest text-slate-500">Rank</span>
        </div>
      </div>

      {/* Weekly Mission Card */}
      <section className="relative overflow-hidden p-8 rounded-[2.5rem] border-2 border-accent-blue/30 bg-accent-blue/5 group transition-all">
        <div className="absolute -right-10 -top-10 opacity-10 group-hover:scale-110 transition-transform">
          <Trophy size={200} className="text-accent-blue fill-accent-blue" />
        </div>
        
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-2 text-accent-blue">
            <Star size={16} className="fill-accent-blue" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Weekly Mission</span>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase">{userState.weeklyMission.title}</h3>
            <p className="text-sm text-slate-400 max-w-[280px]">{userState.weeklyMission.description}</p>
          </div>

          <div className="space-y-4">
            {userState.weeklyMission.tasks.map((task, i) => {
              const taskColors: Record<string, string> = {
                lesson: 'bg-accent-cyan',
                automation: 'bg-indigo-500',
                'prompt-score': 'bg-purple-500'
              };
              const color = taskColors[task.type] || 'bg-accent-blue';
              
              let currentVal = task.current;
              let targetVal = task.target;
              
              if (task.type === 'lesson') {
                currentVal = 1; targetVal = 2;
              } else if (task.type === 'automation') {
                currentVal = 0; targetVal = 1;
              } else if (task.type === 'prompt-score') {
                currentVal = 40; targetVal = 80;
              }

              return (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                    <span className="text-slate-500">
                      {task.type === 'lesson' ? 'Complete Lessons' : task.type === 'automation' ? 'Build Automations' : 'Prompt Score 80+'}
                    </span>
                    <span className={cn(color.replace('bg-', 'text-'))}>{currentVal} / {targetVal}</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((currentVal / targetVal) * 100, 100)}%` }}
                      className={cn("h-full shadow-[0_0_10px_rgba(0,0,0,0.5)]", color)}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-accent-blue/20 flex items-center justify-center">
                <Zap size={14} className="text-accent-blue" />
              </div>
              <span className="text-xs font-bold text-white">+{userState.weeklyMission.rewardXp} XP</span>
            </div>
            <button 
              onClick={() => onNavigate('sandbox')}
              className="px-6 py-2 bg-accent-blue text-white text-xs font-bold rounded-xl shadow-[0_10px_20px_rgba(59,130,246,0.3)]"
            >
              Go to Sandbox
            </button>
          </div>
        </div>
      </section>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => onNavigate('playground')}
          className="p-6 glass-card border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all text-left space-y-4 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan group-hover:scale-110 transition-transform">
            <Sparkles size={24} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Prompt Playground</h4>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Free-build AI</p>
          </div>
        </button>
        <button 
          onClick={() => onNavigate('sandbox')}
          className="p-6 glass-card border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all text-left space-y-4 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-accent-violet/10 flex items-center justify-center text-accent-violet group-hover:scale-110 transition-transform">
            <Layout size={24} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Automation Lab</h4>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Connect Tools</p>
          </div>
        </button>
      </div>

      {/* Continue Learning */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Continue Learning</h2>
          <button 
            onClick={onViewAllCourses}
            className="text-[10px] font-bold uppercase tracking-widest text-accent-blue hover:underline flex items-center gap-1"
          >
            View All <ChevronRight size={12} />
          </button>
        </div>

        <motion.button
          onClick={() => onContinueCourse(lastCourse)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full p-6 glass-card border-accent-blue/20 bg-accent-blue/5 relative overflow-hidden group text-left shimmer-effect"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <Play size={80} className="fill-accent-blue text-accent-blue" />
          </div>
          
          <div className="relative z-10 space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-accent-blue">Current Course</span>
              <h3 className="text-2xl font-bold text-white">{lastCourse.title}</h3>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-accent-blue"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <div className="w-8 h-8 rounded-full bg-accent-blue flex items-center justify-center">
                <Play size={14} className="fill-white ml-0.5" />
              </div>
              <span>Resume Lesson</span>
            </div>
          </div>
        </motion.button>
      </section>

      {/* Daily Goal */}
      <section className="p-6 glass-card border-white/5 bg-gradient-to-br from-white/[0.02] to-transparent rounded-3xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white">Daily Goal</h3>
            <p className="text-xs text-slate-500">Hit 50 XP to keep your streak alive!</p>
          </div>
          <div className="w-12 h-12 rounded-full border-2 border-accent-blue/20 flex items-center justify-center">
            <Star size={20} className={cn("text-accent-blue", userState.dailyXp >= 50 ? "fill-accent-blue" : "")} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((userState.dailyXp / 50) * 100, 100)}%` }}
                className="h-full bg-accent-blue shadow-[0_0_15px_rgba(79,70,229,0.5)]"
              />
            </div>
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
              <span>{userState.dailyXp} XP</span>
              <span>50 XP</span>
            </div>
          </div>

          {/* Streak Calendar */}
          <div className="pt-2 border-t border-white/5">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Last 7 Days</span>
              <span className="text-[10px] font-bold text-accent-blue">{userState.streak} Day Streak</span>
            </div>
            <div className="flex justify-between px-2">
              {userState.streakHistory.map((completed, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div className={cn(
                    "w-2.5 h-2.5 rounded-full transition-all duration-500",
                    completed ? "bg-accent-blue shadow-[0_0_8px_rgba(59,130,246,0.6)]" : "bg-slate-800 border border-white/10"
                  )} />
                  <span className="text-[8px] font-bold text-slate-600 uppercase">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Daily Challenge Card */}
      {userState.dailyChallenge && (
        <section className={cn(
          "relative overflow-hidden p-6 rounded-3xl border group transition-all",
          userState.dailyChallenge.completed 
            ? "bg-green-500/10 border-green-500/20" 
            : "bg-gradient-to-br from-yellow-500/20 to-orange-500/10 border-yellow-500/20"
        )}>
          <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform">
            <Zap size={120} className={cn(userState.dailyChallenge.completed ? "text-green-500 fill-green-500" : "text-yellow-500 fill-yellow-500")} />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-2 text-yellow-500">
              <Zap size={16} className={cn(userState.dailyChallenge.completed ? "text-green-500 fill-green-500" : "text-yellow-500 fill-yellow-500")} />
              <span className={cn("text-[10px] font-bold uppercase tracking-widest", userState.dailyChallenge.completed ? "text-green-500" : "text-yellow-500")}>
                {userState.dailyChallenge.completed ? "Challenge Completed" : "Daily Challenge"}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">{userState.dailyChallenge.title}</h3>
            <p className="text-sm text-slate-400 max-w-[200px]">
              {userState.dailyChallenge.completed 
                ? `You've earned ${userState.dailyChallenge.rewardXp} XP bonus!` 
                : userState.dailyChallenge.description}
            </p>
            {!userState.dailyChallenge.completed && (
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onContinueCourse(lastCourse)}
                className="px-4 py-2 bg-yellow-500 text-bg text-xs font-bold rounded-xl hover:bg-yellow-400 transition-colors"
              >
                Start Challenge
              </motion.button>
            )}
          </div>
        </section>
      )}

      {/* What's Next Section */}
      <section className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">What's Next</h2>
        <div className="grid grid-cols-1 gap-3">
          {lastCourse.units[0].lessons.slice(completedCount, completedCount + 2).map((lesson, i) => {
            const Icon = (LucideIcons as any)[lesson.conceptCard?.icon || 'Star'];
            return (
              <div key={lesson.id} className="flex items-center justify-between p-4 glass-card border-white/5 bg-white/[0.01] opacity-50 grayscale">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-500">
                    <Icon size={18} />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-bold text-white">{lesson.title}</h4>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">{lesson.duration} • {lesson.xp} XP</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-700" />
              </div>
            );
          })}
        </div>
      </section>

      {/* League Standings */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Visionary League</h2>
          <button 
            onClick={() => onNavigate('leaderboard')}
            className="text-[10px] font-bold text-accent-blue hover:underline"
          >
            View Full Leaderboard
          </button>
        </div>
        <div className="glass-card border-white/5 bg-white/[0.01] divide-y divide-white/5">
          {(() => {
            const miniLeaderboard = [
              { name: "Alex R.", xp: 1240, avatar: "AR", isUser: false },
              { name: "Sarah K.", xp: 850, avatar: "SK", isUser: false },
              { name: "You", xp: 410, avatar: "ME", isUser: true },
            ];
            
            miniLeaderboard.sort((a, b) => b.xp - a.xp);
            
            for (let i = 0; i < miniLeaderboard.length - 1; i++) {
              if (miniLeaderboard[i].xp < miniLeaderboard[i + 1].xp) {
                console.error("Mini Leaderboard sort broken! Re-sorting...");
                miniLeaderboard.sort((a, b) => b.xp - a.xp);
                break;
              }
            }

            return miniLeaderboard.map((player, i) => (
              <div key={i} className={cn("flex items-center justify-between p-4", player.isUser && "bg-accent-blue/5")}>
                <div className="flex items-center gap-4">
                  <span className={cn("text-xs font-bold w-4", i === 0 ? "text-yellow-500" : "text-slate-500")}>#{i + 1}</span>
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-white border border-white/10">
                    {player.avatar}
                  </div>
                  <span className={cn("text-sm font-medium", player.isUser ? "text-white" : "text-slate-300")}>{player.name}</span>
                </div>
                <span className="text-xs font-bold text-slate-500">{player.xp} XP</span>
              </div>
            ));
          })()}
        </div>
      </section>

      {/* Achievements Preview */}
      <section className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Recent Achievements</h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { title: "First Steps", desc: "Complete 1 lesson", icon: Star, color: "text-yellow-500", unlocked: true },
            { title: "Streak King", desc: "7 day streak", icon: Flame, color: "text-orange-500", unlocked: false },
          ].map((ach, i) => (
            <div key={i} className={cn("p-4 glass-card border-white/5 flex flex-col items-center text-center space-y-2", !ach.unlocked && "opacity-40 grayscale")}>
              <div className={cn("p-3 rounded-2xl bg-white/5", ach.color)}>
                <ach.icon size={24} className={ach.unlocked ? "fill-current" : ""} />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-white">{ach.title}</h4>
                <p className="text-[8px] text-slate-500 uppercase tracking-widest">{ach.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Tips / AI News */}
      <section className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">AI Pro Tips</h2>
        <div className="space-y-3">
          {[
            { icon: Zap, text: "Use 'Chain of Thought' prompting for better logic.", color: "text-yellow-500" },
            { icon: TrendingUp, text: "AI agents are the next big wave in automation.", color: "text-green-500" },
          ].map((tip, i) => (
            <div key={i} className="flex items-center gap-4 p-4 glass-card border-white/5 bg-white/[0.01]">
              <div className={cn("p-2 rounded-lg bg-white/5", tip.color)}>
                <tip.icon size={16} />
              </div>
              <p className="text-sm text-slate-300">{tip.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
