import type { Region } from "./types";

/**
 * Drafted 2026-12-18 (Missouri 6.2M people, 114 counties plus St. Louis City). Populations are Census 2024 estimates.
 * Caps 400/150/60: large 400 (over 400k people, 3 counties), mid 150 (50k to 400k, 19 counties), small 60 (93).
 *   Charge limits: $2.50 / $0.94 / $0.50.
 * Batches: large and mids round-robin by population, smalls alphabetical, for 39/38/38 counties.
 * Adair (first small) is the batch 1 test county.
 * St. Louis City is an independent city, not part of St. Louis County, so it has a locationQueries override.
 * All 114 "{county} County, Missouri, USA" lookups resolve to the county boundary in OpenStreetMap, and the
 * St. Louis City query resolves to the city's own administrative boundary.
 */
export const MISSOURI: Region = {
  slug: "missouri",
  name: "Missouri",
  abbr: "MO",
  countyCount: 115,
  locationQueries: {
    "St. Louis City": "St. Louis, Missouri, USA",
  },
  tiers: {
    large: {
      cap: 400,
      // Largest first.
      counties: [
        "St. Louis", "Jackson", "St. Charles",
      ],
    },
    mid: {
      cap: 150,
      // Largest first.
      counties: [
        "Greene", "St. Louis City", "Clay", "Jefferson", "Boone", "Jasper", "Cass", "Platte", "Franklin", "Christian",
        "Cape Girardeau", "Buchanan", "Cole", "St. Francois", "Lincoln", "Newton", "Taney", "Johnson", "Pulaski",
      ],
    },
    small: {
      cap: 60,
      counties: [
        "Adair", "Andrew", "Atchison", "Audrain", "Barry", "Barton", "Bates", "Benton", "Bollinger", "Butler",
        "Caldwell", "Callaway", "Camden", "Carroll", "Carter", "Cedar", "Chariton", "Clark", "Clinton", "Cooper",
        "Crawford", "Dade", "Dallas", "Daviess", "DeKalb", "Dent", "Douglas", "Dunklin", "Gasconade", "Gentry",
        "Grundy", "Harrison", "Henry", "Hickory", "Holt", "Howard", "Howell", "Iron", "Knox", "Laclede",
        "Lafayette", "Lawrence", "Lewis", "Linn", "Livingston", "Macon", "Madison", "Maries", "Marion", "McDonald",
        "Mercer", "Miller", "Mississippi", "Moniteau", "Monroe", "Montgomery", "Morgan", "New Madrid", "Nodaway", "Oregon",
        "Osage", "Ozark", "Pemiscot", "Perry", "Pettis", "Phelps", "Pike", "Polk", "Putnam", "Ralls",
        "Randolph", "Ray", "Reynolds", "Ripley", "Saline", "Schuyler", "Scotland", "Scott", "Shannon", "Shelby",
        "St. Clair", "Ste. Genevieve", "Stoddard", "Stone", "Sullivan", "Texas", "Vernon", "Warren", "Washington", "Wayne",
        "Webster", "Worth", "Wright",
      ],
    },
  },
  batches: {
    1: [
      "St. Louis", "Greene", "Jefferson", "Cass", "Christian", "Cole", "Newton", "Pulaski", "Adair", "Andrew",
      "Atchison", "Audrain", "Barry", "Barton", "Bates", "Benton", "Bollinger", "Butler", "Caldwell", "Callaway",
      "Camden", "Carroll", "Carter", "Cedar", "Chariton", "Clark", "Clinton", "Cooper", "Crawford", "Dade",
      "Dallas", "Daviess", "DeKalb", "Dent", "Douglas", "Dunklin", "Gasconade", "Gentry", "Grundy",
    ],
    2: [
      "Jackson", "St. Louis City", "Boone", "Platte", "Cape Girardeau", "St. Francois", "Taney", "Harrison", "Henry", "Hickory",
      "Holt", "Howard", "Howell", "Iron", "Knox", "Laclede", "Lafayette", "Lawrence", "Lewis", "Linn",
      "Livingston", "Macon", "Madison", "Maries", "Marion", "McDonald", "Mercer", "Miller", "Mississippi", "Moniteau",
      "Monroe", "Montgomery", "Morgan", "New Madrid", "Nodaway", "Oregon", "Osage", "Ozark",
    ],
    3: [
      "St. Charles", "Clay", "Jasper", "Franklin", "Buchanan", "Lincoln", "Johnson", "Pemiscot", "Perry", "Pettis",
      "Phelps", "Pike", "Polk", "Putnam", "Ralls", "Randolph", "Ray", "Reynolds", "Ripley", "Saline",
      "Schuyler", "Scotland", "Scott", "Shannon", "Shelby", "St. Clair", "Ste. Genevieve", "Stoddard", "Stone", "Sullivan",
      "Texas", "Vernon", "Warren", "Washington", "Wayne", "Webster", "Worth", "Wright",
    ],
  },
};
