export const XP_VALUES = {
  ADD_BOOK: 5,
  UPDATE_PROGRESS: 10,
  WRITE_REVIEW: 25,
  COMPLETE_BOOK: 100,
} as const;

export const LEVELS = [
  { level: 1, xp: 0, title: "Novice Reader" },
  { level: 2, xp: 150, title: "Book Explorer" },
  { level: 3, xp: 500, title: "Avid Reader" },
  { level: 4, xp: 1500, title: "Scholar" },
  { level: 5, xp: 5000, title: "Bibliophile" },
  { level: 6, xp: 10000, title: "Literary Sage" },
  { level: 7, xp: 20000, title: "Grand Archivist" },
] as const;
