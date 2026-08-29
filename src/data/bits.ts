import type { BitPart } from "./types";

export const BITS: BitPart[] = [
  {
    id: "F",
    code: "F",
    nameZh: "平底",
    nameEn: "Flat",
    type: "attack",
    tip: "flat",
    height: "標準",
    gear: "12T",
    use: "基本攻擊軸。平底容易上 X 軌爆氣，但唔夠 Rush 積極，新手入門啫用。",
    look: "圓柱平底，接觸面闊而平",
  },
  {
    id: "R",
    code: "R",
    nameZh: "衝刺",
    nameEn: "Rush",
    type: "attack",
    tip: "wide-flat",
    height: "標準",
    gear: "10T",
    use: "2026 攻擊軸王者之一。闊平底超易上軌，爆氣率極高。鳳凰、鯛鯊、天馬都成日見。",
    look: "特別闊嘅平底，齒數較少",
  },
  {
    id: "H",
    code: "H",
    nameZh: "六角",
    nameEn: "Hexa",
    type: "balance",
    tip: "hexa",
    height: "標準",
    gear: "16T",
    use: "2026 持久／均衡神軸。六角形尖底又穩又轉得耐。魔導神杖 1-60 H 係賽場公式。",
    look: "六角形柱體收成鈍尖",
  },
  {
    id: "Z",
    code: "Z",
    nameZh: "扎普",
    nameEn: "Zap",
    type: "balance",
    tip: "flat",
    height: "標準",
    gear: "16T",
    use: "天蠍長矛原裝。大齒輪平底兼中央突起，可攻可守。",
    look: "闊平底中間有突起",
  },
];

export const BIT_MAP: Record<string, BitPart> = Object.fromEntries(BITS.map((b) => [b.id, b]));
