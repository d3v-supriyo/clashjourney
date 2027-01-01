const HOME_HALLS = [
    "th1", "th2", "th3", "th4", "th5", "th6", "th7", "th8", "th9",
    "th10", "th11", "th12", "th13", "th14", "th15", "th16", "th17", "th18", "th19",
];

const BUILDER_HALLS = ["bh1", "bh2", "bh3", "bh4", "bh5", "bh6", "bh7", "bh8", "bh9", "bh10"];

const HOME_HERO_LEVELS = {
    "Barbarian King": [null, null, null, 1, 1, 1, 10, 20, 30, 40, 50, 65, 75, 85, 90, 95, 100, 110, 115],
    "Archer Queen": [null, null, null, null, null, null, null, 10, 30, 40, 50, 65, 75, 85, 90, 95, 100, 110, 115],
    "Minion Prince": [null, null, null, null, null, null, null, null, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 100],
    "Grand Warden": [null, null, null, null, null, null, null, null, null, null, 20, 40, 50, 60, 65, 70, 75, 85, 90],
    "Royal Champion": [null, null, null, null, null, null, null, null, null, null, null, null, 25, 30, 40, 45, 50, 55, 60],
    "Dragon Duke": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, 10, 15, 20, 25, 30],
};

const BUILDER_HERO_LEVELS = {
    "Battle Machine": [null, null, null, null, null, 5, 10, 20, 25, 30, 35],
    "Battle Copter": [null, null, null, null, null, null, null, null, 25, 30, 35],
};

const HOME_TROOP_LEVELS = {
    // Elixir Troops
    "Barbarian": [1, 1, 2, 2, 3, 3, 4, 5, 6, 7, 8, 9, 9, 10, 11, 12, 12, 13, 14],
    "Archer": [1, 1, 2, 2, 3, 3, 4, 5, 6, 7, 8, 9, 9, 10, 11, 12, 13, 14, 15],
    "Giant": [0, 1, 1, 2, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 12, 13, 14, 15],
    "Goblin": [0, 1, 2, 2, 3, 3, 4, 5, 6, 7, 7, 8, 8, 8, 9, 9, 9, 10, 11],
    "Wall Breaker": [0, 0, 1, 2, 2, 3, 4, 5, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    "Balloon": [0, 0, 0, 2, 2, 3, 4, 5, 6, 6, 7, 8, 9, 10, 10, 11, 12, 13, 14],
    "Wizard": [0, 0, 0, 0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 12, 13, 14, 15],
    "Healer": [0, 0, 0, 0, 0, 1, 2, 3, 4, 4, 5, 5, 6, 7, 8, 9, 10, 11, 12],
    "Dragon": [0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
    "P.E.K.K.A": [0, 0, 0, 0, 0, 0, 0, 3, 4, 6, 7, 8, 9, 9, 10, 11, 12, 13, 14],
    "Baby Dragon": [0, 0, 0, 0, 0, 0, 0, 0, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    "Miner": [0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    "Electro Dragon": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    "Yeti": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 6, 7, 8, 9],
    "Dragon Rider": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 3, 4, 5, 6, 7],
    "Electro Titan": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 4, 5, 6],
    "Root Rider": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 3, 4, 5],
    "Thrower": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 5],
    "Meteor Golem": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4],

    // Dark Elixir Troops
    "Minion": [0, 0, 0, 0, 0, 0, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    "Hog Rider": [0, 0, 0, 0, 0, 0, 2, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16],
    "Valkyrie": [0, 0, 0, 0, 0, 0, 0, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12, 13],
    "Golem": [0, 0, 0, 0, 0, 0, 0, 2, 4, 5, 7, 9, 10, 11, 12, 13, 14, 15, 16],
    "Witch": [0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 5, 5, 6, 7, 7, 8, 9],
    "Lava Hound": [0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 6, 6, 6, 7, 7, 8, 9],
    "Bowler": [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    "Ice Golem": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 5, 5, 6, 7, 8, 9, 9, 9],
    "Headhunter": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 3, 3, 3, 3, 4, 5],
    "Apprentice Warden": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 4, 4, 4, 4],
    "Druid": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 6, 7],
    "Furnace": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 4, 4],

    // Siege Machines
    "Wall Wrecker": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 4, 4, 5, 5, 5, 6, 6],
    "Battle Blimp": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 4, 4, 5, 5, 5, 6, 6],
    "Stone Slammer": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 4, 4, 5, 5, 5, 6, 6],
    "Siege Barracks": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 5, 5, 6, 6],
    "Log Launcher": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 5, 5, 6, 6],
    "Flame Flinger": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 5, 5, 5, 6],
    "Battle Drill": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 5, 6, 6],
    "Troop Launcher": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 4, 4, 4],
};

