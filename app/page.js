"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
// Reusable section wrapper

function Section({
  title,
  description,
  children,
  className = ""
}) {
  return (
    <section className={`
      overflow-hidden rounded-2xl
      border border-amber-400/20
      bg-linear-to-br from-[#293244] to-[#1D2432]
      shadow-lg shadow-black/20
      ${className}
    `}>
      <div className="border-b border-amber-400/20 bg-black/10 px-5 py-4">
        <h2 className="text-lg font-black tracking-wide text-amber-400">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-xs text-slate-400">
            {description}
          </p>
        )}
      </div>

      <div className="p-4 sm:p-6">
        {children}
      </div>
    </section>
  );
}
// Reusable stat card
function Stat({ label, value }) {
  return (
    <div className="
      rounded-xl border border-white/5
      bg-[#323C50] p-4
      transition duration-200
      hover:border-amber-400/40
      hover:bg-[#39465C]
    ">
      <p className="text-xs font-semibold uppercase
                    tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-2 text-xl font-black
                    text-amber-400 sm:text-2xl">
        {(value ?? 0).toLocaleString()}
      </p>
    </div>
  );
}

// Hero Card
function HeroCard({ hero, maxLevel }) {
  const themes = {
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

  const theme = themes[hero.name] || {
    header: "bg-linear-to-b from-amber-500 to-amber-800",
    bannerRim: "bg-amber-400",
    glow: "shadow-amber-950/40",
  };

  const isMaxed = hero.level >= maxLevel;
  const progress =
    maxLevel > 0 ? Math.min(100, (hero.level / maxLevel) * 100) : 0;

  const bannerClip = "polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%)";

  return (
    <div
      className={` mx-auto
        group relative flex aspect-9/16 w-full max-w-65 flex-col
        overflow-hidden rounded-2xl
        border-[3px] border-[#1A120B]
        bg-linear-to-b from-[#6C5440] via-[#594331] to-[#3B2B1E]
        shadow-xl ${theme.glow}
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-2xl
      `}
    >
      {/* Subtle background pattern */}
      <div
        className="
          pointer-events-none absolute inset-0 opacity-10
          bg-[radial-gradient(circle_at_center,#ffffff_1px,transparent_1.5px)]
          bg-size-[18px_18px]
        "
      />

      {/* Overlapping V-shaped Hero Header */}
      <div className="absolute inset-x-0 top-0 z-20 drop-shadow-[0_4px_4px_rgba(0,0,0,0.55)]">
        {/* Outer dark border layer for the V-shape */}
        <div className="bg-[#1A120B] pb-[3px]" style={{ clipPath: bannerClip }}>
          {/* Inner highlight rim */}
          <div
            className={`${theme.bannerRim} pb-[2px]`}
            style={{ clipPath: bannerClip }}
          >
            {/* Main colored banner */}
            <div
              className={`${theme.header} flex flex-col items-center px-2 pt-3 pb-5`}
              style={{ clipPath: bannerClip }}
            >
              <h3
                className="
                  font-supercell text-center text-base leading-tight
                  tracking-wide text-white
                  drop-shadow-[0_2px_0_rgba(0,0,0,0.95)]
                "
              >
                {hero.name}
              </h3>

              {/* Dark square level badge */}
              <div
                className="
                  mt-1.5 min-w-[30px] rounded-md
                  border-2 border-[#141414]
                  bg-linear-to-b from-[#3A3A3A] to-[#1A1A1A]
                  px-2 py-0.5 text-center text-xs font-black text-white
                  shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]
                "
              >
                {hero.level}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Hero Artwork (fills space between top banner and solid bottom panel) */}
      <div className="relative flex-1 w-full overflow-hidden">
        <Image
          src={`/images/heroes/${hero.name}.png`}
          fill
          sizes="(max-width: 768px) 50vw, 260px"
          alt={hero.name}
          className="
            z-10 object-contain object-bottom pt-16
            drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]
            transition-transform duration-300
            group-hover:scale-105
          "
        />
      </div>

      {/* Solid Bottom Information Panel */}
      <div
        className="
          relative z-20 shrink-0
          border-t-[3px] border-[#1A120B]
          bg-linear-to-b from-[#7A5E46] to-[#463426]
          px-3 py-2.5
          shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]
        "
      >
        {/* Level info row */}
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#F4D7A3]">
            Hero Level
          </span>

          <span
            className={`
              rounded-md border border-black/50 px-2 py-0.5
              text-xs font-black text-white shadow
              ${isMaxed ? "bg-green-600" : "bg-[#2C241E]"}
            `}
          >
            {hero.level} / {maxLevel}
          </span>
        </div>

        {/* Progress bar */}
        <div className="h-3 overflow-hidden rounded-full border-2 border-[#1A120B] bg-[#2B221B] shadow-inner">
          <div
            className={`
              h-full rounded-full transition-all duration-500
              ${isMaxed
                ? "bg-linear-to-b from-green-300 to-green-600"
                : "bg-linear-to-b from-yellow-300 to-amber-500"
              }
            `}
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Status label */}
        <p
          className={`
            mt-1.5 text-center text-[11px] font-black uppercase tracking-wider
            ${isMaxed ? "text-green-300" : "text-amber-200"}
          `}
        >
          {isMaxed ? "MAX LEVEL" : "UPGRADE AVAILABLE"}
        </p>
      </div>
    </div>
  );
}

// Troop and spell card
function LevelItem({ item }) {
  const maxLevel = item.maxLevel ?? 1;
  const currentLevel = item.level ?? 0;
  const isMaxed = currentLevel >= maxLevel;

  const progress = Math.min(
    100,
    (currentLevel / maxLevel) * 100
  );

  // Convert item name into a local image path
  const imagePath = `/images/troops/${item.name}.png`;

  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#323C50] p-3 transition hover:border-amber-400 hover:shadow-md">

      {/* Image */}
      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#222B3B] p-1">
        <Image
          src={imagePath}
          width={56}
          height={56}
          alt={item.name}
          className="h-full w-full object-contain"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      {/* Details */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-bold text-white">
            {item.name}
          </span>

          <span className={`shrink-0 rounded-md px-2 py-1 text-xs font-bold ${isMaxed
            ? "bg-green-500 text-white"
            : "bg-amber-400 text-black"
            }`}>
            Lv. {currentLevel}/{maxLevel}
          </span>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-600">
          <div
            className={`h-full rounded-full transition-all duration-500 ${isMaxed ? "bg-green-500" : "bg-amber-500"
              }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [playerId, setPlayerId] = useState("");
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [heroesLevel, setHeroesLevel] = useState(null)

  const loadPlayer = useCallback(async (tag) => {
    if (!tag.trim()) return;

    setLoading(true);
    setError("");
    setPlayer(null);
    setHeroesLevel(null);

    try {
      const res = await fetch(
        `/api/player?tag=${encodeURIComponent(tag.trim())}`
      );
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch player");
      }

      setPlayer(data);
      const res2 = await fetch("/data/heroes.json");

      if (!res2.ok) {
        throw new Error("Failed to fetch hero level data");
      }

      const data2 = await res2.json();
      const townHallKey = `th${data.townHallLevel}`;

      setHeroesLevel(data2[townHallKey] || {});
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tag = params.get("tag");

    if (tag) {
      setPlayerId(tag);
      loadPlayer(tag);
    }
  }, [loadPlayer]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!playerId.trim()) {
      setError("Please enter a player tag.");
      return;
    }

    loadPlayer(playerId);
  }
  const squadNames = [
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
  ];
  const superTroopNames = [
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
    "Super Bowler"
  ];
  const siegeMechineNames = [
    "Wall Wrecker",
    "Battle Blimp",
    "Stone Slammer",
    "Siege Barracks",
    "Log Launcher",
    "Flame Flinger",
    "Battle Drill",
    "Troop Launcher",
    "Sky Wagon",
  ]
  const petNames = [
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
  ]

  const troops = player?.troops ?? [];

  const squads = troops.filter(
    (troop) =>
      troop.village === "home" && squadNames.includes(troop.name)
  );
  const superTroops = troops.filter(
    (troop) =>
      troop.village === "home" &&
      superTroopNames.includes(troop.name)
  );
  const siegeMechines = troops.filter(
    (troop) =>
      troop.village === "home" &&
      siegeMechineNames.includes(troop.name)
  );
  const pets = troops.filter(
    (troop) =>
      troop.village === "home" &&
      petNames.includes(troop.name)
  );
  const homeTroops = troops.filter(
    (troop) =>
      troop.village === "home" &&
      (!superTroopNames.includes(troop.name) &&
        !petNames.includes(troop.name) &&
        !squadNames.includes(troop.name) &&
        !siegeMechineNames.includes(troop.name))
  );

  const builderBaseTroops = troops.filter(
    (troop) => troop.village === "builderBase"
  );

  return (
    <main className="flex-1 px-3 py-6 text-slate-800 sm:px-6 sm:py-8">
      {/* Header */}
      <header className="mx-auto mb-8 max-w-7xl text-center">
        <h1 className="font-supercell text-xl font-bold text-amber-500 sm:text-3xl">
          Hey Chief! Welcome to Clash Journey
        </h1>
        <p className="mt-2 text-sm text-slate-500 sm:text-base">
          Your Clash of Clans journey starts here.
        </p>
      </header>

      {/* Search */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex w-full max-w-2xl flex-col gap-3 sm:flex-row"
      >
        <input
          type="text"
          value={playerId}
          onChange={(e) => setPlayerId(e.target.value)}
          placeholder="Enter player tag (e.g. #9GLGC9R2V)"
          className="min-w-0 flex-1 rounded-xl border-2 border-amber-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-amber-400 sm:text-base"
        />

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-amber-400 px-8 py-3 font-bold text-black shadow-sm transition hover:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Searching..." : "Search Player"}
        </button>
      </form>

      {error && (
        <p className="mx-auto mt-4 max-w-2xl rounded-lg bg-red-100 p-3 text-center text-sm font-semibold text-red-600">
          {error}
        </p>
      )}

      {player && (
        <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-5">
          {/* Player Overview */}
          <section className="
  relative overflow-hidden
  grid grid-cols-1 items-center gap-6
  rounded-2xl border border-amber-400/30
  bg-linear-to-br from-[#293244] via-[#222B3B] to-[#171D2A]
  p-5 shadow-xl shadow-black/20
  lg:grid-cols-3 lg:p-8
">

            {/* Decorative glow */}
            <div className="
    pointer-events-none absolute -right-20 -top-20
    h-64 w-64 rounded-full bg-amber-400/5 blur-3xl
  "/>

            {/* Town Hall */}
            <div className="
    relative flex flex-col items-center
    rounded-2xl border border-white/5
    bg-black/10 p-4
    transition duration-300 hover:bg-white/5
  ">
              <div className="
      absolute right-3 top-3 rounded-lg
      bg-amber-400 px-3 py-1
      text-xs font-black text-black shadow
    ">
                TH {player.townHallLevel}
              </div>

              <Image
                src={`/images/TownHall/Town Hall ${player.townHallLevel}.png`}
                width={220}
                height={220}
                alt="Town Hall"
                className="h-40 w-40 object-contain
                 drop-shadow-[0_10px_15px_rgba(0,0,0,0.4)]
                 transition duration-300 hover:scale-110
                 sm:h-52 sm:w-52"
              />

              <h3 className="mt-2 text-lg font-black text-amber-400">
                Town Hall {player.townHallLevel}
              </h3>

              <p className="text-xs font-semibold text-slate-400">
                Home Village
              </p>
            </div>

            {/* Player Information */}
            <div className="relative min-w-0 text-center">

              <p className="
      text-xs font-bold uppercase tracking-[0.3em]
      text-amber-400
    ">
                Player Profile
              </p>

              <h2 className="
      mt-3 wrap-break-word font-supercell
      text-xl font-black text-white
      sm:text-2xl lg:text-3xl
    ">
                {player.name}
              </h2>

              <p className="mt-2 text-sm font-semibold text-slate-400">
                {player.tag}
              </p>

              {/* Player Labels */}
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {player.labels?.map((label, index) => (
                  <img
                    key={index}
                    src={label.iconUrls.small}
                    alt="Player label"
                    title={label.name}
                    className="
            h-9 w-9 rounded-lg
            border border-white/10 bg-black/20
            p-1 object-contain
          "
                  />
                ))}
              </div>

              {/* League */}
              {player.leagueTier && (
                <div className="
        mx-auto mt-4 inline-flex items-center gap-3
        rounded-xl border border-amber-400/20
        bg-black/20 px-4 py-2
      ">
                  <img
                    src={player.leagueTier.iconUrls.small}
                    alt="League"
                    className="h-10 w-10 object-contain"
                  />

                  <div className="text-left">
                    <p className="text-[10px] font-bold uppercase
                        tracking-wider text-slate-400">
                      Current League
                    </p>
                    <p className="text-sm font-bold text-amber-300">
                      {player.leagueTier.name}
                    </p>
                  </div>
                </div>
              )}

              {/* Player Stats */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <Stat label="Best Trophies" value={player.bestTrophies} />
                <Stat label="War Stars" value={player.warStars} />
                <Stat label="Builder Trophies"
                  value={player.bestBuilderBaseTrophies} />
                <Stat label="Experience" value={player.expLevel} />
              </div>
            </div>
            {/* Builder Hall */}
            <div className="
              relative flex flex-col items-center
              rounded-2xl border border-white/5
              bg-black/10 p-4
              transition duration-300 hover:bg-white/5
            ">
              <div className="
                           absolute right-3 top-3 rounded-lg
                           bg-blue-400 px-3 py-1
                           text-xs font-black text-black shadow
                         ">
                BH {player.builderHallLevel}
              </div>

              <Image
                src={`/images/BuilderHall/Builder Hall ${player.builderHallLevel}.png`}
                width={220}
                height={220}
                alt="Builder Hall"
                className="h-40 w-40 object-contain
                 drop-shadow-[0_10px_15px_rgba(0,0,0,0.4)]
                 transition duration-300 hover:scale-110
                 sm:h-52 sm:w-52"
              />

              <h3 className="mt-2 text-lg font-black text-blue-400">
                Builder Hall {player.builderHallLevel}
              </h3>

              <p className="text-xs font-semibold text-slate-400">
                Builder Base
              </p>
            </div>

          </section>

          {/* Heroes */}


          {/* Heroes */}
          <Section
            title="⚔️ Heroes"
            description="Your heroes and their current upgrade levels."
          >
            <div className="
    grid grid-cols-1 gap-3
    sm:grid-cols-3
    lg:grid-cols-4
    xl:grid-cols-5
  ">
              {player.heroes?.map((hero) => {
                const maxLevel =
                  heroesLevel?.[hero.name] ?? hero.maxLevel ?? 1;

                return (
                  <HeroCard
                    key={hero.name}
                    hero={hero}
                    maxLevel={maxLevel}
                  />
                );
              })}
            </div>
          </Section>

          {/* Hero Equipment */}
          <Section
            title="🛡️ Hero Equipment"
            description="Check your equipment collection and upgrade levels."
          >
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10">
              {player.heroEquipment?.map((equipment) => {
                const isMaxed = equipment.level >= equipment.maxLevel;

                return (
                  <div
                    key={equipment.name}
                    title={equipment.name}
                    className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl p-2 shadow-sm transition hover:scale-105 ${equipment.maxLevel === 27
                      ? "bg-purple-900"
                      : "bg-blue-600"
                      }`}
                  >
                    <Image
                      src={`/images/HeroEquipments/${equipment.name}.png`}
                      width={80}
                      height={80}
                      alt={equipment.name}
                      className="h-full w-full object-contain"
                    />

                    {/* Level Badge with Max-Level Glow */}
                    <span
                      className={`absolute right-1 top-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold sm:text-xs ${isMaxed
                        ? "bg-amber-400 text-black shadow-[0_0_5px_#facc15,0_0_12px_#facc15]"
                        : "bg-black/70 text-white"
                        }`}
                    >
                      {equipment.level}
                    </span>
                  </div>
                );
              })}
            </div>
          </Section>

          {/* Clan */}
          <Section title="🏰 Clan"
            description="Your clan identity, role, and contributions."
          >
            {player.clan ? (
              <div className="flex flex-col items-center">
                <div className="flex flex-col items-center gap-3 sm:flex-row">
                  <img
                    src={player.clan.badgeUrls.large}
                    alt="Clan badge"
                    className="h-20 w-20 object-contain"
                  />
                  <h3 className="wrap-break-word text-center text-xl font-black text-slate-100 sm:text-2xl">
                    {player.clan.name}
                  </h3>
                </div>

                <div className="mt-5 grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <Stat label="Role" value={player.role} />
                  <Stat label="Donated Troops" value={player.donations} />
                  <Stat label="Received Troops" value={player.donationsReceived} />
                  <Stat label="Capital Contributions" value={player.clanCapitalContributions} />
                </div>
              </div>
            ) : (
              <p className="text-center text-slate-500">
                This player is not currently in a clan.
              </p>
            )}
          </Section>

          {/* Troops */}
          {/* Squads */}
          <Section title="Squads Troops" description="Your active army composition." >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {squads.map((troop) => (
                <LevelItem key={troop.name} item={troop} />
              ))}
            </div>
          </Section>
          {/* Elixer & Dark Elixer Troops */}
          <Section title="⚔️ Elixer & Dark Elixer Troops"
            description="Track your troop upgrade progress."
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {homeTroops.map((troop) => (
                <LevelItem key={troop.name} item={troop} />
              ))}
            </div>
          </Section>

          {/* Super Troops */}
          <Section title="🔥 Super Troops"
            description="Explore your boosted troop levels."
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {superTroops.map((troop) => (
                <LevelItem key={troop.name} item={troop} />
              ))}
            </div>
          </Section>

          {/* Siege Mechine */}
          <Section title="Siege Mechine"
            description="Your available siege machine upgrades."
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {siegeMechines.map((troop) => (
                <LevelItem key={troop.name} item={troop} />
              ))}
            </div>
          </Section>

          {/* Spells */}
          <Section title="✨ Spells"
            description="Track your spell research progress."
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {player.spells?.map((spell) => (
                <LevelItem key={spell.name} item={spell} />
              ))}
            </div>
          </Section>

          {/* Pets */}
          <Section title="Pets"
            description="Check your companion collection and levels."
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {pets.map((troop) => (
                <LevelItem key={troop.name} item={troop} />
              ))}
            </div>
          </Section>

          {/* Builder Base Troops */}
          <Section title="🔨 Builder Base Troops"
            description="Your Builder Base army progression."
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {builderBaseTroops.map((troop) => (
                <LevelItem key={troop.name} item={troop} />
              ))}
            </div>
          </Section>
        </div>
      )
      }
    </main >
  );
}
