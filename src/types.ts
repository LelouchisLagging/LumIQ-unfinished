/**
 * LUMIQ Core Types
 */

export type UserTier = 
  | 'RECRUIT' 
  | 'NOVICE' 
  | 'APPRENTICE' 
  | 'AMATEUR' 
  | 'PRACTITIONER' 
  | 'BUILDER' 
  | 'ARCHITECT' 
  | 'ENGINEER' 
  | 'EXPERT' 
  | 'AUTOMATION MASTER'
  | null;

export interface AccountLink {
  id: string;
  name: string;
  email: string;
  connected: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    text: string;
    weight: Record<Exclude<UserTier, null>, number>;
  }[];
}

export interface PuzzleData {
  type: 'reorder' | 'fill-blank' | 'matching' | 'prompt-builder' | 'spot-flaw' | 'predict-output' | 'rewrite' | 'speed-round';
  question: string;
  items?: string[]; // For reorder / prompt-builder
  correctOrder?: string[]; // For reorder / prompt-builder
  template?: string; // For fill-blank / spot-flaw (code snippet)
  options?: string[]; // For fill-blank / predict-output
  correctAnswers?: string[]; // For fill-blank
  correctIndex?: number; // For predict-output
  flawIndex?: number; // For spot-flaw (index of character or word)
  flawExplanation?: string; // For spot-flaw
  aiResponse?: string; // For prompt-builder (simulated output)
  glitchResponse?: string; // For prompt-builder (error output)
  targetScore?: number; // For rewrite
  timeLimit?: number; // For speed-round
  speedQuestions?: { question: string; answer: boolean }[]; // For speed-round
  pairs?: { left: string, right: string }[]; // For matching
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  duration: string;
  xp: number;
  type: 'text' | 'puzzle' | 'visual' | 'speed-round';
  imageUrl?: string;
  conceptCard?: {
    icon: string;
    diagram: 'zero-shot' | 'few-shot' | 'chain-of-thought' | 'system-prompt';
    description: string;
  };
  puzzle?: PuzzleData;
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    image?: string;
  }[];
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  color: string; // Tailwind color class
  units: Unit[];
  totalLessons: number;
  category: 'Foundations' | 'Automation' | 'Development' | 'Career';
  difficulty: UserTier;
  estimatedHours: number;
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  targetLessonId: string;
  rewardXp: number;
  completed: boolean;
}

export interface AutomationNode {
  id: string;
  type: 'trigger' | 'action' | 'filter' | 'delay';
  app: string;
  label: string;
  config: Record<string, any>;
  position: { x: number; y: number };
}

export interface AutomationConnection {
  id: string;
  fromNodeId: string;
  toNodeId: string;
}

export interface SandboxMission {
  id: string;
  title: string;
  objective: string;
  rewardXp: number;
  completed: boolean;
  tool: string;
}

export interface SandboxTemplate {
  id: string;
  name: string;
  description: string;
  nodeCount: number;
  difficulty: UserTier;
  nodes: AutomationNode[];
  connections: AutomationConnection[];
}

export interface Certificate {
  id: string;
  courseTitle: string;
  completionDate: string;
  verificationCode: string;
}

export interface WeeklyMission {
  id: string;
  title: string;
  description: string;
  rewardXp: number;
  completed: boolean;
  tasks: {
    type: 'lesson' | 'automation' | 'prompt-score';
    target: number;
    current: number;
  }[];
}

export interface UserState {
  tier: UserTier;
  xp: number;
  dailyXp: number;
  rank: string;
  streak: number;
  streakHistory: boolean[]; // Last 7 days, true = completed
  lastActive: string | null;
  completedLessons: string[]; // Lesson IDs
  onboarded: boolean;
  selectedCourseId: string | null;
  accountLinks: AccountLink[];
  dailyChallenge: DailyChallenge;
  lives: number;
  combo: number;
  maxCombo: number;
  sandboxMissionsCompleted: string[]; // Mission IDs
  automationsBuilt: number;
  sandboxRank: string;
  certificates: Certificate[];
  weeklyMission: WeeklyMission;
  unlockedAchievements: string[];
}

export type AppView = 'onboarding' | 'dashboard' | 'course-path' | 'learn' | 'lux' | 'profile' | 'lesson' | 'sandbox' | 'playground' | 'leaderboard';
