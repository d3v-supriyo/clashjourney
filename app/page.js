"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import Section from "./components/Section";
import Stat from "./components/Stat";
import HeroCard from "./components/HeroCard";
import ItemGrid from "./components/ItemGrid";
import SafeImage from "./components/SafeImage";
import armyLevels from "@/lib/armyLevels";
import EQUIPMENTS_FILTER from "@/lib/equipmentsFilter";

import ModelViewer from "@/components/ModelViewer";

import {
  SQUAD_NAMES,
  SUPER_TROOP_NAMES,
  SIEGE_MACHINE_NAMES,
  PET_NAMES,
  ROLE_LABELS,
  ERROR_MESSAGES,
} from "@/lib/constants";

// Clash tags never contain the letter O (it's always zero), so fix that too.
function normalizeTag(raw) {
  const cleaned = raw.trim().replace(/^#/, "").toUpperCase().replace(/O/g, "0");
  return cleaned ? `#${cleaned}` : "";
}

export default function Home() {
  const [playerId, setPlayerId] = useState("");
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const allHeroLevels = armyLevels.heroes;
  const abortRef = useRef(null);

  const loadPlayer = useCallback(async (rawTag) => {
    const tag = normalizeTag(rawTag);
    if (!tag) return;

    // Cancel any request still in flight
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setPlayerId(tag);
    setLoading(true);
    setError("");
    setPlayer(null);

    try {
      const res = await fetch(`/api/player?tag=${encodeURIComponent(tag)}`, {
        signal: controller.signal,
      });

      let data = null;
      try {
        data = await res.json();
      } catch {
        // non-JSON response; handled below
      }

      if (!res.ok || !data) {
        throw new Error(
          ERROR_MESSAGES[res.status] ??
          "Couldn't load that player. Please try again."
        );
      }

      setPlayer(data);

      localStorage.setItem("clashJourneyPlayerTag", data.tag || tag);
      localStorage.setItem("clashJourneyPlayerData", JSON.stringify(data));
      // Keep the URL shareable / refreshable
      window.history.replaceState(null, "", `?tag=${encodeURIComponent(tag)}`);
    } catch (err) {
      if (err.name === "AbortError") return;
      setError(
        err instanceof TypeError
          ? "Network error. Check your connection and try again."
          : err.message || "Something went wrong."
      );
    } finally {
      // Only clear loading if this is still the latest request
      if (abortRef.current === controller) {
        setLoading(false);
      }
    }
  }, []);

  // Auto-load from ?tag= in the URL
  useEffect(() => {
    const tag = new URLSearchParams(window.location.search).get("tag");

    if (tag) {
      const normalized = normalizeTag(tag);
      setPlayerId(normalized);
      loadPlayer(normalized);
    }
  }, [loadPlayer]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!normalizeTag(playerId)) {
      setError("Please enter a player tag.");
      return;
    }

    loadPlayer(playerId);
  }
  function clearPlayerSearch() {
    abortRef.current?.abort();
    abortRef.current = null;

    setPlayerId("");
    setPlayer(null);
    setLoading(false);
    setError("");
    localStorage.removeItem("clashJourneyPlayerTag");
    localStorage.removeItem("clashJourneyPlayerData");

    // Remove the player tag from the URL
    window.history.replaceState(null, "", window.location.pathname);
  }

  // Categorize troops in a single pass
  const groups = useMemo(() => {
    const g = {
      squads: [],
      superTroops: [],
      siege: [],
      pets: [],
      home: [],
      builder: [],
    };

    for (const t of player?.troops ?? []) {
      if (t.village === "builderBase") {
        g.builder.push(t);
        continue;
      }
      if (t.village !== "home") continue;

      if (SQUAD_NAMES.has(t.name)) g.squads.push(t);
      else if (SUPER_TROOP_NAMES.has(t.name)) g.superTroops.push(t);
      else if (SIEGE_MACHINE_NAMES.has(t.name)) g.siege.push(t);
      else if (PET_NAMES.has(t.name)) g.pets.push(t);
      else g.home.push(t);
    }

    return g;
  }, [player]);

  const troopSections = [
    {
      key: "squads",
      title: "Squad Troops",
      description: "Your active army composition.",
      items: groups.squads,
    },
    {
      key: "home",
      title: "⚔️ Elixir & Dark Elixir Troops",
      description: "Track your troop upgrade progress.",
      items: groups.home,
    },
    {
      key: "super",
      title: "🔥 Super Troops",
      description: "Explore your unlocked super troops.",
      items: groups.superTroops,
    },
    {
      key: "siege",
      title: "Siege Machines",
      description: "Your available siege machine upgrades.",
      items: groups.siege,
    },
    {
      key: "spells",
      title: "✨ Spells",
      description: "Track your spell research progress.",
      items: player?.spells ?? [],
    },
    {
      key: "pets",
      title: "Pets",
      description: "Check your companion collection and levels.",
      items: groups.pets,
    },
    {
      key: "builder",
      title: "🔨 Builder Base Troops",
      description: "Your Builder Base army progression.",
      items: groups.builder,
    },
  ];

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
        <label htmlFor="player-tag" className="sr-only">
          Player tag
        </label>

        <div className="relative min-w-0 flex-1">
          <input
            id="player-tag"
            type="text"
            value={playerId}
            onChange={(e) => setPlayerId(e.target.value)}
            placeholder="Enter player tag (e.g. #9GLGC9R2V)"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            className="w-full rounded-xl border border-amber-400/30
              bg-[#252C3B] text-white placeholder:text-slate-500
              focus:ring-2 focus:ring-amber-400/10
              px-4 py-3 pr-12 text-sm outline-none transition
              focus:border-amber-400 sm:text-base"
          />

          {playerId && (
            <button
              type="button"
              onClick={clearPlayerSearch}
              aria-label="Clear player tag"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-red-100 hover:text-red-500"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-amber-400 px-8 py-3 font-bold text-black shadow-sm transition hover:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Searching..." : "Search Player"}
        </button>
      </form>

      {error && (
        <p
          role="alert"
          className="mx-auto mt-4 max-w-2xl rounded-lg bg-red-100 p-3 text-center text-sm font-semibold text-red-600"
        >
          {error}
        </p>
      )}

      {/* Loading skeleton */}
      {loading && (
        <div
          role="status"
          aria-live="polite"
          className="mx-auto mt-8 flex max-w-7xl flex-col gap-5"
        >
          <span className="sr-only">Loading player data…</span>
          <div className="h-72 animate-pulse rounded-2xl bg-[#293244]/60" />
          <div className="h-56 animate-pulse rounded-2xl bg-[#293244]/60" />
          <div className="h-40 animate-pulse rounded-2xl bg-[#293244]/60" />
        </div>
      )}

      {player && (
        <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-5">
          {/* Player Overview */}
          <section
            className="
              relative grid grid-cols-1 items-center gap-6
              overflow-hidden rounded-2xl border border-amber-400/30
              bg-linear-to-br from-[#293244] via-[#222B3B] to-[#171D2A]
              p-5 shadow-xl shadow-black/20
              lg:grid-cols-3 lg:p-8
            "
          >
            {/* Decorative glow */}
            <div
              className="
                pointer-events-none absolute -right-20 -top-20
                h-64 w-64 rounded-full bg-amber-400/5 blur-3xl
              "
            />

            {/* Town Hall */}
            <div
              className="
                relative flex flex-col items-center
                rounded-2xl border border-white/5
                bg-black/10 p-4
                transition duration-300 hover:bg-white/5
              "
            >
              <div
                className="
                  absolute right-3 top-3 rounded-lg
                  bg-amber-400 px-3 py-1
                  text-xs font-black text-black shadow
                "
              >
                TH {player.townHallLevel}
              </div>

              <SafeImage
                src={`/images/TownHall/Town Hall ${player.townHallLevel}.png`}
                width={220}
                height={220}
                priority
                alt={`Town Hall ${player.townHallLevel}`}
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
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-400">
                Player Profile
              </p>

              <h2
                className="
                  mt-3 wrap-break-word font-supercell
                  text-xl font-black text-white
                  sm:text-2xl lg:text-3xl
                "
              >
                {player.name}
              </h2>

              <p className="mt-2 text-sm font-semibold text-slate-400">
                {player.tag}
              </p>

              {/* Player Labels */}
              {player.labels?.length > 0 && (
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {player.labels.map((label) => (
                    <SafeImage
                      key={label.id ?? label.name}
                      src={label.iconUrls.small}
                      width={36}
                      height={36}
                      alt={label.name}
                      title={label.name}
                      className="
                        h-9 w-9 rounded-lg
                        border border-white/10 bg-black/20
                        p-1 object-contain
                      "
                    />
                  ))}
                </div>
              )}

              {/* League */}
              {player.leagueTier && (
                <div
                  className="
                    mx-auto mt-4 inline-flex items-center gap-3
                    rounded-xl border border-amber-400/20
                    bg-black/20 px-4 py-2
                  "
                >
                  <SafeImage
                    src={player.leagueTier.iconUrls.small}
                    width={40}
                    height={40}
                    alt={player.leagueTier.name}
                    className="h-10 w-10 object-contain"
                  />

                  <div className="text-left">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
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
                <Stat
                  label="Builder Trophies"
                  value={player.bestBuilderBaseTrophies}
                />
                <Stat label="Experience" value={player.expLevel} />
              </div>
            </div>

            {/* Builder Hall */}
            <div
              className="
                relative flex flex-col items-center
                rounded-2xl border border-white/5
                bg-black/10 p-4
                transition duration-300 hover:bg-white/5
              "
            >
              <div
                className="
                  absolute right-3 top-3 rounded-lg
                  bg-blue-400 px-3 py-1
                  text-xs font-black text-black shadow
                "
              >
                BH {player.builderHallLevel}
              </div>

              <SafeImage
                src={`/images/BuilderHall/Builder Hall ${player.builderHallLevel}.png`}
                width={220}
                height={220}
                priority
                alt={`Builder Hall ${player.builderHallLevel}`}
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

          {/* Home Village Heroes */}
          {player.heroes?.filter((hero) => hero.village === "home").length > 0 && (
            <Section
              title="⚔️ Home Village Heroes"
              description="Heroes levels are based on your current Town Hall level."
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-3 items-stretch">
                {player.heroes
                  .filter((hero) => hero.village === "home")
                  .map((hero) => {
                    const maxLevel =
                      allHeroLevels?.[`th${player.townHallLevel}`]?.[hero.name] ??
                      hero.maxLevel ??
                      1;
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
          )}

          {/* Builder Base Heroes */}
          {player.heroes?.filter((hero) => hero.village === "builderBase").length > 0 && (
            <Section
              title="🔨 Builder Base Heroes"
              description="Heroes levels are based on your current Builder Hall level."
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-3 items-stretch">
                {player.heroes
                  .filter((hero) => hero.village === "builderBase")
                  .map((hero) => {
                    const maxLevel =
                      allHeroLevels?.[`bh${player.builderHallLevel}`]?.[hero.name] ??
                      hero.maxLevel ??
                      1;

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
          )}

          {/* Hero Equipment */}
          <Section
            title="🛡️ Hero Equipment"
            description="Check your equipment collection and upgrade levels."
          >
            <div className="grid grid-cols-1 gap-2 lg:grid-cols-2 lg:gap-3">
              {Object.entries(EQUIPMENTS_FILTER).map(
                ([heroName, equipmentNames]) => (
                  <div
                    key={heroName}
                    className="overflow-hidden rounded-xl border border-white/10 bg-[#293244]"
                  >
                    <div className="flex items-center gap-1.5 p-1.5 sm:gap-2 sm:p-2">
                      <div
                        className="
                               h-9 w-7
                               shrink-0 overflow-hidden rounded-md bg-slate-300
                               sm:h-14 sm:w-10
                             "
                      >
                        <SafeImage
                          src={`/images/heroes/icons/${heroName}.png`}
                          width={100}
                          height={136}
                          alt={heroName.replaceAll("_", " ")}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div
                        className={`grid min-w-0 flex-1 gap-2 lg:gap-3 ${equipmentNames.length >= 9
                          ? "grid-cols-5 grid-rows-2"
                          : "grid-flow-col grid-cols-4 grid-rows-2"
                          }`}
                      >
                        {equipmentNames.map((equipmentName, index) => {
                          const equipment = player.heroEquipment?.find(
                            (item) => item.name === equipmentName
                          );
                          const isOwned = !!equipment;
                          const isMaxed =
                            isOwned && equipment.level >= equipment.maxLevel;

                          return (
                            <div
                              key={equipmentName}
                              title={
                                isOwned
                                  ? `${equipmentName} - Level ${equipment.level}`
                                  : `${equipmentName} - Not owned`
                              }
                              className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg p-1 shadow-sm transition hover:scale-105 ${isOwned
                                ? equipment.maxLevel === 33
                                  ? "bg-orange-400"
                                  : equipment.maxLevel === 27
                                    ? "bg-purple-900"
                                    : "bg-blue-600"
                                : "bg-zinc-700"
                                }`}
                            >
                              <SafeImage
                                src={`/images/HeroEquipments/${equipmentName}.png`}
                                width={80}
                                height={80}
                                alt={equipmentName}
                                className={`h-full w-full object-contain ${!isOwned ? "grayscale opacity-50" : ""
                                  }`}
                              />

                              {isOwned && (
                                <span
                                  className={`absolute bottom-0.5 left-0.5 rounded-md px-1 py-0.5 text-[9px] font-bold sm:text-xs ${isMaxed
                                    ? "bg-amber-400 text-black shadow-[0_0_5px_#facc15,0_0_12px_#facc15]"
                                    : "bg-black/75 text-white"
                                    }`}
                                >
                                  {equipment.level}
                                </span>
                              )}
                            </div>
                          );
                        })}
                        {/* Blank slot */}
                        {Array.from({
                          length: equipmentNames.length < 9
                            ? 8 - equipmentNames.length
                            : 10 - equipmentNames.length,
                        }).map((_, index) => (
                          <div
                            key={`blank-${index}`}
                            aria-hidden="true"
                            className="aspect-square w-full rounded-lg border border-white/5 bg-black/10"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          </Section>

          {/* Clan */}
          <Section
            title="🏰 Clan"
            description="Your clan identity, role, and contributions."
          >
            {player.clan ? (
              <div className="flex flex-col items-center">
                <div className="flex flex-col items-center gap-3 sm:flex-row">
                  <SafeImage
                    src={player.clan.badgeUrls.large}
                    width={80}
                    height={80}
                    alt={`${player.clan.name} badge`}
                    className="h-20 w-20 object-contain"
                  />
                  <h3 className="wrap-break-word text-center text-xl font-black text-slate-100 sm:text-2xl">
                    {player.clan.name}
                  </h3>
                </div>

                <div className="mt-5 grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <Stat
                    label="Role"
                    value={ROLE_LABELS[player.role] ?? player.role}
                  />
                  <Stat label="Donated Troops" value={player.donations} />
                  <Stat
                    label="Received Troops"
                    value={player.donationsReceived}
                  />
                  <Stat
                    label="Capital Contributions"
                    value={player.clanCapitalContributions}
                  />
                </div>
              </div>
            ) : (
              <p className="text-center text-slate-500">
                This player is not currently in a clan.
              </p>
            )}
          </Section>

          {/* Troops, spells, pets, siege machines, builder base (empty ones hidden) */}
          {troopSections.map(
            (section) =>
              section.items.length > 0 && (
                <Section
                  key={section.key}
                  title={section.title}
                  description={section.description}
                >
                  <ItemGrid
                    items={section.items}
                    isSuperTroop={section.key === "super"}
                    troopLevels={armyLevels.troops}
                    superTroopBaseMap={armyLevels.superTroopBaseMap}
                    townHallLevel={player.townHallLevel}
                    builderHallLevel={player.builderHallLevel}
                  />
                </Section>
              )
          )}
        </div>
      ) || <ModelViewer modelPath="/models/Barbarian King.glb" />}

    </main>
  );
}