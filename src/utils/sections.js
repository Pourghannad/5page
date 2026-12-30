import { LevelSelect, AiLevelSelect } from "./levelSelect";

export const SECTIONS = {
  classic: {
    key: "classic",
    title: "HANDMADE",
    storageKey: "level",
    folder: "level",
    maxLevel: 19,
    levels: LevelSelect,
  },
  ai: {
    key: "ai",
    title: "AI",
    storageKey: "aiLevel",
    folder: "level-ai",
    maxLevel: 12,
    levels: AiLevelSelect,
  },
};

export const getSection = (key) => SECTIONS[key] || SECTIONS.classic;
