import { LEVELS } from "./constants.js";

type LevelInfo = (typeof LEVELS)[number];

export const getLevelFromXP = (xp: number) => {
  let current: LevelInfo = LEVELS[0];

  for (const level of LEVELS) {
    if (xp >= level.xp) {
      current = level;
    }
  }

  return current;
};