const SUPER_TROOP_BASE_MAP = {
    "Super Barbarian": "Barbarian",
    "Super Archer": "Archer",
    "Super Giant": "Giant",
    "Sneaky Goblin": "Goblin",
    "Super Wall Breaker": "Wall Breaker",
    "Rocket Balloon": "Balloon",
    "Super Wizard": "Wizard",
    "Super Dragon": "Dragon",
    "Inferno Dragon": "Baby Dragon",
    "Super Miner": "Miner",
    "Super Yeti": "Yeti",
    "Super Minion": "Minion",
    "Super Hog Rider": "Hog Rider",
    "Super Valkyrie": "Valkyrie",
    "Super Witch": "Witch",
    "Ice Hound": "Lava Hound",
    "Super Bowler": "Bowler",
};

const BUILDER_TROOP_LEVELS = {
    "Raged Barbarian": [1, 4, 6, 8, 10, 12, 14, 16, 18, 20],
    "Sneaky Archer": [0, 4, 6, 8, 10, 12, 14, 16, 18, 20],
    "Boxer Giant": [0, 0, 6, 8, 10, 12, 14, 16, 18, 20],
    "Beta Minion": [0, 0, 6, 8, 10, 12, 14, 16, 18, 20],
    "Bomber": [0, 0, 0, 8, 10, 12, 14, 16, 18, 20],
    "Builder Baby Dragon": [0, 0, 0, 8, 10, 12, 14, 16, 18, 20],
    "Cannon Cart": [0, 0, 0, 0, 10, 12, 14, 16, 18, 20],
    "Night Witch": [0, 0, 0, 0, 0, 12, 14, 16, 18, 20],
    "Drop Ship": [0, 0, 0, 0, 0, 0, 14, 16, 18, 20],
    "Power P.E.K.K.A": [0, 0, 0, 0, 0, 0, 0, 16, 18, 20],
    "Hog Glider": [0, 0, 0, 0, 0, 0, 0, 0, 18, 20],
    "Electrofire Wizard": [0, 0, 0, 0, 0, 0, 0, 0, 0, 20],
};
const SPELL_LEVELS = {
    // Elixir Spells
    "Lightning Spell": [0, 0, 0, 0, 4, 4, 4, 5, 6, 7, 8, 9, 9, 9, 10, 11, 12, 13, 14],
    "Healing Spell": [0, 0, 0, 0, 0, 3, 4, 5, 6, 7, 7, 7, 8, 8, 9, 10, 11, 12, 13],
    "Rage Spell": [0, 0, 0, 0, 0, 0, 4, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 7, 7],
    "Jump Spell": [0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 3, 3, 4, 4, 5, 5, 5, 5, 5],
    "Freeze Spell": [0, 0, 0, 0, 0, 0, 0, 0, 2, 5, 6, 7, 7, 7, 7, 7, 7, 8, 8],
    "Clone Spell": [0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 5, 5, 6, 7, 8, 8, 8, 9, 9],
    "Invisibility Spell": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 4, 4, 4, 4, 4, 4],
    "Recall Spell": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 6, 7, 7],
    "Revive Spell": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 5],
    "Totem Spell": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 5],
    "Heroic Spell": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4],

    // Dark Elixir Spells
    "Poison Spell": [0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    "Earthquake Spell": [0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 5, 5, 6, 6, 7, 7, 8, 8],
    "Haste Spell": [0, 0, 0, 0, 0, 0, 0, 0, 2, 4, 5, 5, 5, 5, 5, 5, 6, 7, 8],
    "Skeleton Spell": [0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 4, 6, 7, 7, 8, 8, 8, 8, 8],
    "Bat Spell": [0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 4, 5, 5, 5, 6, 6, 7, 8, 9],
    "Overgrowth Spell": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 3, 3, 3, 4, 5, 5],
    "Ice Block Spell": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 6, 6],
    "Angry Spell": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 4],
};

function createLevelsByHall(halls, levelsByUnit) {
    return Object.fromEntries(
        halls.map((hall, hallIndex) => [
            hall,
            Object.fromEntries(
                Object.entries(levelsByUnit)
                    .filter(([, levels]) => levels[hallIndex] !== undefined && levels[hallIndex] !== null)
                    .map(([name, levels]) => [name, String(levels[hallIndex])])
            ),
        ])
    );
}

function createHeroesByHall(halls, heroLevels) {
    return createLevelsByHall(halls, heroLevels);
}

const HEROES = {
    ...createHeroesByHall(HOME_HALLS, HOME_HERO_LEVELS),
    ...createHeroesByHall(BUILDER_HALLS, BUILDER_HERO_LEVELS),
};

const TROOPS = {
    ...createLevelsByHall(HOME_HALLS, HOME_TROOP_LEVELS),
    ...createLevelsByHall(BUILDER_HALLS, BUILDER_TROOP_LEVELS),
};

const SPELLS = createLevelsByHall(HOME_HALLS, SPELL_LEVELS);

const ARMY_LEVELS = {
    heroes: HEROES,
    troops: TROOPS,
    spells: SPELLS,
    superTroopBaseMap: SUPER_TROOP_BASE_MAP,
};

export default ARMY_LEVELS;