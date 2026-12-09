import type { Region } from "./types";

/**
 * Delaware has only 3 counties (1.0M people). Caps chosen 2026-11-27, same as Rhode Island:
 *   large 150 → charge limit $0.94 (New Castle, about 570k), mid 100 → $0.63 (Sussex about
 *   237k, Kent about 182k). There is no small tier.
 * Batches: one county each. Kent (cheapest) is in batch 1 as the real test county.
 */
export const DELAWARE: Region = {
  slug: "delaware",
  name: "Delaware",
  abbr: "DE",
  countyCount: 3,
  tiers: {
    large: { cap: 150, counties: ["New Castle"] },
    mid: { cap: 100, counties: ["Sussex", "Kent"] },
    small: { cap: 60, counties: [] },
  },
  batches: {
    1: ["Kent"],
    2: ["New Castle"],
    3: ["Sussex"],
  },
};
