"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import EQUIPMENTS_FILTER from "@/lib/equipmentsFilter";
import { oreCosts, oreInfo } from "@/lib/oreCosts";
import { normalizeTag } from "@/lib/tags";

const formatNumber = (number) =>
    new Intl.NumberFormat("en-US").format(number);

function calculateEquipmentCost(currentLevel, targetLevel) {
    return oreCosts
        .filter(
            (item) =>
                item.level > currentLevel &&
                item.level <= targetLevel
        )
        .reduce(
            (total, item) => ({
                shiny: total.shiny + item.shiny,
                glowy: total.glowy + item.glowy,
                starry: total.starry + item.starry,
            }),
            { shiny: 0, glowy: 0, starry: 0 }
        );
}

// Equipment card matching Screenshot 3 light warm-grey tray + glossy rarity tile
function EquipmentCard({
    equipment,
    selected,
    targetLevel,
    onToggle,
    onTargetChange,
}) {
    const currentLevel = equipment.level ?? 1;
    const maxLevel = equipment.maxLevel ?? 33;
    const cost = calculateEquipmentCost(currentLevel, targetLevel);
    const isMaxed = currentLevel >= maxLevel;

    const tileClass =
        maxLevel === 33
            ? "coc-tile-gold"
            : maxLevel === 27
                ? "coc-tile-purple"
                : "coc-tile-blue";

    return (
        <div
            className={`rounded-xl p-2.5 transition sm:p-3 ${selected
                ? "coc-row-green"
                : "coc-row-cream opacity-85 hover:opacity-100"
                }`}
        >
            <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap sm:gap-3">
                <input
                    type="checkbox"
                    checked={selected}
                    onChange={onToggle}
                    disabled={isMaxed}
                    className="h-5 w-5 shrink-0 cursor-pointer accent-[#5aa314]"
                    aria-label={`Include ${equipment.name} in calculation`}
                />

                {/* Glossy rarity square tile with bottom-left black level badge */}
                <div
                    className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg p-1 ${tileClass}`}
                >
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-white/35 to-transparent"
                    />
                    <Image
                        src={`/images/HeroEquipments/${equipment.name}.png`}
                        alt={equipment.name}
                        fill
                        sizes="56px"
                        className="relative z-10 object-contain p-1 drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]"
                    />
                    <span
                        className={`absolute bottom-0.5 left-0.5 z-20 rounded px-1 py-0.5 font-supercell text-[9px] leading-none ${isMaxed ? "coc-level-badge-max" : "coc-level-badge"
                            }`}
                    >
                        {currentLevel}
                    </span>
                </div>

                <div className="min-w-0 flex-1">
                    <p className="coc-text font-supercell text-xs leading-snug tracking-wide sm:truncate sm:text-sm">
                        {equipment.name}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <p className="whitespace-nowrap text-[11px] font-bold text-[#4a4337]">
                            Lv. {currentLevel} / {maxLevel}
                        </p>
                        {isMaxed && (
                            <span className="coc-level-badge-max inline-flex rounded px-1.5 py-0.5 font-supercell text-[9px]">
                                MAX
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex w-full items-center justify-between gap-2 border-t border-[#8c8575]/35 pt-2 sm:block sm:w-28 sm:shrink-0 sm:border-t-0 sm:pt-0">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#4e463a] sm:mb-1 sm:block sm:text-[9px]">
                        Target
                    </label>
                    <select
                        value={targetLevel}
                        disabled={!selected || isMaxed}
                        onChange={(event) =>
                            onTargetChange(Number(event.target.value))
                        }
                        className="coc-input w-32 rounded-lg px-2 py-1.5 text-xs font-extrabold disabled:opacity-50 sm:w-full"
                    >
                        {Array.from(
                            { length: Math.max(0, maxLevel - currentLevel) + 1 },
                            (_, index) => currentLevel + index
                        ).map((level) => (
                            <option key={level} value={level}>
                                Level {level}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {selected && !isMaxed && (
                <div className="mt-2.5 grid grid-cols-3 gap-1.5 border-t border-[#7a8a52]/50 pt-2">
                    {oreInfo.map((ore) => (
                        <div
                            key={ore.key}
                            className="coc-ore-pill flex items-center justify-center gap-1 rounded-md px-1.5 py-1"
                        >
                            <Image
                                src={ore.image}
                                alt={ore.name}
                                width={18}
                                height={18}
                                className="h-4.5 w-4.5 object-contain"
                            />
                            <span className="coc-text-sm font-supercell text-[10px] tabular-nums">
                                {formatNumber(cost[ore.key])}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

// Exact Screenshot 3: Hero Equipment Metal Window + Dark Showcase + Light Grey Tray + Dark Ore Storage Bar
export default function OresCalc() {
    const [player, setPlayer] = useState(null);
    const [playerLoading, setPlayerLoading] = useState(false);
    const [playerError, setPlayerError] = useState("");
    const [selectedEquipment, setSelectedEquipment] = useState({});
    const [targetLevels, setTargetLevels] = useState({});
    const abortRef = useRef(null);

    const loadPlayer = useCallback(async (rawTag, background = false) => {
        const tag = normalizeTag(rawTag);

        if (!tag) {
            setPlayerError("Please enter a player tag.");
            return;
        }
        abortRef.current?.abort();
        const controller = new AbortController();
        abortRef.current = controller;

        try {
            if (!background) setPlayerLoading(true);
            setPlayerError("");

            const res = await fetch(
                `/api/player?tag=${encodeURIComponent(tag)}`,
                { signal: controller.signal }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to load player.");
            }

            setPlayer(data);
            localStorage.setItem(
                "clashJourneyPlayerData",
                JSON.stringify(data)
            );
            localStorage.setItem(
                "clashJourneyPlayerTag",
                data.tag || tag
            );
            setSelectedEquipment({});
            setTargetLevels({});
        } catch (error) {
            if (error.name === "AbortError") return;

            if (!background) setPlayer(null);
            setPlayerError(error.message || "Something went wrong.");
        } finally {
            if (abortRef.current === controller) {
                abortRef.current = null;
                if (!background) setPlayerLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        const savedTag = localStorage.getItem("clashJourneyPlayerTag");
        if (!savedTag) return;

        const savedData = localStorage.getItem("clashJourneyPlayerData");
        if (savedData) {
            try {
                setPlayer(JSON.parse(savedData));
            } catch {
                localStorage.removeItem("clashJourneyPlayerData");
            }
        }

        const timeoutId = window.setTimeout(() => {
            loadPlayer(savedTag, true);
        }, 0);

        return () => {
            window.clearTimeout(timeoutId);
            abortRef.current?.abort();
        };
    }, [loadPlayer]);

    const equipmentGroups = useMemo(() => {
        if (!player?.heroEquipment) return [];

        const ownedEquipment = player.heroEquipment;

        const groups = Object.entries(EQUIPMENTS_FILTER)
            .map(([heroName, equipmentNames]) => {
                const items = equipmentNames
                    .map((name) =>
                        ownedEquipment.find((item) => item.name === name)
                    )
                    .filter(Boolean);

                return { heroName, items };
            })
            .filter((group) => group.items.length > 0);

        const knownNames = new Set(Object.values(EQUIPMENTS_FILTER).flat());
        const otherItems = ownedEquipment.filter(
            (item) => !knownNames.has(item.name)
        );

        if (otherItems.length > 0) {
            groups.push({ heroName: "Other Equipment", items: otherItems });
        }

        return groups;
    }, [player]);

    const requiredOres = useMemo(() => {
        return equipmentGroups.reduce(
            (total, group) => {
                group.items.forEach((equipment) => {
                    const name = equipment.name;
                    const currentLevel = equipment.level ?? 1;
                    const maxLevel = equipment.maxLevel ?? 33;

                    if (selectedEquipment[name] !== true) return;

                    const targetLevel = Math.min(
                        targetLevels[name] ?? maxLevel,
                        maxLevel
                    );

                    const cost = calculateEquipmentCost(
                        currentLevel,
                        targetLevel
                    );

                    total.shiny += cost.shiny;
                    total.glowy += cost.glowy;
                    total.starry += cost.starry;
                });

                return total;
            },
            { shiny: 0, glowy: 0, starry: 0 }
        );
    }, [equipmentGroups, selectedEquipment, targetLevels]);

    const selectedCount = equipmentGroups.reduce(
        (count, group) =>
            count +
            group.items.filter((item) => selectedEquipment[item.name] === true)
                .length,
        0
    );

    const totalEquipmentCount = equipmentGroups.reduce(
        (count, group) => count + group.items.length,
        0
    );

    function toggleEquipment(name) {
        setSelectedEquipment((previous) => ({
            ...previous,
            [name]: previous[name] !== true,
        }));
    }

    function selectAllEquipment() {
        const next = {};
        equipmentGroups.forEach((group) => {
            group.items.forEach((item) => {
                next[item.name] = true;
            });
        });
        setSelectedEquipment(next);
    }

    function deselectAllEquipment() {
        setSelectedEquipment({});
    }

    return (
        <main className="flex-1 px-2 pb-6 pt-0 sm:px-4">
            <div className="coc-window-metal mx-auto max-w-7xl rounded-b-2xl border-t-0 p-2 sm:p-3">
                <div className="overflow-hidden rounded-xl border-2 border-[#3e3a36]">
                    {/* Dark illuminated showcase header (Screenshot 3 top) */}
                    <div className="bg-gradient-to-b from-[#172133] via-[#222f46] to-[#1a1816] px-4 py-5 text-center sm:px-6">
                        <h1 className="coc-text font-supercell text-xl tracking-wide sm:text-3xl">
                            Ores Calculator
                        </h1>
                        <p className="mt-1.5 text-xs font-semibold text-[#e6dfd3]/85 sm:text-sm">
                            Calculate upgrade costs using your actual Hero Equipment.
                        </p>

                        {player && !playerLoading && (
                            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                                <div className="coc-ore-pill rounded-xl px-4 py-2 text-left">
                                    <p className="coc-text-sm font-supercell text-sm">
                                        {player.name}
                                    </p>
                                    <p className="font-mono text-[11px] font-bold text-[#d4cfc4]">
                                        {player.tag} • TH {player.townHallLevel}
                                    </p>
                                </div>
                                <span className="coc-level-badge-max rounded-lg px-3 py-1.5 font-supercell text-xs">
                                    {player.heroEquipment?.length ?? 0} Equipment Owned
                                </span>
                            </div>
                        )}

                        {playerError && (
                            <p
                                role="alert"
                                className="mx-auto mt-4 max-w-2xl rounded-xl border-2 border-[#6e1212] bg-gradient-to-b from-[#e84545] to-[#b51d1d] p-3 text-center font-supercell text-xs text-white"
                            >
                                {playerError}
                            </p>
                        )}
                    </div>

                    {/* Light warm-grey Equipment tray (Screenshot 3 middle) */}
                    <div className="coc-surface-stone-tray border-x-0 p-3 sm:p-5">
                        {playerLoading && (
                            <div
                                role="status"
                                aria-live="polite"
                                className="h-56 animate-pulse rounded-xl border-2 border-[#8c887f] bg-[#c7c5be]"
                            >
                                <span className="sr-only">Loading player data…</span>
                            </div>
                        )}

                        {!player && !playerLoading && (
                            <div className="coc-row-cream flex flex-col items-center gap-3 rounded-xl p-6 text-center">
                                <p className="coc-text font-supercell text-base">
                                    No Player Loaded
                                </p>
                                <p className="max-w-md text-sm font-bold text-[#524a3e]">
                                    Search for a player on the Players tab to load their Hero Equipment automatically.
                                </p>
                                <Link
                                    href="/"
                                    className="coc-btn-green rounded-xl px-6 py-2.5 font-supercell text-xs"
                                >
                                    Search Player →
                                </Link>
                            </div>
                        )}

                        {player && !playerLoading && (
                            <div>
                                {/* Controls bar (Screenshot 3 "Show" strip) */}
                                <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="coc-text-dark font-supercell text-sm">
                                            Show Equipment
                                        </span>
                                        <span className="coc-stat-pill rounded-md px-2.5 py-0.5 text-xs font-extrabold text-[#3b342b]">
                                            {selectedCount} / {totalEquipmentCount} selected
                                        </span>
                                    </div>

                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={selectAllEquipment}
                                            className="coc-btn-green rounded-lg px-4 py-1.5 font-supercell text-[11px]"
                                        >
                                            Select All
                                        </button>
                                        <button
                                            type="button"
                                            onClick={deselectAllEquipment}
                                            className="coc-btn-stone rounded-lg px-4 py-1.5 font-supercell text-[11px]"
                                        >
                                            Clear All
                                        </button>
                                    </div>
                                </div>

                                {equipmentGroups.length === 0 ? (
                                    <div className="coc-row-cream rounded-xl p-6 text-center">
                                        <p className="coc-text font-supercell text-sm">
                                            No Hero Equipment found
                                        </p>
                                        <p className="mt-1 text-xs font-bold text-[#5a5145]">
                                            This player does not have any equipment returned by the API.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {equipmentGroups.map((group) => (
                                            <div
                                                key={group.heroName}
                                                className="coc-tray-stone rounded-xl p-2.5 sm:p-3"
                                            >
                                                <div className="mb-2.5 flex items-center gap-2">
                                                    {group.heroName !== "Other Equipment" && (
                                                        <div className="h-9 w-8 shrink-0 overflow-hidden rounded-md border-2 border-[#2a2520] bg-gradient-to-b from-[#3b4d6b] to-[#1e2636]">
                                                            <Image
                                                                src={`/images/heroes/icons/${group.heroName}.png`}
                                                                alt={group.heroName.replaceAll("_", " ")}
                                                                width={28}
                                                                height={36}
                                                                className="h-full w-full object-contain"
                                                            />
                                                        </div>
                                                    )}
                                                    <h3 className="coc-text font-supercell text-xs tracking-wide sm:text-sm">
                                                        {group.heroName.replaceAll("_", " ")}
                                                    </h3>
                                                    <span className="coc-stat-pill rounded px-1.5 py-0.5 text-[10px] font-black text-[#3b342b]">
                                                        {group.items.length}
                                                    </span>
                                                </div>

                                                <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
                                                    {group.items.map((equipment) => {
                                                        const maxLevel =
                                                            equipment.maxLevel ?? 33;
                                                        return (
                                                            <EquipmentCard
                                                                key={equipment.name}
                                                                equipment={equipment}
                                                                selected={
                                                                    selectedEquipment[
                                                                    equipment.name
                                                                    ] === true
                                                                }
                                                                targetLevel={Math.min(
                                                                    targetLevels[
                                                                    equipment.name
                                                                    ] ?? maxLevel,
                                                                    maxLevel
                                                                )}
                                                                onToggle={() =>
                                                                    toggleEquipment(
                                                                        equipment.name
                                                                    )
                                                                }
                                                                onTargetChange={(
                                                                    value
                                                                ) =>
                                                                    setTargetLevels(
                                                                        (previous) => ({
                                                                            ...previous,
                                                                            [equipment.name]:
                                                                                value,
                                                                        })
                                                                    )
                                                                }
                                                            />
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Sticky Bottom Dark Ore Storage Bar (Exact Screenshot 3 bottom bar) */}
                    <div className="sticky bottom-0 z-30 border-t-2 border-[#2a2622] bg-gradient-to-b from-[#6e6964] to-[#524e49] px-3 py-2.5 sm:px-6">
                        <div className="coc-ore-bar mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-2.5 rounded-full px-3 py-1.5 sm:gap-5 sm:px-5">
                            {oreInfo.map((ore) => (
                                <div
                                    key={ore.key}
                                    className="coc-ore-pill flex items-center gap-2 rounded-full px-3 py-1"
                                >
                                    <Image
                                        src={ore.image}
                                        alt={ore.name}
                                        width={28}
                                        height={28}
                                        className="h-6 w-6 object-contain drop-shadow-[0_2px_3px_rgba(0,0,0,0.6)] sm:h-7 sm:w-7"
                                    />
                                    <span className="coc-text-sm font-supercell text-xs tabular-nums sm:text-sm">
                                        {formatNumber(requiredOres[ore.key])}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
