import type { Region } from "./types";

/**
 * Drafted 2026-12-09 (Kentucky 4.5M people, 2020 census, 120 counties).
 * Caps 250/100/60: large 250 (over 300k people: Jefferson, Fayette), mid 100 (50k to 300k, 16 counties), small 60.
 *   Charge limits: $1.56 / $0.63 / $0.50.
 * Batches: large round-robin by population, mids round-robin by population, smalls alphabetical
 * (41/40/39 counties). Adair (first small) is the batch 1 test county.
 * Populations are approximate, from memory, and only set the order and the tier edges.
 */
export const KENTUCKY: Region = {
  slug: "kentucky",
  name: "Kentucky",
  abbr: "KY",
  countyCount: 120,
  tiers: {
    large: {
      cap: 250,
      counties: ["Jefferson", "Fayette"],
    },
    mid: {
      cap: 100,
      // Largest first.
      counties: [
        "Kenton", "Boone", "Warren", "Hardin", "Daviess", "Campbell", "Madison", "Bullitt",
        "Christian", "Oldham", "McCracken", "Pulaski", "Laurel", "Scott", "Jessamine", "Franklin",
      ],
    },
    small: {
      cap: 60,
      counties: [
        "Adair", "Allen", "Anderson", "Ballard", "Barren", "Bath", "Bell", "Bourbon",
        "Boyd", "Boyle", "Bracken", "Breathitt", "Breckinridge", "Butler", "Caldwell", "Calloway",
        "Carlisle", "Carroll", "Carter", "Casey", "Clark", "Clay", "Clinton", "Crittenden",
        "Cumberland", "Edmonson", "Elliott", "Estill", "Fleming", "Floyd", "Fulton", "Gallatin",
        "Garrard", "Grant", "Graves", "Grayson", "Green", "Greenup", "Hancock", "Harlan",
        "Harrison", "Hart", "Henderson", "Henry", "Hickman", "Hopkins", "Jackson", "Johnson",
        "Knott", "Knox", "Larue", "Lawrence", "Lee", "Leslie", "Letcher", "Lewis",
        "Lincoln", "Livingston", "Logan", "Lyon", "Magoffin", "Marion", "Marshall", "Martin",
        "Mason", "McCreary", "McLean", "Meade", "Menifee", "Mercer", "Metcalfe", "Monroe",
        "Montgomery", "Morgan", "Muhlenberg", "Nelson", "Nicholas", "Ohio", "Owen", "Owsley",
        "Pendleton", "Perry", "Pike", "Powell", "Robertson", "Rockcastle", "Rowan", "Russell",
        "Shelby", "Simpson", "Spencer", "Taylor", "Todd", "Trigg", "Trimble", "Union",
        "Washington", "Wayne", "Webster", "Whitley", "Wolfe", "Woodford",
      ],
    },
  },
  batches: {
    1: [
      "Jefferson", "Kenton", "Hardin", "Madison", "Oldham", "Laurel", "Franklin", "Adair", "Allen", "Anderson",
      "Ballard", "Barren", "Bath", "Bell", "Bourbon", "Boyd", "Boyle", "Bracken", "Breathitt", "Breckinridge",
      "Butler", "Caldwell", "Calloway", "Carlisle", "Carroll", "Carter", "Casey", "Clark", "Clay", "Clinton",
      "Crittenden", "Cumberland", "Edmonson", "Elliott", "Estill", "Fleming", "Floyd", "Fulton", "Gallatin", "Garrard",
      "Grant",
    ],
    2: [
      "Fayette", "Boone", "Daviess", "Bullitt", "McCracken", "Scott", "Graves", "Grayson", "Green", "Greenup",
      "Hancock", "Harlan", "Harrison", "Hart", "Henderson", "Henry", "Hickman", "Hopkins", "Jackson", "Johnson",
      "Knott", "Knox", "Larue", "Lawrence", "Lee", "Leslie", "Letcher", "Lewis", "Lincoln", "Livingston",
      "Logan", "Lyon", "Magoffin", "Marion", "Marshall", "Martin", "Mason", "McCreary", "McLean", "Meade",
    ],
    3: [
      "Warren", "Campbell", "Christian", "Pulaski", "Jessamine", "Menifee", "Mercer", "Metcalfe", "Monroe", "Montgomery",
      "Morgan", "Muhlenberg", "Nelson", "Nicholas", "Ohio", "Owen", "Owsley", "Pendleton", "Perry", "Pike",
      "Powell", "Robertson", "Rockcastle", "Rowan", "Russell", "Shelby", "Simpson", "Spencer", "Taylor", "Todd",
      "Trigg", "Trimble", "Union", "Washington", "Wayne", "Webster", "Whitley", "Wolfe", "Woodford",
    ],
  },
};
