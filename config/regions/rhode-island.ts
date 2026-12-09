import type { Region } from "./types";

/**
 * Rhode Island has only 5 counties (1.1M people), so this is a small state.
 * Caps chosen 2026-11-27, sized between Arkansas and Florida:
 *   large 150 → charge limit $0.94, mid 100 → $0.63, small 60 → $0.50 (the actor's minimum).
 *   Providence (about 660k) is the only large county. Pinellas, FL (about 960k) returned 163,
 *   so 150 should not be reached.
 * Batches: Providence plus the cheapest county in batch 1, then one mid and one small,
 *   then the last mid. Bristol is the cheap real test county and is in batch 1.
 * Rhode Island has no county government, but Google Maps still knows the 5 counties.
 */
export const RHODE_ISLAND: Region = {
  slug: "rhode-island",
  name: "Rhode Island",
  abbr: "RI",
  countyCount: 5,
  tiers: {
    large: { cap: 150, counties: ["Providence"] },
    // 2020 census, largest first.
    mid: { cap: 100, counties: ["Kent", "Washington"] },
    small: { cap: 60, counties: ["Newport", "Bristol"] },
  },
  batches: {
    1: ["Providence", "Bristol"],
    2: ["Kent", "Newport"],
    3: ["Washington"],
  },
};
