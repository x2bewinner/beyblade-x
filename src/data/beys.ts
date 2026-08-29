import type { Bey } from "./types";

/**
 * Beyblade catalog dataset.
 *
 * The full hand-authored catalog (top names, tiers, recommended ratchet/bit
 * combos, blade themes, photo paths) was not included in the GitHub export.
 * This is a typed placeholder so the app builds and deploys; the home, detail,
 * and parts pages render empty until the real entries are added here.
 */
export const BEYS: Bey[] = [];

export const BEY_MAP: Record<string, Bey> = Object.fromEntries(
  BEYS.map((bey) => [bey.id, bey]),
);

/** IDs surfaced in the "featured" rails on the home page. */
export const FEATURED_IDS: string[] = [];
