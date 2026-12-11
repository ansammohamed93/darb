const BASE = import.meta.env.BASE_URL;
export const photo = (path) => `${BASE}${path}`;

// الهيرو: البرواز بيفتح على تلات وجهات مع السكرول.
export const HERO_SHOTS = ["img/desert-hero.jpg", "img/pyramids-camels.jpg", "img/diver.jpg"].map(photo);

export const SCENES = {
  pyramids: photo("img/pyramids-camels.jpg"),
  sphinx: photo("img/sphinx.jpg"),
  desert: photo("img/desert-road.jpg"),
  desertHero: photo("img/desert-hero.jpg"),
  dunes: photo("img/dunes.jpg"),
  diving: photo("img/diver.jpg"),
  beach: photo("img/beach-palm.jpg"),
  sunset: photo("img/pyramids-camels.jpg"),
  istanbul: photo("img/istanbul.jpg"),
  cappadocia: photo("img/balloons.jpg"),
  karnak: photo("img/karnak.jpg"),
  nile: photo("img/aswan.jpg"),
  venice: photo("img/venice.jpg"),
  pool: photo("img/pool.jpg"),
  traveler: photo("img/traveler.jpg"),
  hikers: photo("img/taj.jpg"),
  lake: photo("img/lake.jpg"),
  van: photo("img/van.jpg"),
  monument: photo("img/monument.jpg"),
  window: photo("img/window.jpg"),
};

// صور الرحلات، ومفتاحها الآي دي.
export const TRIP_PHOTOS = {
  siwa: "img/desert-hero.jpg",
  "luxor-aswan": "img/karnak.jpg",
  dahab: "img/diver.jpg",
  matrouh: "img/beach-palm.jpg",
  istanbul: "img/istanbul.jpg",
  cappadocia: "img/balloons.jpg",
};

export const tripPhoto = (id) => photo(TRIP_PHOTOS[id] || "img/desert-road.jpg");
