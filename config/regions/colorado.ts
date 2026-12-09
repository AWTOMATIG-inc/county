import type { Region } from "./types";

/**
 * Drafted 2026-12-08 (Colorado 5.8M people, 2020 census, 64 counties). Caps as in New York, Florida
 * and Michigan: large 400 (over 500k people), mid 150 (150k to 500k), small 60.
 *   Charge limits: $2.50 / $0.94 / $0.50.
 * Batches: large and mid round-robin by population, smalls alphabetical (18/17/18), for 22/21/21 counties.
 * Broomfield (batch 1) is the test county, because it uses a locationQueries override.
 */
export const COLORADO: Region = {
  slug: "colorado",
  name: "Colorado",
  abbr: "CO",
  countyCount: 64,
  // OpenStreetMap reads "Denver County" and "Broomfield County" as a gas station and a building.
  locationQueries: {
    Denver: "Denver, Colorado, USA",
    Broomfield: "Broomfield, Colorado, USA",
  },
  tiers: {
    large: { cap: 400, counties: ["El Paso", "Denver", "Arapahoe", "Jefferson", "Adams"] },
    mid: { cap: 150, counties: ["Larimer", "Douglas", "Boulder", "Weld", "Pueblo", "Mesa"] },
    small: {
      cap: 60,
      counties: [
        "Alamosa", "Archuleta", "Baca", "Bent", "Broomfield", "Chaffee", "Cheyenne", "Clear Creek", "Conejos", "Costilla", "Crowley", "Custer", "Delta", "Dolores", "Eagle", "Elbert", "Fremont", "Garfield", "Gilpin", "Grand", "Gunnison", "Hinsdale", "Huerfano", "Jackson", "Kiowa", "Kit Carson", "Lake", "La Plata", "Las Animas", "Lincoln", "Logan", "Mineral", "Moffat", "Montezuma", "Montrose", "Morgan", "Otero", "Ouray", "Park", "Phillips", "Pitkin", "Prowers", "Rio Blanco", "Rio Grande", "Routt", "Saguache", "San Juan", "San Miguel", "Sedgwick", "Summit", "Teller", "Washington", "Yuma",
      ],
    },
  },
  batches: {
    1: [
      "El Paso", "Jefferson", "Larimer", "Weld",
      "Alamosa", "Archuleta", "Baca", "Bent", "Broomfield", "Chaffee", "Cheyenne", "Clear Creek", "Conejos", "Costilla", "Crowley", "Custer", "Delta", "Dolores", "Eagle", "Elbert", "Fremont", "Garfield",
    ],
    2: [
      "Denver", "Adams", "Douglas", "Pueblo",
      "Gilpin", "Grand", "Gunnison", "Hinsdale", "Huerfano", "Jackson", "Kiowa", "Kit Carson", "Lake", "La Plata", "Las Animas", "Lincoln", "Logan", "Mineral", "Moffat", "Montezuma", "Montrose",
    ],
    3: [
      "Arapahoe", "Boulder", "Mesa",
      "Morgan", "Otero", "Ouray", "Park", "Phillips", "Pitkin", "Prowers", "Rio Blanco", "Rio Grande", "Routt", "Saguache", "San Juan", "San Miguel", "Sedgwick", "Summit", "Teller", "Washington", "Yuma",
    ],
  },
};
