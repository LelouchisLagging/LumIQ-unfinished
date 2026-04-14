import React, { useState, useEffect, useRef } from 'react';
import { UserState, AppView, Lesson, UserTier, Course } from './types';
import { loadState, saveState, INITIAL_STATE } from './lib/storage';
import { checkAchievements } from './lib/achievementChecker';
import { OnboardingQuiz } from './components/OnboardingQuiz';
import { Dashboard } from './components/Dashboard';
import { BottomNav } from './components/BottomNav';
import { LessonView } from './components/LessonView';
import { LUXChat } from './components/LUXChat';
import { CoursePath } from './components/CoursePath';
import { Home } from './components/Home';
import { Profile } from './components/Profile';
import { SandboxList } from './components/SandboxList';
import { AutomationBuilder } from './components/AutomationBuilder';
import { Playground } from './components/Playground';
import { Leaderboard } from './components/Leaderboard';
import { RankUpModal } from './components/RankUpModal';
import { AchievementModal } from './components/AchievementModal';
import { Achievement, ACHIEVEMENTS } from './achievements';
import { motion, AnimatePresence } from 'motion/react';
import { User, Settings, Shield, LogOut, Award, Star, Github, ExternalLink, Plus } from 'lucide-react';
import { RANKS, COURSES } from './constants';

const INITIAL_ACCOUNTS = [
  { id: 'github', name: 'GitHub', email: '', connected: false },
  { id: 'make', name: 'Make.com', email: '', connected: false },
  { id: 'n8n', name: 'n8n', email: '', connected: false },
];

