import type { Region } from "./types";

/**
 * Drafted 2026-12-18 (Texas 31.3M people, 254 counties). Populations are Census 2024 estimates.
 * Caps 700/250/60: large 700 (over 700k people, 12 counties), mid 250 (150k to 700k, 22 counties), small 60 (220).
 *   Charge limits: $4.38 / $1.56 / $0.50.
 * Batches: large and mids round-robin by population, smalls alphabetical, for 85/85/84 counties.
 * Anderson (first small) is the batch 1 test county.
 * All 254 "{county} County, Texas, USA" lookups checked against OpenStreetMap: each resolves to the county
 * boundary, so no locationQueries are needed.
 */
export const TEXAS: Region = {
  slug: "texas",
  name: "Texas",
  abbr: "TX",
  countyCount: 254,
  tiers: {
    large: {
      cap: 700,
      // Largest first.
      counties: [
        "Harris", "Dallas", "Tarrant", "Bexar", "Travis", "Collin", "Denton", "Fort Bend", "Hidalgo", "El Paso",
        "Montgomery", "Williamson",
      ],
    },
    mid: {
      cap: 250,
      // Largest first.
      counties: [
        "Cameron", "Brazoria", "Bell", "Galveston", "Nueces", "Lubbock", "Hays", "Webb", "McLennan", "Jefferson",
        "Brazos", "Smith", "Ellis", "Johnson", "Comal", "Kaufman", "Guadalupe", "Midland", "Parker", "Ector",
        "Randall", "Grayson",
      ],
    },
    small: {
      cap: 60,
      counties: [
        "Anderson", "Andrews", "Angelina", "Aransas", "Archer", "Armstrong", "Atascosa", "Austin", "Bailey", "Bandera",
        "Bastrop", "Baylor", "Bee", "Blanco", "Borden", "Bosque", "Bowie", "Brewster", "Briscoe", "Brooks",
        "Brown", "Burleson", "Burnet", "Caldwell", "Calhoun", "Callahan", "Camp", "Carson", "Cass", "Castro",
        "Chambers", "Cherokee", "Childress", "Clay", "Cochran", "Coke", "Coleman", "Collingsworth", "Colorado", "Comanche",
        "Concho", "Cooke", "Coryell", "Cottle", "Crane", "Crockett", "Crosby", "Culberson", "Dallam", "Dawson",
        "Deaf Smith", "Delta", "DeWitt", "Dickens", "Dimmit", "Donley", "Duval", "Eastland", "Edwards", "Erath",
        "Falls", "Fannin", "Fayette", "Fisher", "Floyd", "Foard", "Franklin", "Freestone", "Frio", "Gaines",
        "Garza", "Gillespie", "Glasscock", "Goliad", "Gonzales", "Gray", "Gregg", "Grimes", "Hale", "Hall",
        "Hamilton", "Hansford", "Hardeman", "Hardin", "Harrison", "Hartley", "Haskell", "Hemphill", "Henderson", "Hill",
        "Hockley", "Hood", "Hopkins", "Houston", "Howard", "Hudspeth", "Hunt", "Hutchinson", "Irion", "Jack",
        "Jackson", "Jasper", "Jeff Davis", "Jim Hogg", "Jim Wells", "Jones", "Karnes", "Kendall", "Kenedy", "Kent",
        "Kerr", "Kimble", "King", "Kinney", "Kleberg", "Knox", "La Salle", "Lamar", "Lamb", "Lampasas",
        "Lavaca", "Lee", "Leon", "Liberty", "Limestone", "Lipscomb", "Live Oak", "Llano", "Loving", "Lynn",
        "Madison", "Marion", "Martin", "Mason", "Matagorda", "Maverick", "McCulloch", "McMullen", "Medina", "Menard",
        "Milam", "Mills", "Mitchell", "Montague", "Moore", "Morris", "Motley", "Nacogdoches", "Navarro", "Newton",
        "Nolan", "Ochiltree", "Oldham", "Orange", "Palo Pinto", "Panola", "Parmer", "Pecos", "Polk", "Potter",
        "Presidio", "Rains", "Reagan", "Real", "Red River", "Reeves", "Refugio", "Roberts", "Robertson", "Rockwall",
        "Runnels", "Rusk", "Sabine", "San Augustine", "San Jacinto", "San Patricio", "San Saba", "Schleicher", "Scurry", "Shackelford",
        "Shelby", "Sherman", "Somervell", "Starr", "Stephens", "Sterling", "Stonewall", "Sutton", "Swisher", "Taylor",
        "Terrell", "Terry", "Throckmorton", "Titus", "Tom Green", "Trinity", "Tyler", "Upshur", "Upton", "Uvalde",
        "Val Verde", "Van Zandt", "Victoria", "Walker", "Waller", "Ward", "Washington", "Wharton", "Wheeler", "Wichita",
        "Wilbarger", "Willacy", "Wilson", "Winkler", "Wise", "Wood", "Yoakum", "Young", "Zapata", "Zavala",
      ],
    },
  },
  batches: {
    1: [
      "Harris", "Bexar", "Denton", "El Paso", "Cameron", "Galveston", "Hays", "Jefferson", "Ellis", "Kaufman",
      "Parker", "Grayson", "Anderson", "Andrews", "Angelina", "Aransas", "Archer", "Armstrong", "Atascosa", "Austin",
      "Bailey", "Bandera", "Bastrop", "Baylor", "Bee", "Blanco", "Borden", "Bosque", "Bowie", "Brewster",
      "Briscoe", "Brooks", "Brown", "Burleson", "Burnet", "Caldwell", "Calhoun", "Callahan", "Camp", "Carson",
      "Cass", "Castro", "Chambers", "Cherokee", "Childress", "Clay", "Cochran", "Coke", "Coleman", "Collingsworth",
      "Colorado", "Comanche", "Concho", "Cooke", "Coryell", "Cottle", "Crane", "Crockett", "Crosby", "Culberson",
      "Dallam", "Dawson", "Deaf Smith", "Delta", "DeWitt", "Dickens", "Dimmit", "Donley", "Duval", "Eastland",
      "Edwards", "Erath", "Falls", "Fannin", "Fayette", "Fisher", "Floyd", "Foard", "Franklin", "Freestone",
      "Frio", "Gaines", "Garza", "Gillespie", "Glasscock",
    ],
    2: [
      "Dallas", "Travis", "Fort Bend", "Montgomery", "Brazoria", "Nueces", "Webb", "Brazos", "Johnson", "Guadalupe",
      "Ector", "Goliad", "Gonzales", "Gray", "Gregg", "Grimes", "Hale", "Hall", "Hamilton", "Hansford",
      "Hardeman", "Hardin", "Harrison", "Hartley", "Haskell", "Hemphill", "Henderson", "Hill", "Hockley", "Hood",
      "Hopkins", "Houston", "Howard", "Hudspeth", "Hunt", "Hutchinson", "Irion", "Jack", "Jackson", "Jasper",
      "Jeff Davis", "Jim Hogg", "Jim Wells", "Jones", "Karnes", "Kendall", "Kenedy", "Kent", "Kerr", "Kimble",
      "King", "Kinney", "Kleberg", "Knox", "La Salle", "Lamar", "Lamb", "Lampasas", "Lavaca", "Lee",
      "Leon", "Liberty", "Limestone", "Lipscomb", "Live Oak", "Llano", "Loving", "Lynn", "Madison", "Marion",
      "Martin", "Mason", "Matagorda", "Maverick", "McCulloch", "McMullen", "Medina", "Menard", "Milam", "Mills",
      "Mitchell", "Montague", "Moore", "Morris", "Motley",
    ],
    3: [
      "Tarrant", "Collin", "Hidalgo", "Williamson", "Bell", "Lubbock", "McLennan", "Smith", "Comal", "Midland",
      "Randall", "Nacogdoches", "Navarro", "Newton", "Nolan", "Ochiltree", "Oldham", "Orange", "Palo Pinto", "Panola",
      "Parmer", "Pecos", "Polk", "Potter", "Presidio", "Rains", "Reagan", "Real", "Red River", "Reeves",
      "Refugio", "Roberts", "Robertson", "Rockwall", "Runnels", "Rusk", "Sabine", "San Augustine", "San Jacinto", "San Patricio",
      "San Saba", "Schleicher", "Scurry", "Shackelford", "Shelby", "Sherman", "Somervell", "Starr", "Stephens", "Sterling",
      "Stonewall", "Sutton", "Swisher", "Taylor", "Terrell", "Terry", "Throckmorton", "Titus", "Tom Green", "Trinity",
      "Tyler", "Upshur", "Upton", "Uvalde", "Val Verde", "Van Zandt", "Victoria", "Walker", "Waller", "Ward",
      "Washington", "Wharton", "Wheeler", "Wichita", "Wilbarger", "Willacy", "Wilson", "Winkler", "Wise", "Wood",
      "Yoakum", "Young", "Zapata", "Zavala",
    ],
  },
};
