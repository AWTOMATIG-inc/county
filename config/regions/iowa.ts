import type { Region } from "./types";

/**
 * Drafted 2026-12-14 (Iowa 3.2M people, 2020 census, 99 counties).
 * Caps 300/100/60: large 300 (over 300k people: Polk only, about 490k), mid 100 (50k to 300k, 10 counties), small 60 (88).
 *   Charge limits: $1.88 / $0.63 / $0.50.
 * Batches: Polk in batch 1, mids round-robin by population, smalls alphabetical, for 33/33/33 counties.
 * Adair (first small) is the batch 1 test county.
 * All 99 "{county} County, Iowa, USA" lookups checked against OpenStreetMap: each resolves to the county
 * boundary (no consolidated city-counties), so no locationQueries are needed.
 * Populations are approximate and only set the order and the tier edges.
 */
export const IOWA: Region = {
  slug: "iowa",
  name: "Iowa",
  abbr: "IA",
  countyCount: 99,
  tiers: {
    large: {
      cap: 300,
      counties: ["Polk"],
    },
    mid: {
      cap: 100,
      // Largest first.
      counties: [
        "Linn", "Scott", "Johnson", "Black Hawk", "Woodbury", "Dallas", "Dubuque", "Story", "Pottawattamie", "Warren",
      ],
    },
    small: {
      cap: 60,
      counties: [
        "Adair", "Adams", "Allamakee", "Appanoose", "Audubon", "Benton", "Boone", "Bremer", "Buchanan", "Buena Vista",
        "Butler", "Calhoun", "Carroll", "Cass", "Cedar", "Cerro Gordo", "Cherokee", "Chickasaw", "Clarke", "Clay",
        "Clayton", "Clinton", "Crawford", "Davis", "Decatur", "Delaware", "Des Moines", "Dickinson", "Emmet", "Fayette",
        "Floyd", "Franklin", "Fremont", "Greene", "Grundy", "Guthrie", "Hamilton", "Hancock", "Hardin", "Harrison",
        "Henry", "Howard", "Humboldt", "Ida", "Iowa", "Jackson", "Jasper", "Jefferson", "Jones", "Keokuk",
        "Kossuth", "Lee", "Louisa", "Lucas", "Lyon", "Madison", "Mahaska", "Marion", "Marshall", "Mills",
        "Mitchell", "Monona", "Monroe", "Montgomery", "Muscatine", "O'Brien", "Osceola", "Page", "Palo Alto", "Plymouth",
        "Pocahontas", "Poweshiek", "Ringgold", "Sac", "Shelby", "Sioux", "Tama", "Taylor", "Union", "Van Buren",
        "Wapello", "Washington", "Wayne", "Webster", "Winnebago", "Winneshiek", "Worth", "Wright",
      ],
    },
  },
  batches: {
    1: [
      "Polk", "Linn", "Black Hawk", "Dubuque", "Warren", "Adair", "Adams", "Allamakee", "Appanoose", "Audubon",
      "Benton", "Boone", "Bremer", "Buchanan", "Buena Vista", "Butler", "Calhoun", "Carroll", "Cass", "Cedar",
      "Cerro Gordo", "Cherokee", "Chickasaw", "Clarke", "Clay", "Clayton", "Clinton", "Crawford", "Davis", "Decatur",
      "Delaware", "Des Moines", "Dickinson",
    ],
    2: [
      "Scott", "Woodbury", "Story", "Emmet", "Fayette", "Floyd", "Franklin", "Fremont", "Greene", "Grundy",
      "Guthrie", "Hamilton", "Hancock", "Hardin", "Harrison", "Henry", "Howard", "Humboldt", "Ida", "Iowa",
      "Jackson", "Jasper", "Jefferson", "Jones", "Keokuk", "Kossuth", "Lee", "Louisa", "Lucas", "Lyon",
      "Madison", "Mahaska", "Marion",
    ],
    3: [
      "Johnson", "Dallas", "Pottawattamie", "Marshall", "Mills", "Mitchell", "Monona", "Monroe", "Montgomery", "Muscatine",
      "O'Brien", "Osceola", "Page", "Palo Alto", "Plymouth", "Pocahontas", "Poweshiek", "Ringgold", "Sac", "Shelby",
      "Sioux", "Tama", "Taylor", "Union", "Van Buren", "Wapello", "Washington", "Wayne", "Webster", "Winnebago",
      "Winneshiek", "Worth", "Wright",
    ],
  },
};
