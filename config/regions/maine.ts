import type { Region } from "./types";

/**
 * Drafted 2026-12-09 (Maine 1.36M people, 2020 census, 16 counties, no consolidated city-counties;
 * all 16 "{county} County, Maine, USA" lookups checked against OpenStreetMap and resolve to the county).
 * Same caps as Rhode Island, since the biggest county is about 300k people:
 *   large 150 (over 100k people: 5 counties), mid 100 (50k to 100k, 4 counties), small 60 (7 counties).
 *   Charge limits: $0.94 / $0.63 / $0.50.
 * Batches: large round-robin by population (2/2/1), mids round-robin by population (2/1/1),
 * smalls alphabetical (2/2/3), for 6/5/5 counties. Franklin (first small) is the batch 1 test county.
 * Populations are approximate and only set the order.
 */
export const MAINE: Region = {
  slug: "maine",
  name: "Maine",
  abbr: "ME",
  countyCount: 16,
  tiers: {
    large: {
      cap: 150,
      counties: ["Cumberland", "York", "Penobscot", "Kennebec", "Androscoggin"],
    },
    mid: {
      cap: 100,
      // Largest first.
      counties: ["Aroostook", "Oxford", "Hancock", "Somerset"],
    },
    small: {
      cap: 60,
      counties: ["Franklin", "Knox", "Lincoln", "Piscataquis", "Sagadahoc", "Waldo", "Washington"],
    },
  },
  batches: {
    1: ["Cumberland", "Kennebec", "Aroostook", "Somerset", "Franklin", "Knox"],
    2: ["York", "Androscoggin", "Oxford", "Lincoln", "Piscataquis"],
    3: ["Penobscot", "Hancock", "Sagadahoc", "Waldo", "Washington"],
  },
};
