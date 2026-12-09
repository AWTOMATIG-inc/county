import type { Region } from "./types";

/**
 * Drafted 2026-12-08 (Arizona 7.2M people, 2020 census, 15 counties). Caps are higher than in other
 * states, because Maricopa alone has 4.4M people (Miami-Dade, 2.7M, hit a cap of 400) and there are
 * few counties: large 700 (Maricopa), mid 400 (Pima), small 150 (the rest).
 *   Charge limits: $4.38 / $2.50 / $0.94. Maricopa needs a key with $4.63 left.
 * Batches: Maricopa in 1, Pima in 2, smalls alphabetical, 5 counties each.
 * All 15 "{county} County, Arizona, USA" names resolve to the county in OpenStreetMap.
 */
export const ARIZONA: Region = {
  slug: "arizona",
  name: "Arizona",
  abbr: "AZ",
  countyCount: 15,
  tiers: {
    large: { cap: 700, counties: ["Maricopa"] },
    mid: { cap: 400, counties: ["Pima"] },
    small: {
      cap: 150,
      counties: [
        "Apache", "Cochise", "Coconino", "Gila", "Graham", "Greenlee", "La Paz", "Mohave", "Navajo", "Pinal", "Santa Cruz", "Yavapai", "Yuma",
      ],
    },
  },
  batches: {
    1: ["Maricopa", "Apache", "Cochise", "Coconino", "Gila"],
    2: ["Pima", "Graham", "Greenlee", "La Paz", "Mohave"],
    3: ["Navajo", "Pinal", "Santa Cruz", "Yavapai", "Yuma"],
  },
};
