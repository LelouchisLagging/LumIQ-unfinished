import { UserState } from '../types';

const STORAGE_KEY = 'lumiq_user_state';

export const INITIAL_STATE: UserState = {
  tier: null,
  xp: 0,
  dailyXp: 0,
  rank: 'RECRUIT',
  streak: 0,
  streakHistory: [true, true, false, true, true, true, false], // Mock history for visual demo
  lastActive: null,
  completedLessons: [],
  onboarded: false,
  selectedCourseId: null,
  accountLinks: [],
  dailyChallenge: {
    id: 'daily-1',
    title: 'Master of Prompts',
    description: 'Complete Lesson 1 in Prompt Engineering',
    targetLessonId: 'prompt-eng-unit-1-lesson-1',
    rewardXp: 250,
    completed: false
  },
  lives: 3,
  combo: 0,
  maxCombo: 0,
  sandboxMissionsCompleted: [],
  automationsBuilt: 0,
  sandboxRank: 'RECRUIT',
  certificates: [],
  weeklyMission: {
    id: 'weekly-1',
    title: 'Automation Architect',
    description: 'Complete 2 lessons + build 1 automation + score 80+ on a prompt',
    rewardXp: 1000,
    completed: false,
    tasks: [
      { type: 'lesson', target: 2, current: 0 },
      { type: 'automation', target: 1, current: 0 },
      { type: 'prompt-score', target: 80, current: 0 }
    ]
  },
  unlockedAchievements: []
};

export const saveState = (state: UserState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const loadState = (): UserState => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return INITIAL_STATE;
  try {
    return JSON.parse(saved);
  } catch {
    return INITIAL_STATE;
  }
};
