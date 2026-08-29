import type { BeyType } from "./types";

export const TYPE_LABEL: Record<BeyType, string> = {
  attack: "攻擊",
  defense: "防禦",
  stamina: "持久",
  balance: "均衡",
};

export const TYPE_HINT: Record<BeyType, string> = {
  attack: "上軌爆氣、擊飛",
  defense: "食打、唔易掀",
  stamina: "磨轉數、耗對手",
  balance: "可攻可守",
};

export const SERIES_LABEL = {
  BX: "BX 基本",
  UX: "UX 獨特",
  CX: "CX 客製",
  BXG: "BXG 聯名",
} as const;
