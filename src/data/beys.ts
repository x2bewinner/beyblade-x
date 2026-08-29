import type { Bey } from "./types";
import { BEYS_PART_0 } from "./beys-00";
import { BEYS_PART_1 } from "./beys-01";
import { BEYS_PART_2 } from "./beys-02";
import { BEYS_PART_3 } from "./beys-03";
import { BEYS_PART_4 } from "./beys-04";

export const BEYS: Bey[] = [
  ...BEYS_PART_0,
  ...BEYS_PART_1,
  ...BEYS_PART_2,
  ...BEYS_PART_3,
  ...BEYS_PART_4,
];

export const BEY_MAP: Record<string, Bey> = Object.fromEntries(BEYS.map((b) => [b.id, b]));

export const FEATURED_IDS = [
  "phoenix-wing",
  "wizard-rod",
  "shark-scale",
  "aero-pegasus",
  "cobalt-dragoon",
  "clock-illusion",
  "dran-buster",
  "imperial-might",
];
