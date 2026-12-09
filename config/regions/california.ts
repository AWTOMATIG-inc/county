import type { Region } from "./types";

/**
 * Drafted 2026-12-09 (California 39.5M people, 2020 census, 58 counties).
 * Caps 600/300/60: large 600 (over 1.5M people: 8 counties), mid 300 (200k to 1.5M, 20 counties), small 60.
 *   Charge limits: $3.75 / $1.88 / $0.50.
 * Batches: large round-robin by population, mids round-robin by population, smalls alphabetical
 * (20/20/18 counties). Alpine (first small) is the batch 1 test county.
 * San Francisco uses a locationQueries override (OpenStreetMap otherwise returns a trail). The other 57 resolve to the county.
 * Populations are approximate, from memory, and only set the order and the tier edges.
 */
export const CALIFORNIA: Region = {
  slug: "california",
  name: "California",
  abbr: "CA",
  countyCount: 58,
  // OpenStreetMap reads "San Francisco County" as a trail. The city and county share one boundary.
  locationQueries: {
    "San Francisco": "San Francisco, California, USA",
  },
  tiers: {
    large: {
      cap: 600,
      counties: ["Los Angeles", "San Diego", "Orange", "Riverside", "San Bernardino", "Santa Clara", "Alameda", "Sacramento"],
    },
    mid: {
      cap: 300,
      // Largest first.
      counties: [
        "Contra Costa", "Fresno", "Kern", "San Francisco", "San Joaquin", "San Mateo", "Ventura", "Stanislaus",
        "Sonoma", "Tulare", "Solano", "Santa Barbara", "Monterey", "Placer", "San Luis Obispo", "Merced",
        "Santa Cruz", "Marin", "Yolo", "Butte",
      ],
    },
    small: {
      cap: 60,
      counties: [
        "Alpine", "Amador", "Calaveras", "Colusa", "Del Norte", "El Dorado", "Glenn", "Humboldt",
        "Imperial", "Inyo", "Kings", "Lake", "Lassen", "Madera", "Mariposa", "Mendocino",
        "Modoc", "Mono", "Napa", "Nevada", "Plumas", "San Benito", "Shasta", "Sierra",
        "Siskiyou", "Sutter", "Tehama", "Trinity", "Tuolumne", "Yuba",
      ],
    },
  },
  batches: {
    1: [
      "Los Angeles", "Riverside", "Alameda", "Contra Costa", "San Francisco", "Ventura", "Tulare", "Monterey", "Merced", "Yolo",
      "Alpine", "Amador", "Calaveras", "Colusa", "Del Norte", "El Dorado", "Glenn", "Humboldt", "Imperial", "Inyo",
    ],
    2: [
      "San Diego", "San Bernardino", "Sacramento", "Fresno", "San Joaquin", "Stanislaus", "Solano", "Placer", "Santa Cruz", "Butte",
      "Kings", "Lake", "Lassen", "Madera", "Mariposa", "Mendocino", "Modoc", "Mono", "Napa", "Nevada",
    ],
    3: [
      "Orange", "Santa Clara", "Kern", "San Mateo", "Sonoma", "Santa Barbara", "San Luis Obispo", "Marin", "Plumas", "San Benito",
      "Shasta", "Sierra", "Siskiyou", "Sutter", "Tehama", "Trinity", "Tuolumne", "Yuba",
    ],
  },
};
