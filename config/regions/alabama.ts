import type { Region } from "./types";

/**
 * Drafted 2026-12-09 (Alabama 5.0M people, 2020 census, 67 counties, no consolidated city-counties;
 * all 67 "{county} County, Alabama, USA" lookups checked against OpenStreetMap and resolve to the county).
 * Same caps as New York, Florida and Michigan:
 *   large 400 (over 200k people: 7 counties), mid 150 (80k to 200k, 12 counties), small 60 (48 counties).
 *   Charge limits: $2.50 / $0.94 / $0.50.
 * Batches: large round-robin by population (3/2/2), mids round-robin by population (4/4/4),
 * smalls alphabetical (16/16/16), for 23/22/22 counties. Autauga (first small) is the batch 1 test county.
 * Populations are approximate and only set the order.
 */
export const ALABAMA: Region = {
  slug: "alabama",
  name: "Alabama",
  abbr: "AL",
  countyCount: 67,
  tiers: {
    large: {
      cap: 400,
      counties: ["Jefferson", "Mobile", "Madison", "Baldwin", "Montgomery", "Tuscaloosa", "Shelby"],
    },
    mid: {
      cap: 150,
      // 2020 census, largest first.
      counties: [
        "Lee", "Morgan", "Calhoun", "Limestone", "Houston", "Etowah", "Marshall", "Lauderdale", "St. Clair", "Elmore", "Cullman", "Talladega",
      ],
    },
    small: {
      cap: 60,
      counties: [
        "Autauga", "Barbour", "Bibb", "Blount", "Bullock", "Butler", "Chambers", "Cherokee", "Chilton", "Choctaw", "Clarke", "Clay", "Cleburne", "Coffee", "Colbert", "Conecuh", "Coosa", "Covington", "Crenshaw", "Dale", "Dallas", "DeKalb", "Escambia", "Fayette", "Franklin", "Geneva", "Greene", "Hale", "Henry", "Jackson", "Lamar", "Lawrence", "Lowndes", "Macon", "Marengo", "Marion", "Monroe", "Perry", "Pickens", "Pike", "Randolph", "Russell", "Sumter", "Tallapoosa", "Walker", "Washington", "Wilcox", "Winston",
      ],
    },
  },
  batches: {
    1: [
      "Jefferson", "Baldwin", "Shelby", "Lee", "Limestone", "Marshall", "Elmore", "Autauga", "Barbour", "Bibb", "Blount",
      "Bullock", "Butler", "Chambers", "Cherokee", "Chilton", "Choctaw", "Clarke", "Clay", "Cleburne", "Coffee", "Colbert", "Conecuh",
    ],
    2: [
      "Mobile", "Montgomery", "Morgan", "Houston", "Lauderdale", "Cullman",
      "Coosa", "Covington", "Crenshaw", "Dale", "Dallas", "DeKalb", "Escambia", "Fayette", "Franklin", "Geneva", "Greene", "Hale", "Henry", "Jackson", "Lamar", "Lawrence",
    ],
    3: [
      "Madison", "Tuscaloosa", "Calhoun", "Etowah", "St. Clair", "Talladega",
      "Lowndes", "Macon", "Marengo", "Marion", "Monroe", "Perry", "Pickens", "Pike", "Randolph", "Russell", "Sumter", "Tallapoosa", "Walker", "Washington", "Wilcox", "Winston",
    ],
  },
};
