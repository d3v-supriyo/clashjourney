// Module-level constants: created once, not on every render.
// Sets give O(1) lookups.

export const SQUAD_NAMES = new Set([
  "Barch Squad",
  "Giant Wizard Squad",
  "Wall Breaker Squad",
  "Minion Squad",
  "Balloon Squad",
  "Golem Witch Squad",
  "Hog Rider Squad",
  "Miner Squad",
  "Healer Squad",
  "P.E.K.K.A Titan Squad",
]);

export const SUPER_TROOP_NAMES = new Set([
  "Super Barbarian",
  "Super Archer",
  "Super Giant",
  "Sneaky Goblin",
  "Super Wall Breaker",
  "Rocket Balloon",
  "Super Wizard",
  "Super Dragon",
  "Inferno Dragon",
  "Super Miner",
  "Super Yeti",
  "Super Minion",
  "Super Hog Rider",
  "Super Valkyrie",
  "Super Witch",
  "Ice Hound",
  "Super Bowler",
]);

export const SIEGE_MACHINE_NAMES = new Set([
  "Wall Wrecker",
  "Battle Blimp",
  "Stone Slammer",
  "Siege Barracks",
  "Log Launcher",
  "Flame Flinger",
  "Battle Drill",
  "Troop Launcher",
  "Sky Wagon",
]);

export const PET_NAMES = new Set([
  "L.A.S.S.I",
  "Mighty Yak",
  "Electro Owl",
  "Unicorn",
  "Phoenix",
  "Poison Lizard",
  "Diggy",
  "Frosty",
  "Spirit Fox",
  "Angry Jelly",
  "Sneezy",
]);

export const HERO_THEMES = {
  "Barbarian King": {
    header: "bg-linear-to-b from-[#B91C3B] via-[#9E122D] to-[#7D0A20]",
    bannerRim: "bg-[#E11D48]",
    glow: "shadow-red-950/40",
  },
  "Archer Queen": {
    header: "bg-linear-to-b from-green-600 to-green-900",
    bannerRim: "bg-green-400",
    glow: "shadow-green-950/40",
  },
  "Minion Prince": {
    header: "bg-linear-to-b from-purple-600 to-purple-950",
    bannerRim: "bg-purple-400",
    glow: "shadow-purple-950/40",
  },
  "Grand Warden": {
    header: "bg-linear-to-b from-fuchsia-600 to-purple-900",
    bannerRim: "bg-fuchsia-400",
    glow: "shadow-purple-950/40",
  },
  "Royal Champion": {
    header: "bg-linear-to-b from-blue-600 to-blue-950",
    bannerRim: "bg-blue-400",
    glow: "shadow-blue-950/40",
  },
};

export const DEFAULT_HERO_THEME = {
  header: "bg-linear-to-b from-amber-500 to-amber-800",
  bannerRim: "bg-amber-400",
  glow: "shadow-amber-950/40",
};

export const ROLE_LABELS = {
  member: "Member",
  admin: "Elder",
  coLeader: "Co-leader",
  leader: "Leader",
};

// Friendly messages instead of leaking raw API error text.
export const ERROR_MESSAGES = {
  400: "That doesn't look like a valid player tag.",
  403: "The game API refused the request. Please try again later.",
  404: "Player not found. Double-check the tag and try again.",
  429: "Too many requests. Please wait a moment and try again.",
  500: "Something went wrong on our side. Please try again.",
  503: "The game API is under maintenance. Please try again later.",
};

// Same as ERROR_MESSAGES, but with a clan-specific "not found".
export const CLAN_ERROR_MESSAGES = {
  ...ERROR_MESSAGES,
  400: "That doesn't look like a valid clan tag or search.",
  404: "Clan not found. Double-check the tag and try again.",
};

export const WAR_FREQUENCY_LABELS = {
  always: "Always",
  moreThanOncePerWeek: "More than once a week",
  oncePerWeek: "Once a week",
  lessThanOncePerWeek: "Less than once a week",
  never: "Never",
  unknown: "Unknown",
};
