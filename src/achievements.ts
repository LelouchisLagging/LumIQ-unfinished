export type Rarity = 'COMMON' | 'UNCOMMON' | 'RARE' | 'EPIC' | 'LEGENDARY' | 'SECRET';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  xpReward: number;
  rarity: Rarity;
  icon: string;
  category: 'PROGRESS' | 'SPEED' | 'CONSISTENCY' | 'MASTERY' | 'SANDBOX' | 'RANK' | 'LEADERBOARD' | 'LUX';
}

export const ACHIEVEMENTS: Achievement[] = [
  // PROGRESS ACHIEVEMENTS
  { id: 'prog_1', name: 'First Step', description: 'Complete your first lesson', xpReward: 50, rarity: 'COMMON', icon: 'Footprints', category: 'PROGRESS' },
  { id: 'prog_2', name: 'Getting Started', description: 'Complete 5 lessons', xpReward: 100, rarity: 'COMMON', icon: 'Play', category: 'PROGRESS' },
  { id: 'prog_3', name: 'On a Roll', description: 'Complete 10 lessons', xpReward: 150, rarity: 'COMMON', icon: 'FastForward', category: 'PROGRESS' },
  { id: 'prog_4', name: 'Quarter Century', description: 'Complete 25 lessons', xpReward: 300, rarity: 'UNCOMMON', icon: 'Award', category: 'PROGRESS' },
  { id: 'prog_5', name: 'Half Century', description: 'Complete 50 lessons', xpReward: 500, rarity: 'UNCOMMON', icon: 'Medal', category: 'PROGRESS' },
  { id: 'prog_6', name: 'Century Mark', description: 'Complete 100 lessons', xpReward: 1000, rarity: 'RARE', icon: 'Trophy', category: 'PROGRESS' },
  { id: 'prog_7', name: 'Unstoppable', description: 'Complete 250 lessons', xpReward: 2500, rarity: 'EPIC', icon: 'Rocket', category: 'PROGRESS' },
  { id: 'prog_8', name: 'The Machine', description: 'Complete 500 lessons', xpReward: 5000, rarity: 'LEGENDARY', icon: 'Cpu', category: 'PROGRESS' },
  { id: 'prog_9', name: 'Course Cleared', description: 'Complete an entire course', xpReward: 500, rarity: 'RARE', icon: 'CheckCircle', category: 'PROGRESS' },
  { id: 'prog_10', name: 'Double Cleared', description: 'Complete 2 full courses', xpReward: 1000, rarity: 'RARE', icon: 'Layers', category: 'PROGRESS' },
  { id: 'prog_11', name: 'Completionist', description: 'Complete every course in a category', xpReward: 2000, rarity: 'EPIC', icon: 'Star', category: 'PROGRESS' },
  { id: 'prog_12', name: 'The Graduate', description: 'Complete all available courses', xpReward: 10000, rarity: 'LEGENDARY', icon: 'GraduationCap', category: 'PROGRESS' },
  { id: 'prog_13', name: 'Unit 1 Done', description: 'Complete Unit 1 of any course', xpReward: 100, rarity: 'COMMON', icon: 'BookOpen', category: 'PROGRESS' },
  { id: 'prog_14', name: 'Deep Dive', description: 'Reach Unit 5 of any course', xpReward: 300, rarity: 'UNCOMMON', icon: 'Anchor', category: 'PROGRESS' },
  { id: 'prog_15', name: 'Path Walker', description: 'Complete an entire lesson path', xpReward: 750, rarity: 'RARE', icon: 'Map', category: 'PROGRESS' },

  // SPEED ACHIEVEMENTS
  { id: 'spd_1', name: 'Quick Draw', description: 'Complete a lesson in under 3 minutes', xpReward: 75, rarity: 'COMMON', icon: 'Zap', category: 'SPEED' },
  { id: 'spd_2', name: 'Speed Runner', description: 'Complete 3 lessons in one day', xpReward: 150, rarity: 'UNCOMMON', icon: 'Timer', category: 'SPEED' },
  { id: 'spd_3', name: 'Blur', description: 'Complete 5 lessons in one day', xpReward: 300, rarity: 'RARE', icon: 'Wind', category: 'SPEED' },
  { id: 'spd_4', name: 'Inhuman', description: 'Complete 10 lessons in one day', xpReward: 750, rarity: 'EPIC', icon: 'Activity', category: 'SPEED' },
  { id: 'spd_5', name: 'Lightning Strike', description: 'Answer 10 questions correctly in under 60 seconds total', xpReward: 200, rarity: 'RARE', icon: 'CloudLightning', category: 'SPEED' },
  { id: 'spd_6', name: 'No Time To Think', description: 'Complete a Speed Round with 100% accuracy', xpReward: 400, rarity: 'EPIC', icon: 'Brain', category: 'SPEED' },
  { id: 'spd_7', name: 'Blink', description: 'Complete a lesson without pausing once', xpReward: 100, rarity: 'UNCOMMON', icon: 'Eye', category: 'SPEED' },
  { id: 'spd_8', name: 'Flash', description: 'Complete an entire unit in under 30 minutes', xpReward: 500, rarity: 'EPIC', icon: 'ZapOff', category: 'SPEED' },

  // CONSISTENCY ACHIEVEMENTS
  { id: 'con_1', name: 'Showing Up', description: '3 day streak', xpReward: 50, rarity: 'COMMON', icon: 'Calendar', category: 'CONSISTENCY' },
  { id: 'con_2', name: 'Week Warrior', description: '7 day streak', xpReward: 200, rarity: 'COMMON', icon: 'CalendarCheck', category: 'CONSISTENCY' },
  { id: 'con_3', name: 'Two Weeks Strong', description: '14 day streak', xpReward: 400, rarity: 'UNCOMMON', icon: 'CalendarDays', category: 'CONSISTENCY' },
  { id: 'con_4', name: 'Monthly Grinder', description: '30 day streak', xpReward: 1000, rarity: 'RARE', icon: 'CalendarHeart', category: 'CONSISTENCY' },
  { id: 'con_5', name: 'Obsessed', description: '60 day streak', xpReward: 2500, rarity: 'EPIC', icon: 'Flame', category: 'CONSISTENCY' },
  { id: 'con_6', name: 'No Life', description: '100 day streak', xpReward: 5000, rarity: 'LEGENDARY', icon: 'Infinity', category: 'CONSISTENCY' },
  { id: 'con_7', name: 'Early Bird', description: 'Complete a lesson before 7AM', xpReward: 100, rarity: 'UNCOMMON', icon: 'Sunrise', category: 'CONSISTENCY' },
  { id: 'con_8', name: 'Night Owl', description: 'Complete a lesson after midnight', xpReward: 100, rarity: 'UNCOMMON', icon: 'Moon', category: 'CONSISTENCY' },
  { id: 'con_9', name: 'Both Shifts', description: 'Unlock Early Bird AND Night Owl', xpReward: 300, rarity: 'RARE', icon: 'SunMoon', category: 'CONSISTENCY' },
  { id: 'con_10', name: 'Weekend Warrior', description: 'Complete lessons on both Saturday and Sunday', xpReward: 150, rarity: 'COMMON', icon: 'Tent', category: 'CONSISTENCY' },
  { id: 'con_11', name: 'No Days Off', description: 'Complete at least 1 lesson every day for a week', xpReward: 250, rarity: 'UNCOMMON', icon: 'Dumbbell', category: 'CONSISTENCY' },
  { id: 'con_12', name: 'Routine', description: 'Hit the daily XP goal 7 days in a row', xpReward: 500, rarity: 'RARE', icon: 'Target', category: 'CONSISTENCY' },
  { id: 'con_13', name: 'Weekly Mission Complete', description: 'Complete your first weekly mission', xpReward: 300, rarity: 'UNCOMMON', icon: 'CheckSquare', category: 'CONSISTENCY' },
  { id: 'con_14', name: 'Mission Veteran', description: 'Complete 10 weekly missions', xpReward: 1500, rarity: 'EPIC', icon: 'ShieldCheck', category: 'CONSISTENCY' },

  // MASTERY ACHIEVEMENTS
  { id: 'mas_1', name: 'Clean Sheet', description: 'Complete a lesson with zero wrong answers', xpReward: 150, rarity: 'UNCOMMON', icon: 'Check', category: 'MASTERY' },
  { id: 'mas_2', name: 'Perfectionist', description: 'Get 100% on 5 lessons in a row', xpReward: 400, rarity: 'RARE', icon: 'Star', category: 'MASTERY' },
  { id: 'mas_3', name: 'Untouchable', description: 'Complete an entire unit without a single wrong answer', xpReward: 750, rarity: 'EPIC', icon: 'Shield', category: 'MASTERY' },
  { id: 'mas_4', name: 'Flawless Course', description: 'Complete a full course with no mistakes', xpReward: 3000, rarity: 'LEGENDARY', icon: 'Crown', category: 'MASTERY' },
  { id: 'mas_5', name: 'Prompt Surgeon', description: 'Score 90+ on the Prompt Playground 3 times', xpReward: 300, rarity: 'RARE', icon: 'Scissors', category: 'MASTERY' },
  { id: 'mas_6', name: 'Master Prompt', description: 'Score 100/100 on the Prompt Playground', xpReward: 500, rarity: 'EPIC', icon: 'Terminal', category: 'MASTERY' },
  { id: 'mas_7', name: 'Perfect Week', description: 'Complete all daily goals for an entire week with 100% quiz accuracy', xpReward: 1000, rarity: 'EPIC', icon: 'CalendarCheck2', category: 'MASTERY' },
  { id: 'mas_8', name: 'Know It All', description: 'Answer 500 questions correctly total', xpReward: 1000, rarity: 'RARE', icon: 'Lightbulb', category: 'MASTERY' },
  { id: 'mas_9', name: 'Brain Loaded', description: 'Answer 1000 questions correctly total', xpReward: 2500, rarity: 'EPIC', icon: 'BrainCircuit', category: 'MASTERY' },
  { id: 'mas_10', name: 'Combo King', description: 'Hit a 10x answer combo in a single lesson', xpReward: 300, rarity: 'RARE', icon: 'Zap', category: 'MASTERY' },
  { id: 'mas_11', name: 'On Fire', description: 'Maintain a 5x combo across 3 different lessons', xpReward: 500, rarity: 'EPIC', icon: 'Flame', category: 'MASTERY' },

  // SANDBOX ACHIEVEMENTS
  { id: 'snd_1', name: 'First Flow', description: 'Build your first automation in the sandbox', xpReward: 150, rarity: 'COMMON', icon: 'GitBranch', category: 'SANDBOX' },
  { id: 'snd_2', name: 'Flow State', description: 'Build 5 automations', xpReward: 300, rarity: 'UNCOMMON', icon: 'Workflow', category: 'SANDBOX' },
  { id: 'snd_3', name: 'Architect', description: 'Build 20 automations', xpReward: 750, rarity: 'RARE', icon: 'Building', category: 'SANDBOX' },
  { id: 'snd_4', name: 'Flow God', description: 'Build 50 automations', xpReward: 2000, rarity: 'EPIC', icon: 'Network', category: 'SANDBOX' },
  { id: 'snd_5', name: 'Mission Accepted', description: 'Complete your first sandbox mission', xpReward: 200, rarity: 'COMMON', icon: 'Flag', category: 'SANDBOX' },
  { id: 'snd_6', name: 'Mission Master', description: 'Complete 10 sandbox missions', xpReward: 750, rarity: 'RARE', icon: 'Crosshair', category: 'SANDBOX' },
  { id: 'snd_7', name: 'Full Stack', description: 'Complete missions in all 4 sandbox tools (Zapier, Make, n8n, ActivePieces)', xpReward: 1500, rarity: 'EPIC', icon: 'Layers', category: 'SANDBOX' },
  { id: 'snd_8', name: 'Template Surgeon', description: 'Load a template, modify it, and run it successfully', xpReward: 200, rarity: 'UNCOMMON', icon: 'Wrench', category: 'SANDBOX' },
  { id: 'snd_9', name: 'From Scratch', description: 'Build and run a 6+ node automation with no template', xpReward: 400, rarity: 'RARE', icon: 'PenTool', category: 'SANDBOX' },
  { id: 'snd_10', name: 'Debugger', description: 'Fix a broken flow that failed on first run', xpReward: 250, rarity: 'UNCOMMON', icon: 'Bug', category: 'SANDBOX' },
  { id: 'snd_11', name: 'Sandbox Unlocked', description: 'Unlock your first sandbox environment', xpReward: 100, rarity: 'COMMON', icon: 'Unlock', category: 'SANDBOX' },
  { id: 'snd_12', name: 'All Access', description: 'Unlock all 4 sandbox environments', xpReward: 1000, rarity: 'EPIC', icon: 'Key', category: 'SANDBOX' },

  // RANK & XP ACHIEVEMENTS
  { id: 'rnk_1', name: 'Ranked Up', description: 'Reach any new rank for the first time', xpReward: 100, rarity: 'COMMON', icon: 'ChevronUp', category: 'RANK' },
  { id: 'rnk_2', name: 'Novice No More', description: 'Reach Apprentice rank', xpReward: 200, rarity: 'COMMON', icon: 'ChevronsUp', category: 'RANK' },
  { id: 'rnk_3', name: 'Finding Your Footing', description: 'Reach Amateur rank', xpReward: 400, rarity: 'UNCOMMON', icon: 'TrendingUp', category: 'RANK' },
  { id: 'rnk_4', name: 'Legitimate', description: 'Reach Practitioner rank', xpReward: 600, rarity: 'UNCOMMON', icon: 'Award', category: 'RANK' },
  { id: 'rnk_5', name: 'You Build Things', description: 'Reach Builder rank', xpReward: 800, rarity: 'RARE', icon: 'Hammer', category: 'RANK' },
  { id: 'rnk_6', name: 'Blueprint Brain', description: 'Reach Architect rank', xpReward: 1200, rarity: 'RARE', icon: 'Compass', category: 'RANK' },
  { id: 'rnk_7', name: 'System Thinker', description: 'Reach Engineer rank', xpReward: 1800, rarity: 'EPIC', icon: 'Settings', category: 'RANK' },
  { id: 'rnk_8', name: 'Undeniable', description: 'Reach Expert rank', xpReward: 2500, rarity: 'EPIC', icon: 'Star', category: 'RANK' },
  { id: 'rnk_9', name: 'Final Form', description: 'Reach Automation Master rank', xpReward: 5000, rarity: 'LEGENDARY', icon: 'Crown', category: 'RANK' },
  { id: 'rnk_10', name: 'First Thousand', description: 'Earn 1000 total XP', xpReward: 100, rarity: 'COMMON', icon: 'Coins', category: 'RANK' },
  { id: 'rnk_11', name: 'Five Large', description: 'Earn 5000 total XP', xpReward: 300, rarity: 'UNCOMMON', icon: 'Banknote', category: 'RANK' },
  { id: 'rnk_12', name: 'Ten Thousand Hours', description: 'Earn 10000 total XP', xpReward: 750, rarity: 'RARE', icon: 'Clock', category: 'RANK' },
  { id: 'rnk_13', name: 'XP Millionaire', description: 'Earn 50000 total XP', xpReward: 2000, rarity: 'LEGENDARY', icon: 'Diamond', category: 'RANK' },

  // LEADERBOARD & SOCIAL ACHIEVEMENTS
  { id: 'ldb_1', name: 'On The Board', description: 'Appear on the weekly leaderboard', xpReward: 100, rarity: 'COMMON', icon: 'List', category: 'LEADERBOARD' },
  { id: 'ldb_2', name: 'Top 100', description: 'Finish a week in the top 100', xpReward: 300, rarity: 'UNCOMMON', icon: 'Hash', category: 'LEADERBOARD' },
  { id: 'ldb_3', name: 'Top 50', description: 'Finish a week in the top 50', xpReward: 500, rarity: 'RARE', icon: 'ArrowUp', category: 'LEADERBOARD' },
  { id: 'ldb_4', name: 'Top 10', description: 'Finish a week in the top 10', xpReward: 1000, rarity: 'EPIC', icon: 'Star', category: 'LEADERBOARD' },
  { id: 'ldb_5', name: 'Number One', description: 'Finish #1 on the weekly leaderboard', xpReward: 2500, rarity: 'LEGENDARY', icon: 'Trophy', category: 'LEADERBOARD' },
  { id: 'ldb_6', name: 'Comeback Kid', description: 'Jump 100+ positions on the leaderboard in one week', xpReward: 400, rarity: 'RARE', icon: 'TrendingUp', category: 'LEADERBOARD' },
  { id: 'ldb_7', name: 'Public Builder', description: 'Share an automation publicly in the community feed', xpReward: 150, rarity: 'COMMON', icon: 'Share2', category: 'LEADERBOARD' },
  { id: 'ldb_8', name: 'Top Rated', description: 'Have your automation reach 10 upvotes', xpReward: 400, rarity: 'RARE', icon: 'ThumbsUp', category: 'LEADERBOARD' },
  { id: 'ldb_9', name: 'Community Favorite', description: 'Be featured as automation of the week', xpReward: 1000, rarity: 'EPIC', icon: 'Heart', category: 'LEADERBOARD' },

  // LUX INTERACTION ACHIEVEMENTS
  { id: 'lux_1', name: 'Hello LUX', description: 'Send your first message to LUX', xpReward: 50, rarity: 'COMMON', icon: 'MessageSquare', category: 'LUX' },
  { id: 'lux_2', name: 'Curious Mind', description: 'Send 50 messages to LUX', xpReward: 200, rarity: 'UNCOMMON', icon: 'MessagesSquare', category: 'LUX' },
  { id: 'lux_3', name: 'LUX Addict', description: 'Send 200 messages to LUX', xpReward: 500, rarity: 'RARE', icon: 'Bot', category: 'LUX' },
  { id: 'lux_4', name: 'Fixed By LUX', description: 'Use LUX to improve a prompt score by 20+ points', xpReward: 300, rarity: 'UNCOMMON', icon: 'Wrench', category: 'LUX' },
  { id: 'lux_5', name: 'Prompt Reviewed', description: 'Submit a prompt to LUX for full analysis', xpReward: 150, rarity: 'COMMON', icon: 'Search', category: 'LUX' },
  { id: 'lux_6', name: 'Personality Unlock', description: 'Unlock your first LUX personality mode', xpReward: 200, rarity: 'UNCOMMON', icon: 'UserPlus', category: 'LUX' },
  { id: 'lux_7', name: 'All Modes', description: 'Unlock all LUX personality modes', xpReward: 750, rarity: 'RARE', icon: 'Users', category: 'LUX' }
];
