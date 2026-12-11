import type { Region } from "./types";

/**
 * Drafted 2026-12-11 (Massachusetts 7.0M people, 2020 census, 14 counties).
 * Caps 400/150/60: large 400 (over 500k people: 7 counties), mid 150 (100k to 500k, 4 counties), small 60 (3 counties).
 *   Large starts at 500k because Lee, FL (about 760k people) filled a cap of 150.
 *   Charge limits: $2.50 / $0.94 / $0.50.
 * Batches: large round-robin by population (3/2/2), mids round-robin starting at batch 2 to even out
 * the sizes (1/2/1), smalls alphabetical (1/1/1), for 5/5/4 counties. Dukes (first small) is the batch 1 test county.
 * All 14 "{county} County, Massachusetts, USA" lookups checked against OpenStreetMap. Nantucket resolves to the
 * town, which has the same boundary as the county, so no locationQueries are needed.
 * Populations are approximate and only set the order and the tier edges.
 */
export const MASSACHUSETTS: Region = {
  slug: "massachusetts",
  name: "Massachusetts",
  abbr: "MA",
  countyCount: 14,
  tiers: {
    large: {
      cap: 400,
      // Largest first.
      counties: ["Middlesex", "Worcester", "Essex", "Suffolk", "Norfolk", "Bristol", "Plymouth"],
    },
    mid: {
      cap: 150,
      // Largest first.
      counties: ["Hampden", "Barnstable", "Hampshire", "Berkshire"],
    },
    small: {
      cap: 60,
      counties: ["Dukes", "Franklin", "Nantucket"],
    },
  },
  batches: {
    1: ["Middlesex", "Suffolk", "Plymouth", "Hampshire", "Dukes"],
    2: ["Worcester", "Norfolk", "Hampden", "Berkshire", "Franklin"],
    3: ["Essex", "Bristol", "Barnstable", "Nantucket"],
  },
};