export default function App() {
  const [state, setState] = useState<UserState>(() => {
    const loaded = loadState();
    return {
      ...INITIAL_STATE,
      ...loaded,
      accountLinks: loaded.accountLinks?.length ? loaded.accountLinks : INITIAL_ACCOUNTS,
      dailyChallenge: loaded.dailyChallenge || INITIAL_STATE.dailyChallenge,
      unlockedAchievements: loaded.unlockedAchievements || []
    };
  });
  const [view, setView] = useState<AppView>(state.onboarded ? 'dashboard' : 'onboarding');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [selectedSandboxTool, setSelectedSandboxTool] = useState<string | null>(null);
  const [showRankUp, setShowRankUp] = useState<string | null>(null);
  const [achievementQueue, setAchievementQueue] = useState<Achievement[]>([]);
  const isInitialMount = useRef(true);

  useEffect(() => {
    const currentRank = RANKS.reduce((acc, rank) => {
      if (state.xp >= rank.minXp) return rank.name;
      return acc;
    }, RANKS[0].name);

    if (currentRank !== state.rank) {
      setState(prev => ({ ...prev, rank: currentRank }));
      if (!isInitialMount.current) {
        setShowRankUp(currentRank);
      }
    }
    isInitialMount.current = false;
  }, [state.xp, state.rank]);

  useEffect(() => {
    const newlyUnlocked = checkAchievements(state);
    if (newlyUnlocked.length > 0) {
      setAchievementQueue(prev => [...prev, ...newlyUnlocked]);
      setState(prev => {
        let newXp = prev.xp;
        const newUnlocked = [...(prev.unlockedAchievements || [])];
        newlyUnlocked.forEach(ach => {
          newXp += ach.xpReward;
          newUnlocked.push(ach.id);
        });
        return {
          ...prev,
          unlockedAchievements: newUnlocked,
          xp: newXp
        };
      });
    }
  }, [state.completedLessons, state.streak, state.automationsBuilt, state.xp]);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const handleOnboardingComplete = (tier: UserTier) => {
    setState(prev => ({ ...prev, tier, onboarded: true }));
    setView('dashboard');
  };

  const handleCourseSelect = (course: Course) => {
    setState(prev => ({ ...prev, selectedCourseId: course.id }));
    setView('course-path');
  };

  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setView('lesson');
  };

  const handleLessonComplete = (xp: number) => {
    if (!selectedLesson) return;

    const isNewCompletion = !state.completedLessons.includes(selectedLesson.id);
    const isChallengeTarget = state.dailyChallenge?.targetLessonId === selectedLesson.id && !state.dailyChallenge?.completed;
    const bonusXp = isChallengeTarget ? state.dailyChallenge?.rewardXp || 0 : 0;
    
    setState(prev => {
      const newXp = prev.xp + (isNewCompletion ? xp : 0) + bonusXp;
      const newDailyXp = prev.dailyXp + (isNewCompletion ? xp : 0) + bonusXp;
      
      // Update streak history (simple logic: today is the last index)
      const newStreakHistory = [...prev.streakHistory];
      newStreakHistory[newStreakHistory.length - 1] = true;

      return {
        ...prev,
        xp: newXp,
        dailyXp: newDailyXp,
        completedLessons: isNewCompletion ? [...prev.completedLessons, selectedLesson.id] : prev.completedLessons,
        streak: isNewCompletion && prev.dailyXp === 0 ? prev.streak + 1 : prev.streak,
        streakHistory: newStreakHistory,
        lastActive: new Date().toISOString(),
        dailyChallenge: isChallengeTarget ? { ...prev.dailyChallenge, completed: true } : prev.dailyChallenge
      };
    });

    setView('course-path');
    setSelectedLesson(null);
    
    // Update weekly mission progress
    setState(prev => {
      const newWeeklyMission = { ...prev.weeklyMission };
      const lessonTask = newWeeklyMission.tasks.find(t => t.type === 'lesson');
      if (lessonTask && lessonTask.current < lessonTask.target) {
        lessonTask.current += 1;
      }
      return { ...prev, weeklyMission: newWeeklyMission };
    });
  };

  const handleCompleteSandboxMission = (missionId: string, xp: number) => {
    setState(prev => {
      const isNew = !prev.sandboxMissionsCompleted.includes(missionId);
      if (!isNew) return prev;

      const newWeeklyMission = { ...prev.weeklyMission };
      const automationTask = newWeeklyMission.tasks.find(t => t.type === 'automation');
      if (automationTask && automationTask.current < automationTask.target) {
        automationTask.current += 1;
      }

      const newMissionsCompleted = [...prev.sandboxMissionsCompleted, missionId];
      const sandboxRankIdx = Math.min(Math.floor(newMissionsCompleted.length / 2), RANKS.length - 1);
      const newSandboxRank = RANKS[sandboxRankIdx].name;

      return {
        ...prev,
        xp: prev.xp + xp,
        sandboxMissionsCompleted: newMissionsCompleted,
        automationsBuilt: prev.automationsBuilt + 1,
        weeklyMission: newWeeklyMission,
        sandboxRank: newSandboxRank
      };
    });
  };

  const renderView = () => {
    switch (view) {
      case 'onboarding':
        return <OnboardingQuiz onComplete={handleOnboardingComplete} />;
      case 'dashboard':
        return (
          <Home 
            userState={state} 
            onContinueCourse={handleCourseSelect} 
            onViewAllCourses={() => setView('learn')} 
            onNavigate={setView}
          />
        );
      case 'learn':
        return <Dashboard userState={state} onSelectCourse={handleCourseSelect} />;
      case 'course-path':
        const course = COURSES.find(c => c.id === state.selectedCourseId);
        return course ? (
          <CoursePath 
            course={course} 
            userState={state} 
            onBack={() => setView('learn')} 
            onSelectLesson={handleLessonSelect} 
          />
        ) : <Dashboard userState={state} onSelectCourse={handleCourseSelect} />;
      case 'lesson':
        const currentCourse = COURSES.find(c => c.id === state.selectedCourseId);
        return selectedLesson ? (
          <LessonView 
            lesson={selectedLesson} 
            courseTitle={currentCourse?.title || 'Course'}
            onBack={() => setView('course-path')} 
            onComplete={handleLessonComplete} 
          />
        ) : null;
      case 'lux':
        return <LUXChat userState={state} />;
      case 'sandbox':
        return selectedSandboxTool ? (
          <AutomationBuilder 
            tool={selectedSandboxTool} 
            userState={state} 
            onCompleteMission={handleCompleteSandboxMission}
            onBack={() => setSelectedSandboxTool(null)}
          />
        ) : (
          <SandboxList 
            userState={state} 
            onSelectSandbox={(tool) => setSelectedSandboxTool(tool)}
            onBack={() => setView('dashboard')}
          />
        );
      case 'playground':
        return <Playground onBack={() => setView('dashboard')} />;
      case 'leaderboard':
        return <Leaderboard userState={state} onBack={() => setView('dashboard')} />;
      case 'profile':
        return (
          <Profile 
            userState={state} 
            onUpdateAccount={(id, email) => {
              setState(prev => ({
                ...prev,
                accountLinks: prev.accountLinks.map(a => a.id === id ? { ...a, email, connected: !!email } : a)
              }));
            }}
            onReset={() => {
              localStorage.clear();
              window.location.reload();
            }} 
          />
        );
      default:
        return (
          <Home 
            userState={state} 
            onContinueCourse={handleCourseSelect} 
            onViewAllCourses={() => setView('learn')} 
            onNavigate={setView}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-bg text-slate-200 selection:bg-accent-blue/30 relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>

      {state.onboarded && view !== 'onboarding' && view !== 'lesson' && (
        <BottomNav activeView={view} onViewChange={setView} />
      )}

      <AnimatePresence>
        {showRankUp && (
          <RankUpModal 
            key="rank-up-modal"
            rankName={showRankUp} 
            onClose={() => setShowRankUp(null)} 
          />
        )}
        {achievementQueue.length > 0 && (
          <AchievementModal
            key="achievement-modal"
            achievement={achievementQueue[0]}
            onClose={() => setAchievementQueue(prev => prev.slice(1))}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

