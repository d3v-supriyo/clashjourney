
const HOME_HALLS = [
    "th1",
    "th2",
    "th3",
    "th4",
    "th5",
    "th6",
    "th7",
    "th8",
    "th9",
    "th10",
    "th11",
    "th12",
    "th13",
    "th14",
    "th15",
    "th16",
    "th17",
    "th18",
    "th19",
];

const BUILDER_HALLS = ["bh5", "bh6", "bh7", "bh8", "bh9", "bh10"];

const HOME_HERO_LEVELS = {
    "Barbarian King": [null, null, null, 1, 1, 1, 10, 20, 30, 40, 50, 65, 75, 85, 90, 95, 100, 110, 115],
    "Archer Queen": [null, null, null, null, null, null, null, 10, 30, 40, 50, 65, 75, 85, 90, 95, 100, 110, 115],
    "Minion Prince": [null, null, null, null, null, null, null, null, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 100],
    "Grand Warden": [null, null, null, null, null, null, null, null, null, null, 20, 40, 50, 60, 65, 70, 75, 85, 90],
    "Royal Champion": [null, null, null, null, null, null, null, null, null, null, null, null, 25, 30, 40, 45, 50, 55, 60],
    "Dragon Duke": [null, null, null, null, null, null, null, null, null, null, null, null, null, null, 10, 15, 20, 25, 30],
};

const BUILDER_HERO_LEVELS = {
    "Battle Machine": [5, 10, 20, 25, 30, 35],
    "Battle Copter": [null, null, null, 25, 30, 35],
};
const TROOPS_LEVELS = {
    "Barbarian": [1, 1, 2, 2, 3, 3, 4, 5, 6, 7, 8, 9, 9, 10, 11, 12, 12, 13, 14],
    "Archer": [1, 1, 2, 2, 3, 3, 4, 5, 6, 7, 8, 9, 9, 10, 11, 12, 12, 13, 14],
    "Giant": [],
    "Goblin": [],
    "Wall Breaker": [],
    "Balloon": [],
    "Wizard": [],
    "Healer": [],
    "Dragon": [],
    "P.E.K.K.A": [],
    "Baby Dragon": [],
    "Miner": [],
    "Electro Dragon": [],
    "Yeti": [],
    "Dragon Rider": [],
    "Electro Titan": [],
    "Root Rider": [],
    "Thrower": [],
    "Meteor Golem": [],
    "Minion": [],
    "Hog Rider": [],
    "Valkyrie": [],
    "Golem": [],
    "Witch": [],
    "Lava Hound": [],
    "Bowler": [],
    "Ice Golem": [],
    "Headhunter": [],
    "Apprentice Warden": [],
    "Druid": [],
    "Furnace": [],
    "Super Barbarian": [],
    "Super Archer": [],
    "Super Giant": [],
    "Sneaky Goblin": [],
    "Super Wall Breaker": [],
    "Rocket Balloon": [],
    "Super Wizard": [],
    "Super Dragon": [],
    "Inferno Dragon": [],
    "Super Miner": [],
    "Super Yeti": [],
    "Super Minion": [],
    "Super Hog Rider": [],
    "Super Valkyrie": [],
    "Super Witch": [],
    "Ice Hound": [],
    "Super Bowler": [],
    "Siege Machines": [],
    "Wall Wrecker": [],
    "Battle Blimp": [],
    "Stone Slammer": [],
    "Siege Barracks": [],
    "Log Launcher": [],
    "Flame Flinger": [],
    "Battle Drill": [],
    "Troop Launcher": [],
    "Raged Barbarian": [],
    "Sneaky Archer": [],
    "Boxer Giant": [],
    "Beta Minion": [],
    "Bomber": [],
    "Baby Dragon": [],
    "Cannon Cart": [],
    "Night Witch": [],
    "Drop Ship": [],
    "Power P.E.K.K.A": [],
    "Hog Glider": [],
    "Electrofire Wizard": [],
}

function createHeroesByHall(halls, heroLevels) {
    return Object.fromEntries(
        halls.map((hall, hallIndex) => [
            hall,
            Object.fromEntries(
                Object.entries(heroLevels)
                    .filter(([, levels]) => levels[hallIndex] !== null)
                    .map(([name, levels]) => [name, String(levels[hallIndex])])
            ),
        ])
    );
}

const HEROES = {
    ...createHeroesByHall(HOME_HALLS, HOME_HERO_LEVELS),
    ...createHeroesByHall(BUILDER_HALLS, BUILDER_HERO_LEVELS),
};
const ARMY_LEVELS = {
    heroes: HEROES,
    troops: {},
};

export default ARMY_LEVELS;
