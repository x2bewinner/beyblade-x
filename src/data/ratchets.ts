import type { RatchetPart } from "./types";

export const RATCHETS: RatchetPart[] = [
  {
    id: "1-60",
    code: "1-60",
    bumps: 1,
    height: 60,
    nameZh: "一突標準",
    use: "2026 萬能固鎖。一粒突齒爆得慢，矮身攻守都行。魔導神杖、蒼龍爆刃公式件。",
    tier: "X",
  },
];

export const RATCHET_MAP: Record<string, RatchetPart> = Object.fromEntries(RATCHETS.map((r) => [r.id, r]));

type RatchetSource = { code: string; nameZh: string; beyId?: string };

const RATCHET_SOURCES: Record<string, RatchetSource[]> = {
  "1-60": [
    { code: "UX-01", nameZh: "蒼龍爆刃", beyId: "dran-buster" },
    { code: "UX-13", nameZh: "魔像奇岩", beyId: "golem-rock" },
  ],
};

export function ratchetSources(id: string): RatchetSource[] {
  return RATCHET_SOURCES[id] ?? [];
}
