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

  // Helper to compute "X / Y" meta counter for each Section header
  const getMaxedMeta = useCallback(
    (items, isSuperTroop = false) => {
      if (!player || isSuperTroop || !items?.length) return null;
      let maxed = 0;
      for (const item of items) {
        const hallKey =
          item.village === "builderBase"
            ? `bh${player.builderHallLevel}`
            : `th${player.townHallLevel}`;
        const localTroopName =
          armyLevels.superTroopBaseMap?.[item.name] ?? item.name;
        const localMaxLevel = armyLevels.troops?.[hallKey]?.[localTroopName];
        const maxLevel = Math.max(
          1,
          localMaxLevel !== undefined && localMaxLevel !== null
            ? Number(localMaxLevel)
            : item.maxLevel ?? 1
        );
        if ((item.level ?? 0) >= maxLevel) maxed += 1;
      }
      return `${maxed} / ${items.length} Max`;
    },
    [player]
  );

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

  const homeHeroes =
    player?.heroes?.filter((hero) => hero.village === "home") ?? [];
  const builderHeroes =
    player?.heroes?.filter((hero) => hero.village === "builderBase") ?? [];

  return (
    <main className="min-h-screen flex-1 px-2 pb-6 pt-0 sm:px-4">
      {/* Main Connected Clash Window */}
      <div className="coc-window-stone mx-auto max-w-7xl rounded-b-2xl border-t-0 p-2 sm:p-3">
        <div className="coc-surface-cream rounded-xl p-3 sm:p-5">
          {/* Header */}
          <header className="mb-5 text-center">
            <h1 className="coc-text font-supercell text-xl tracking-wide sm:text-3xl">
              Hey Chief! Welcome to Clash Journey
            </h1>
            <p className="mt-1.5 text-xs font-extrabold tracking-wide text-[#5a5145] sm:text-sm">
              Your Clash of Clans journey starts here.
            </p>
          </header>

          {/* Search Bar */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto flex w-full max-w-2xl flex-col gap-2.5 sm:flex-row"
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
                className="coc-input w-full rounded-xl px-4 py-3 pr-12 text-sm font-bold sm:text-base"
              />

              {playerId && (
                <button
                  type="button"
                  onClick={clearPlayerSearch}
                  aria-label="Clear player tag"
                  className="coc-btn-red absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg font-supercell text-xs"
                >
                  X
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="coc-btn-green rounded-xl px-7 py-3 font-supercell text-sm tracking-wide disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Loading..." : "Search Player"}
            </button>
          </form>

          {error && (
            <p
              role="alert"
              className="mx-auto mt-4 max-w-2xl rounded-xl border-2 border-[#6e1212] bg-gradient-to-b from-[#e84545] to-[#b51d1d] p-3 text-center font-supercell text-xs text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
            >
              {error}
            </p>
          )}

          {/* Loading skeleton */}
          {loading && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 flex flex-col gap-4"
            >
              <span className="sr-only">Loading player data…</span>
              <div className="h-64 animate-pulse rounded-2xl border-2 border-[#8c8575] bg-[#d4cfbe]" />
              <div className="h-52 animate-pulse rounded-2xl border-2 border-[#8c8575] bg-[#d4cfbe]" />
              <div className="h-40 animate-pulse rounded-2xl border-2 border-[#8c8575] bg-[#d4cfbe]" />
            </div>
          )}

          {player ? (
            <div className="mt-6 flex flex-col gap-5">
              {/* Player Profile Card — Cream Parchment Style (Screenshot 1) */}
              <section className="coc-row-cream grid grid-cols-1 items-center gap-5 rounded-2xl p-4 sm:p-6 lg:grid-cols-3">
                {/* Town Hall */}
                <div className="coc-stat-pill relative flex flex-col items-center rounded-2xl p-4">
                  <div className="coc-level-badge-max absolute right-3 top-3 rounded-md px-2.5 py-0.5 font-supercell text-[11px]">
                    TH {player.townHallLevel}
                  </div>

                  <SafeImage
                    src={`/images/TownHall/Town Hall ${player.townHallLevel}.png`}
                    width={220}
                    height={220}
                    priority
                    alt={`Town Hall ${player.townHallLevel}`}
                    className="h-36 w-36 object-contain drop-shadow-[0_8px_10px_rgba(0,0,0,0.4)] transition duration-300 hover:scale-110 sm:h-44 sm:w-44"
                  />

                  <h3 className="coc-text mt-2 font-supercell text-sm sm:text-base">
                    Town Hall {player.townHallLevel}
                  </h3>
                  <p className="text-xs font-extrabold text-[#5d5548]">
                    Home Village
                  </p>
                </div>

                {/* Player Information */}
                <div className="min-w-0 text-center">
                  <span className="coc-subtab-active inline-block rounded-full px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.2em]">
                    Player Profile
                  </span>

                  <h2 className="coc-text mt-3 wrap-break-word font-supercell text-xl sm:text-2xl lg:text-3xl">
                    {player.name}
                  </h2>

                  <p className="mt-1 font-mono text-sm font-bold text-[#5d5548]">
                    {player.tag}
                  </p>

                  {/* Player Labels */}
                  {player.labels?.length > 0 && (
                    <div className="mt-3 flex flex-wrap justify-center gap-2">
                      {player.labels.map((label) => (
                        <SafeImage
                          key={label.id ?? label.name}
                          src={label.iconUrls.small}
                          width={36}
                          height={36}
                          alt={label.name}
                          title={label.name}
                          className="h-9 w-9 rounded-lg border-2 border-[#7b7466] bg-[#d9d5c5] p-1 object-contain shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
                        />
                      ))}
                    </div>
                  )}

                  {/* League */}
                  {player.leagueTier && (
                    <div className="coc-stat-pill mx-auto mt-3 inline-flex items-center gap-3 rounded-xl px-4 py-2">
                      <SafeImage
                        src={player.leagueTier.iconUrls.small}
                        width={40}
                        height={40}
                        alt={player.leagueTier.name}
                        className="h-10 w-10 object-contain drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]"
                      />
                      <div className="text-left">
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#665e50]">
                          Current League
                        </p>
                        <p className="font-supercell text-xs text-[#2c251d]">
                          {player.leagueTier.name}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Player Stats */}
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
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
                <div className="coc-stat-pill relative flex flex-col items-center rounded-2xl p-4">
                  <div className="coc-tile-blue absolute right-3 top-3 rounded-md px-2.5 py-0.5 font-supercell text-[11px] text-white">
                    BH {player.builderHallLevel}
                  </div>

                  <SafeImage
                    src={`/images/BuilderHall/Builder Hall ${player.builderHallLevel}.png`}
                    width={220}
                    height={220}
                    priority
                    alt={`Builder Hall ${player.builderHallLevel}`}
                    className="h-36 w-36 object-contain drop-shadow-[0_8px_10px_rgba(0,0,0,0.4)] transition duration-300 hover:scale-110 sm:h-44 sm:w-44"
                  />

                  <h3 className="coc-text mt-2 font-supercell text-sm sm:text-base">
                    Builder Hall {player.builderHallLevel}
                  </h3>
                  <p className="text-xs font-extrabold text-[#5d5548]">
                    Builder Base
                  </p>
                </div>
              </section>

              {/* Home Village Heroes — Exact Screenshot 2 Wood Army Style */}
              {homeHeroes.length > 0 && (
                <Section
                  variant="wood"
                  title="⚔️ Home Village Heroes"
                  description="Hero levels compared against your current Town Hall cap."
                  meta={`${homeHeroes.length} Heroes`}
                >
                  <div className="coc-tray-wood rounded-xl p-2.5 sm:p-3">
                    <div className="grid grid-cols-2 items-stretch gap-2.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
                      {homeHeroes.map((hero) => {
                        const maxLevel =
                          allHeroLevels?.[`th${player.townHallLevel}`]?.[
                          hero.name
                          ] ??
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
                  </div>
                </Section>
              )}

              {/* Builder Base Heroes */}
              {builderHeroes.length > 0 && (
                <Section
                  variant="wood"
                  title="🔨 Builder Base Heroes"
                  description="Hero levels compared against your current Builder Hall cap."
                  meta={`${builderHeroes.length} Heroes`}
                >
                  <div className="coc-tray-wood rounded-xl p-2.5 sm:p-3">
                    <div className="grid grid-cols-2 items-stretch gap-2.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
                      {builderHeroes.map((hero) => {
                        const maxLevel =
                          allHeroLevels?.[`bh${player.builderHallLevel}`]?.[
                          hero.name
                          ] ??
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
                  </div>
                </Section>
              )}

              {/* Hero Equipment — Exact Screenshot 3 Metal Showcase + Light Grey Tray */}
              <section className="coc-window-metal rounded-2xl p-1.5 sm:p-2">
                <div className="overflow-hidden rounded-xl border-2 border-[#3e3a36]">
                  {/* Dark illuminated hero hall showcase header (Screenshot 3 top) */}
                  <div className="relative bg-gradient-to-b from-[#172133] via-[#222f46] to-[#1a1816] px-4 py-4 text-center sm:px-6 sm:py-5">
                    <h2 className="coc-text font-supercell text-lg tracking-wide sm:text-xl">
                      Hero Equipment
                    </h2>
                    <p className="mt-1 text-xs font-semibold text-[#e6dfd3]/80">
                      Collection and upgrade levels for every hero.
                    </p>

                    {/* Hero showcase strip */}
                    <div className="mt-4 flex flex-wrap items-end justify-center gap-3 sm:gap-5">
                      {Object.keys(EQUIPMENTS_FILTER).map((heroKey) => {
                        const displayName = heroKey.replaceAll("_", " ");
                        return (
                          <div
                            key={heroKey}
                            className="flex flex-col items-center gap-1"
                          >
                            <div className="relative h-14 w-12 overflow-hidden rounded-lg border-2 border-[#f3e6cc]/70 bg-gradient-to-b from-[#334663] to-[#1a2232] shadow-[0_4px_10px_rgba(0,0,0,0.55)] sm:h-16 sm:w-14">
                              <SafeImage
                                src={`/images/heroes/icons/${heroKey}.png`}
                                width={100}
                                height={136}
                                alt={displayName}
                                className="h-full w-full object-contain"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Light warm-grey tray (Screenshot 3 bottom) */}
                  <div className="coc-surface-stone-tray border-x-0 border-b-0 p-3 sm:p-4">
                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                      {Object.entries(EQUIPMENTS_FILTER).map(
                        ([heroName, equipmentNames]) => (
                          <div
                            key={heroName}
                            className="coc-tray-stone rounded-xl p-2 sm:p-2.5"
                          >
                            <div className="flex items-center gap-2 sm:gap-2.5">
                              {/* Left mini hero portrait */}
                              <div className="h-12 w-10 shrink-0 overflow-hidden rounded-lg border-2 border-[#2a2520] bg-gradient-to-b from-[#3b4d6b] to-[#1e2636] shadow-[0_2px_0_rgba(0,0,0,0.35)] sm:h-16 sm:w-12">
                                <SafeImage
                                  src={`/images/heroes/icons/${heroName}.png`}
                                  width={100}
                                  height={136}
                                  alt={heroName.replaceAll("_", " ")}
                                  className="h-full w-full object-contain"
                                />
                              </div>

                              {/* 2-row glossy rarity equipment tiles */}
                              <div
                                className={`grid min-w-0 flex-1 gap-1.5 sm:gap-2 ${equipmentNames.length >= 9
                                  ? "grid-cols-5 grid-rows-2"
                                  : "grid-flow-col grid-cols-4 grid-rows-2"
                                  }`}
                              >
                                {equipmentNames.map((equipmentName) => {
                                  const equipment = player.heroEquipment?.find(
                                    (item) => item.name === equipmentName
                                  );
                                  const isOwned = !!equipment;
                                  const isMaxed =
                                    isOwned &&
                                    equipment.level >= equipment.maxLevel;

                                  const tileClass = isOwned
                                    ? equipment.maxLevel === 33
                                      ? "coc-tile-gold"
                                      : equipment.maxLevel === 27
                                        ? "coc-tile-purple"
                                        : "coc-tile-blue"
                                    : "coc-tile-gray";

                                  return (
                                    <div
                                      key={equipmentName}
                                      title={
                                        isOwned
                                          ? `${equipmentName} - Level ${equipment.level}/${equipment.maxLevel}`
                                          : `${equipmentName} - Not owned`
                                      }
                                      className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg p-1 transition hover:scale-105 ${tileClass}`}
                                    >
                                      {isOwned && (
                                        <span
                                          aria-hidden="true"
                                          className="pointer-events-none absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-white/35 to-transparent"
                                        />
                                      )}

                                      <SafeImage
                                        src={`/images/HeroEquipments/${equipmentName}.png`}
                                        width={80}
                                        height={80}
                                        alt={equipmentName}
                                        className={`relative z-10 h-full w-full object-contain drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)] ${!isOwned ? "opacity-45 grayscale" : ""
                                          }`}
                                      />

                                      {isOwned && (
                                        <span
                                          className={`absolute bottom-0.5 left-0.5 z-20 rounded px-1 py-0.5 font-supercell text-[8px] leading-none sm:text-[10px] ${isMaxed
                                            ? "coc-level-badge-max"
                                            : "coc-level-badge"
                                            }`}
                                        >
                                          {equipment.level}
                                        </span>
                                      )}

                                      {isMaxed && (
                                        <span
                                          aria-hidden="true"
                                          className="absolute right-0.5 top-0.5 z-20 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#203b09] bg-gradient-to-b from-[#b6ec4f] to-[#5aa314] text-[8px] font-black text-white"
                                        >
                                          ✓
                                        </span>
                                      )}
                                    </div>
                                  );
                                })}

                                {/* Blank slot */}
                                {Array.from({
                                  length:
                                    equipmentNames.length < 9
                                      ? 8 - equipmentNames.length
                                      : 10 - equipmentNames.length,
                                }).map((_, index) => (
                                  <div
                                    key={`blank-${index}`}
                                    aria-hidden="true"
                                    className="aspect-square w-full rounded-lg border border-[#aba79d] bg-[#c7c5be]/70 shadow-[inset_0_2px_4px_rgba(0,0,0,0.16)]"
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* Clan Card — Cream Parchment Style (Screenshot 1) */}
              <Section
                variant="cream"
                title="🏰 Clan"
                description="Your clan identity, role, and contributions."
              >
                {player.clan ? (
                  <div className="coc-row-green flex flex-col items-center rounded-xl p-4 sm:p-5">
                    <div className="flex flex-col items-center gap-3 sm:flex-row">
                      <SafeImage
                        src={player.clan.badgeUrls.large}
                        width={80}
                        height={80}
                        alt={`${player.clan.name} badge`}
                        className="h-20 w-20 object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)]"
                      />
                      <h3 className="coc-text wrap-break-word text-center font-supercell text-xl sm:text-2xl">
                        {player.clan.name}
                      </h3>
                    </div>

                    <div className="mt-4 grid w-full grid-cols-2 gap-2.5 lg:grid-cols-4">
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
                  <p className="text-center text-sm font-bold text-[#5a5145]">
                    This player is not currently in a clan.
                  </p>
                )}
              </Section>

              {/* Troops, spells, pets, siege machines, builder base (Laboratory Style - Reference 1) */}
              {troopSections.map(
                (section) =>
                  section.items.length > 0 && (
                    <Section
                      key={section.key}
                      variant="lab"
                      title={section.title}
                      description={section.description}
                      meta={getMaxedMeta(section.items, section.key === "super")}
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
          ) : (
            !loading && (
              <div className="mt-6 overflow-hidden rounded-2xl border-2 border-[#3e3a36] bg-gradient-to-b from-[#172133] via-[#222f46] to-[#1a1816] shadow-[0_8px_20px_rgba(0,0,0,0.4)]">
                <ModelViewer modelPath="/models/Barbarian King.glb" />
              </div>
            )
          )}
        </div>
      </div>
    </main>
  );
}
