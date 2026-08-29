import { BEYS } from "./beys";
import { BITS } from "./bits";
import { RATCHETS } from "./ratchets";
import type { Bey, BeyType } from "./types";

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[\s\-_.]/g, "")
    .replace(/軸|固鎖|上蓋/g, "");
}

export function searchBeys(q: string): Bey[] {
  const query = q.trim();
  if (!query) return BEYS;
  const n = norm(query);
  const scored = BEYS.map((bey) => {
    const hay = [
      bey.code,
      ...bey.codes,
      bey.nameZh,
      bey.nameEn,
      ...bey.aliases,
      bey.series,
      bey.id,
    ].map(norm);
    let score = 0;
    for (const h of hay) {
      if (h === n) score = Math.max(score, 100);
      else if (h.startsWith(n)) score = Math.max(score, 80);
      else if (h.includes(n)) score = Math.max(score, 50);
    }
    if (bey.nameZh.includes(query)) score = Math.max(score, 90);
    return { bey, score };
  }).filter((x) => x.score > 0);
  scored.sort((a, b) => b.score - a.score || a.bey.nameZh.localeCompare(b.bey.nameZh, "zh-Hant"));
  return scored.map((x) => x.bey);
}

export function filterBeys(opts: {
  q?: string;
  series?: string;
  type?: BeyType | "all";
  tier?: string;
}): Bey[] {
  let list = opts.q ? searchBeys(opts.q) : [...BEYS];
  if (opts.series && opts.series !== "all") {
    list = list.filter((b) => b.series === opts.series);
  }
  if (opts.type && opts.type !== "all") {
    list = list.filter((b) => b.type === opts.type);
  }
  if (opts.tier && opts.tier !== "all") {
    list = list.filter((b) => b.tier === opts.tier);
  }
  return list;
}

export function searchParts(q: string) {
  const n = norm(q);
  if (!n) return { bits: BITS, ratchets: RATCHETS };
  return {
    bits: BITS.filter((b) =>
      [b.id, b.code, b.nameZh, b.nameEn].map(norm).some((h) => h.includes(n)),
    ),
    ratchets: RATCHETS.filter((r) =>
      [r.id, r.code, r.nameZh].map(norm).some((h) => h.includes(n)),
    ),
  };
}
