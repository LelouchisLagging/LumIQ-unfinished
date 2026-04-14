import { UserState } from '../types';
import { Achievement, ACHIEVEMENTS } from '../achievements';

export const checkAchievements = (state: UserState): Achievement[] => {
  const newlyUnlocked: Achievement[] = [];
  const unlockedIds = state.unlockedAchievements || [];

  const check = (id: string, condition: boolean) => {
    if (condition && !unlockedIds.includes(id)) {
      const ach = ACHIEVEMENTS.find(a => a.id === id);
      if (ach) newlyUnlocked.push(ach);
    }
  };

  const lessons = state.completedLessons?.length || 0;
  
  // PROGRESS
  check('prog_1', lessons >= 1);
  check('prog_2', lessons >= 5);
  check('prog_3', lessons >= 10);
  check('prog_4', lessons >= 25);
  check('prog_5', lessons >= 50);
  check('prog_6', lessons >= 100);
  check('prog_7', lessons >= 250);
  check('prog_8', lessons >= 500);

  // CONSISTENCY
  const streak = state.streak || 0;
  check('con_1', streak >= 3);
  check('con_2', streak >= 7);
  check('con_3', streak >= 14);
  check('con_4', streak >= 30);
  check('con_5', streak >= 60);
  check('con_6', streak >= 100);

  // SANDBOX
  const automations = state.automationsBuilt || 0;
  check('sbx_1', automations >= 1);
  check('sbx_2', automations >= 5);
  check('sbx_3', automations >= 10);
  check('sbx_4', automations >= 25);
  check('sbx_5', automations >= 50);

  // RANK
  const xp = state.xp || 0;
  check('rnk_1', xp >= 1000);
  check('rnk_2', xp >= 5000);
  check('rnk_3', xp >= 10000);
  check('rnk_4', xp >= 25000);
  check('rnk_5', xp >= 50000);
  check('rnk_6', xp >= 100000);

  return newlyUnlocked;
};
