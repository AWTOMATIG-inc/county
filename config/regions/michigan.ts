import type { Region } from "./types";

/**
 * Drafted 2026-12-01 (Michigan 10.1M people, 2020 census, 83 counties). Same caps as New York and Florida:
 *   large 400 (over 600k people: Wayne, Oakland, Macomb, Kent), mid 150 (100k to 600k, 16 counties), small 60.
 *   Charge limits: $2.50 / $0.94 / $0.50.
 * Batches: large round-robin by population (2/1/1), mids round-robin by population (6/5/5),
 * smalls alphabetical (20/21/22), for 28/27/28 counties. Alcona (first small) is the batch 1 test county.
 */
export const MICHIGAN: Region = {
  slug: "michigan",
  name: "Michigan",
  abbr: "MI",
  countyCount: 83,
  tiers: {
    large: {
      cap: 400,
      counties: ["Wayne", "Oakland", "Macomb", "Kent"],
    },
    mid: {
      cap: 150,
      // 2020 census, largest first.
      counties: [
        "Genesee", "Washtenaw", "Ottawa", "Ingham", "Kalamazoo", "Livingston", "Saginaw", "Muskegon", "St. Clair", "Jackson", "Monroe", "Berrien", "Calhoun", "Allegan", "Eaton", "Bay",
      ],
    },
    small: {
      cap: 60,
      counties: [
        "Alcona", "Alger", "Alpena", "Antrim", "Arenac", "Baraga", "Barry", "Benzie", "Branch", "Cass", "Charlevoix", "Cheboygan", "Chippewa", "Clare", "Clinton", "Crawford", "Delta", "Dickinson", "Emmet", "Gladwin", "Gogebic", "Grand Traverse", "Gratiot", "Hillsdale", "Houghton", "Huron", "Ionia", "Iosco", "Iron", "Isabella", "Kalkaska", "Keweenaw", "Lake", "Lapeer", "Leelanau", "Lenawee", "Luce", "Mackinac", "Manistee", "Marquette", "Mason", "Mecosta", "Menominee", "Midland", "Missaukee", "Montcalm", "Montmorency", "Newaygo", "Oceana", "Ogemaw", "Ontonagon", "Osceola", "Oscoda", "Otsego", "Presque Isle", "Roscommon", "St. Joseph", "Sanilac", "Schoolcraft", "Shiawassee", "Tuscola", "Van Buren", "Wexford",
      ],
    },
  },
  batches: {
    1: [
      "Wayne", "Kent",
      "Genesee", "Ingham", "Saginaw", "Jackson", "Calhoun", "Bay",
      "Alcona", "Alger", "Alpena", "Antrim", "Arenac", "Baraga", "Barry", "Benzie", "Branch", "Cass", "Charlevoix", "Cheboygan", "Chippewa", "Clare", "Clinton", "Crawford", "Delta", "Dickinson", "Emmet", "Gladwin",
    ],
    2: [
      "Oakland",
      "Washtenaw", "Kalamazoo", "Muskegon", "Monroe", "Allegan",
      "Gogebic", "Grand Traverse", "Gratiot", "Hillsdale", "Houghton", "Huron", "Ionia", "Iosco", "Iron", "Isabella", "Kalkaska", "Keweenaw", "Lake", "Lapeer", "Leelanau", "Lenawee", "Luce", "Mackinac", "Manistee", "Marquette", "Mason",
    ],
    3: [
      "Macomb",
      "Ottawa", "Livingston", "St. Clair", "Berrien", "Eaton",
      "Mecosta", "Menominee", "Midland", "Missaukee", "Montcalm", "Montmorency", "Newaygo", "Oceana", "Ogemaw", "Ontonagon", "Osceola", "Oscoda", "Otsego", "Presque Isle", "Roscommon", "St. Joseph", "Sanilac", "Schoolcraft", "Shiawassee", "Tuscola", "Van Buren", "Wexford",
    ],
  },
};
