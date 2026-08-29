export type BeyType = "attack" | "defense" | "stamina" | "balance";
export type Spin = "right" | "left";
export type Series = "BX" | "UX" | "CX" | "BXG";
export type TipShape =
  | "flat"
  | "low-flat"
  | "under-flat"
  | "wide-flat"
  | "needle"
  | "high-needle"
  | "under-needle"
  | "gear-needle"
  | "metal-needle"
  | "ball"
  | "free-ball"
  | "orb"
  | "taper"
  | "high-taper"
  | "hexa"
  | "elevate"
  | "level"
  | "point"
  | "spike"
  | "wedge"
  | "bound"
  | "cyclone"
  | "kick"
  | "jolt"
  | "quake"
  | "unite"
  | "glide"
  | "rubber"
  | "disc";

export interface Combo {
  ratchet: string | null;
  bit: string;
  role: BeyType;
  label: string;
  why: string;
  source?: string;
}

export interface BladeTheme {
  hue: number;
  sat: number;
  light: number;
  blades: number;
  style: "slash" | "round" | "jagged" | "star" | "wing" | "heavy" | "shield";
}

export interface Bey {
  id: string;
  code: string;
  codes: string[];
  nameZh: string;
  nameEn: string;
  aliases: string[];
  series: Series;
  type: BeyType;
  spin: Spin;
  weightG?: number;
  theme: BladeTheme;
  photo?: string;
  stock: Combo;
  recs: Combo[];
  why: string;
  tips: string[];
  integratedRatchet?: boolean;
  cx?: boolean;
  hallOfFame?: boolean;
  tier: "T0" | "T1" | "T2" | "T3";
}

export interface BitPart {
  id: string;
  code: string;
  nameZh: string;
  nameEn: string;
  type: BeyType;
  tip: TipShape;
  height: string;
  gear: string;
  use: string;
  look: string;
}

export interface RatchetPart {
  id: string;
  code: string;
  bumps: number | "M" | "W" | "S" | "G" | "B" | "R";
  height: number;
  nameZh: string;
  use: string;
  tier: "X" | "S" | "A" | "B" | "C";
}
