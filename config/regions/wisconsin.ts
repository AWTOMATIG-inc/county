import type { Region } from "./types";

/**
 * Drafted 2026-12-15 (Wisconsin 6.0M people, 72 counties). Populations are Census 2024 estimates.
 * Caps 400/150/60: large 400 (over 400k people, 3 counties), mid 150 (50k to 400k, 26 counties), small 60 (43).
 *   Charge limits: $2.50 / $0.94 / $0.50.
 * Batches: large one per batch, mids round-robin by population, smalls alphabetical, for 24/24/24 counties.
 * Adams (first small) is the batch 1 test county.
 * All 72 "{county} County, Wisconsin, USA" lookups checked against OpenStreetMap: each resolves to the county
 * boundary (St. Croix comes back as "Saint Croix County"), so no locationQueries are needed.
 */
export const WISCONSIN: Region = {
  slug: "wisconsin",
  name: "Wisconsin",
  abbr: "WI",
  countyCount: 72,
  tiers: {
    large: {
      cap: 400,
      counties: ["Milwaukee", "Dane", "Waukesha"],
    },
    mid: {
      cap: 150,
      // Largest first.
      counties: [
        "Brown", "Racine", "Outagamie", "Winnebago", "Kenosha", "Rock", "Marathon", "Washington", "La Crosse", "Sheboygan",
        "Eau Claire", "Walworth", "Fond du Lac", "St. Croix", "Ozaukee", "Dodge", "Jefferson", "Manitowoc", "Wood", "Portage",
        "Chippewa", "Sauk", "Columbia", "Calumet", "Grant", "Waupaca",
      ],
    },
    small: {
      cap: 60,
      counties: [
        "Adams", "Ashland", "Barron", "Bayfield", "Buffalo", "Burnett", "Clark", "Crawford", "Door", "Douglas",
        "Dunn", "Florence", "Forest", "Green", "Green Lake", "Iowa", "Iron", "Jackson", "Juneau", "Kewaunee",
        "Lafayette", "Langlade", "Lincoln", "Marinette", "Marquette", "Menominee", "Monroe", "Oconto", "Oneida", "Pepin",
        "Pierce", "Polk", "Price", "Richland", "Rusk", "Sawyer", "Shawano", "Taylor", "Trempealeau", "Vernon",
        "Vilas", "Washburn", "Waushara",
      ],
    },
  },
  batches: {
    1: [
      "Milwaukee", "Brown", "Winnebago", "Marathon", "Sheboygan", "Fond du Lac", "Dodge", "Wood", "Sauk", "Grant",
      "Adams", "Ashland", "Barron", "Bayfield", "Buffalo", "Burnett", "Clark", "Crawford", "Door", "Douglas",
      "Dunn", "Florence", "Forest", "Green",
    ],
    2: [
      "Dane", "Racine", "Kenosha", "Washington", "Eau Claire", "St. Croix", "Jefferson", "Portage", "Columbia", "Waupaca",
      "Green Lake", "Iowa", "Iron", "Jackson", "Juneau", "Kewaunee", "Lafayette", "Langlade", "Lincoln", "Marinette",
      "Marquette", "Menominee", "Monroe", "Oconto",
    ],
    3: [
      "Waukesha", "Outagamie", "Rock", "La Crosse", "Walworth", "Ozaukee", "Manitowoc", "Chippewa", "Calumet", "Oneida",
      "Pepin", "Pierce", "Polk", "Price", "Richland", "Rusk", "Sawyer", "Shawano", "Taylor", "Trempealeau",
      "Vernon", "Vilas", "Washburn", "Waushara",
    ],
  },
};
