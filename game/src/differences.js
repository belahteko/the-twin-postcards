// The ten hidden differences of each postcard.
// Coordinates are in panel space (590 x 556) and are the exact centres the
// scene painters use for the changed detail, so a click hotspot always sits
// on the thing that actually changed. `r` is the forgiving click radius.

export const SCENE_DIFFERENCES = {
  harbor: [
    { id: "moon", x: 512, y: 64, r: 40, label: "The moon changed phase" },
    { id: "lighthouse-band", x: 92, y: 216, r: 38, label: "A lighthouse stripe changed colour" },
    { id: "clock", x: 492, y: 196, r: 38, label: "The clock tower tells another time" },
    { id: "gull", x: 296, y: 92, r: 38, label: "One gull flew away" },
    { id: "sail", x: 222, y: 392, r: 44, label: "The big sail changed colour" },
    { id: "window", x: 355, y: 290, r: 34, label: "A harbour window went dark" },
    { id: "flag", x: 138, y: 330, r: 36, label: "The little boat's flag changed" },
    { id: "cat-bell", x: 434, y: 486, r: 40, label: "The pier cat lost its bell" },
    { id: "crates", x: 532, y: 478, r: 44, label: "A crate went missing" },
    { id: "lantern", x: 58, y: 452, r: 38, label: "The pier lantern went out" },
  ],
  market: [
    { id: "sign", x: 108, y: 150, r: 40, label: "The stall sign changed its emblem" },
    { id: "lantern-colour", x: 470, y: 96, r: 40, label: "A lantern changed colour" },
    { id: "fruit", x: 218, y: 338, r: 46, label: "Oranges became apples" },
    { id: "jars", x: 536, y: 322, r: 42, label: "One spice jar vanished" },
    { id: "awning", x: 400, y: 216, r: 46, label: "An awning stripe changed colour" },
    { id: "fish", x: 348, y: 292, r: 40, label: "A hanging fish is missing" },
    { id: "basket", x: 96, y: 470, r: 42, label: "The flower basket emptied" },
    { id: "cat-eyes", x: 540, y: 480, r: 40, label: "The market cat fell asleep" },
    { id: "bunting", x: 250, y: 136, r: 38, label: "A bunting flag changed colour" },
    { id: "teapot", x: 322, y: 430, r: 40, label: "The teapot changed colour" },
  ],
  observatory: [
    { id: "constellation", x: 128, y: 92, r: 42, label: "A constellation star went out" },
    { id: "saturn", x: 492, y: 110, r: 42, label: "Saturn lost its ring" },
    { id: "owl", x: 540, y: 252, r: 40, label: "The owl closed its eyes" },
    { id: "book", x: 96, y: 368, r: 38, label: "One book spine changed colour" },
    { id: "flowers", x: 196, y: 452, r: 44, label: "The plant grew fewer flowers" },
    { id: "telescope", x: 356, y: 300, r: 48, label: "The telescope band changed colour" },
    { id: "candle", x: 460, y: 408, r: 38, label: "A candle went out" },
    { id: "globe", x: 286, y: 452, r: 44, label: "The globe's continent changed" },
    { id: "mug", x: 140, y: 500, r: 38, label: "The mug changed colour" },
    { id: "clock-owl", x: 420, y: 168, r: 38, label: "The wall clock changed time" },
  ],
};

export const SCENE_META = [
  {
    key: "harbor",
    name: "Postcard 1 · Harbour at Dusk",
    short: "Harbour at Dusk",
    seconds: 180,
    hints: 3,
    blurb: "Lighthouse, clock tower and one bell-less cat.",
  },
  {
    key: "market",
    name: "Postcard 2 · The Night Market",
    short: "The Night Market",
    seconds: 165,
    hints: 3,
    blurb: "Lanterns, spice jars and a sleepy cat.",
  },
  {
    key: "observatory",
    name: "Postcard 3 · Observatory Library",
    short: "Observatory Library",
    seconds: 150,
    hints: 2,
    blurb: "Telescope, owl and a missing star.",
  },
];
