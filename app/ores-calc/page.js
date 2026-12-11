
"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import EQUIPMENTS_FILTER from "@/lib/equipmentsFilter";
import { oreCosts, oreInfo } from "@/lib/oreCosts";

const formatNumber = (number) =>
    new Intl.NumberFormat("en-US").format(number);

function normalizeTag(raw) {
    const cleaned = raw
        .trim()
        .replace(/^#/, "")
        .toUpperCase()
        .replace(/O/g, "0");

    return cleaned ? `#${cleaned}` : "";
}

// Calculate the cost for one equipment item.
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

function OreIcon({ ore, amount, large = false }) {
    return (
        <div className="flex min-w-0 items-center gap-2">
            <Image
                src={ore.image}
                alt={ore.name}
                width={large ? 42 : 30}
                height={large ? 42 : 30}
                className={large ? "h-10 w-10 object-contain" : "h-8 w-8 object-contain"}
            />
            <div className="min-w-0">
                <p className={`font-extrabold text-white ${large ? "text-2xl sm:text-3xl" : "text-base"}`}>
                    {formatNumber(amount)}
                </p>
                <p className="text-xs text-slate-400">{ore.name}</p>
            </div>
        </div>
    );
}

function EquipmentCard({
    equipment,
    selected,
    targetLevel,
    onToggle,
    onTargetChange,
}) {
    const currentLevel = equipment.level ?? 1;
    const maxLevel = equipment.maxLevel ?? 33;

    const cost = calculateEquipmentCost(
        currentLevel,
        targetLevel
    );

    const isMaxed = currentLevel >= maxLevel;

    return (
        <div
            className={`rounded-xl border p-3 transition ${selected
                ? "border-amber-400/60 bg-[#293244]"
                : "border-white/10 bg-[#202838] opacity-70"
                }`}
        >
            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    checked={selected}
                    onChange={onToggle}
                    disabled={isMaxed}
                    className="h-4 w-4 accent-amber-400"
                    aria-label={`Include ${equipment.name} in calculation`}
                />

                <div className="relative h-14 w-14 shrink-0 rounded-lg bg-slate-700 p-1">
                    <Image
                        src={`/images/HeroEquipments/${equipment.name}.png`}
                        alt={equipment.name}
                        fill
                        sizes="56px"
                        className="object-contain p-1"
                    />
                </div>

                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-white">
                        {equipment.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                        Current Level:{" "}
                        <span className="font-bold text-amber-400">
                            {currentLevel}
                        </span>
                        {" / "}
                        {maxLevel}
                    </p>
                    {isMaxed && (
                        <p className="mt-1 text-xs font-bold text-emerald-400">
                            MAX LEVEL
                        </p>
                    )}
                </div>

                <div className="w-24 shrink-0">
                    <label className="mb-1 block text-[11px] text-slate-400">
                        Target Level
                    </label>
                    <select
                        value={targetLevel}
                        disabled={!selected || isMaxed}
                        onChange={(event) =>
                            onTargetChange(Number(event.target.value))
                        }
                        className="w-full rounded-lg bg-[#171B27] px-2 py-2 text-sm font-bold text-white outline-none focus:ring-2 focus:ring-amber-400 disabled:opacity-50"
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
                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                    {oreInfo.map((ore) => (
                        <div key={ore.key} className="flex items-center gap-1">
                            <Image
                                src={ore.image}
                                alt={ore.name}
                                width={22}
                                height={22}
                                className="h-5 w-5 object-contain"
                            />
                            <span className="text-xs font-bold text-slate-200">
                                {formatNumber(cost[ore.key])}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function OresCalc() {
    const [playerTag, setPlayerTag] = useState("");
    const [player, setPlayer] = useState(null);
    const [playerLoading, setPlayerLoading] = useState(false);
    const [playerError, setPlayerError] = useState("");

    const [selectedEquipment, setSelectedEquipment] = useState({});
    const [targetLevels, setTargetLevels] = useState({});

    const loadPlayer = useCallback(async (rawTag) => {
        const tag = normalizeTag(rawTag);

        if (!tag) {
            setPlayerError("Please enter a player tag.");
            return;
        }

        setPlayerTag(tag);

        try {
            setPlayerLoading(true);
            setPlayerError("");

            const res = await fetch(
                `/api/player?tag=${encodeURIComponent(tag)}`
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(
                    data.error || "Failed to load player."
                );
            }

            setPlayer(data);
            setPlayerTag(data.tag || tag);

            // Remember the last successfully loaded player.
            localStorage.setItem("pTag", JSON.stringify({ tag: data.tag || tag, expiry: Date.now() + 300000 }));
            // Reset selections and targets for the newly loaded player.
            setSelectedEquipment({});
            setTargetLevels({});
        } catch (error) {
            setPlayer(null);
            setPlayerError(error.message || "Something went wrong.");
        } finally {
            setPlayerLoading(false);
        }
    }, []);

    // Automatically load the last player searched on the Home page.
    useEffect(() => {
        const savedTag = localStorage.getItem("pTag");
        if (!savedTag) return;

        try {
            const saved = JSON.parse(savedTag);

            if (
                typeof saved.tag !== "string" ||
                typeof saved.expiry !== "number" ||
                Date.now() >= saved.expiry
            ) {
                localStorage.removeItem("pTag");
                return;
            }

            const restoreTimer = setTimeout(() => {
                loadPlayer(saved.tag);
            }, 0);

            return () => clearTimeout(restoreTimer);
        } catch {
            localStorage.removeItem("pTag");
        }
    }, [loadPlayer]);

    // Build equipment groups using the same mapping as the player page.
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

                return {
                    heroName,
                    items,
                };
            })
            .filter((group) => group.items.length > 0);

        // Include any owned equipment not present in EQUIPMENTS_FILTER.
        const knownNames = new Set(
            Object.values(EQUIPMENTS_FILTER).flat()
        );

        const otherItems = ownedEquipment.filter(
            (item) => !knownNames.has(item.name)
        );

        if (otherItems.length > 0) {
            groups.push({
                heroName: "Other Equipment",
                items: otherItems,
            });
        }

        return groups;
    }, [player]);

    // Sum the ore costs for all selected equipment.
    const requiredOres = useMemo(() => {
        return equipmentGroups.reduce(
            (total, group) => {
                group.items.forEach((equipment) => {
                    const name = equipment.name;
                    const currentLevel = equipment.level ?? 1;
                    const maxLevel = equipment.maxLevel ?? 33;

                    const selected = selectedEquipment[name] === true;

                    if (!selected) return;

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
            group.items.filter(
                item => selectedEquipment[item.name] === true
            ).length,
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
        <main className="mx-auto mb-8 w-full max-w-5xl px-3 py-4 sm:px-5">
            <div className="rounded-[22px] border border-[#3A4050] bg-[#171B27] p-3 shadow-xl sm:p-5">

                {/* Header */}
                <header className="mb-5 text-center">
                    <h1 className="font-supercell text-xl font-bold text-amber-400 sm:text-2xl">
                        ORES CALCULATOR
                    </h1>
                    <p className="mt-2 text-xs text-slate-400 sm:text-sm">
                        Calculate upgrade costs using your actual Hero Equipment.
                    </p>
                </header>

                {/* Player search */}
                <section className="mb-5 rounded-xl bg-[#202838] p-3 sm:p-4">
                    <form
                        onSubmit={(event) => {
                            event.preventDefault();
                            loadPlayer(playerTag);
                        }}
                        className="flex flex-col gap-2 sm:flex-row"
                    >
                        <input
                            type="text"
                            value={playerTag}
                            onChange={(event) =>
                                setPlayerTag(event.target.value)
                            }
                            placeholder="Enter player tag (e.g. #9GLGC9R2V)"
                            className="min-w-0 flex-1 rounded-lg border border-slate-600 bg-[#171B27] px-3 py-3 text-sm text-white outline-none focus:border-amber-400"
                        />

                        <button
                            type="submit"
                            disabled={playerLoading}
                            className="rounded-lg bg-amber-400 px-5 py-3 text-sm font-extrabold text-black transition hover:bg-amber-300 disabled:opacity-50"
                        >
                            {playerLoading ? "Loading..." : "Load Player"}
                        </button>
                    </form>

                    {playerError && (
                        <p className="mt-3 text-sm text-red-400">
                            {playerError}
                        </p>
                    )}

                    {playerLoading && (
                        <p className="mt-3 text-center text-xs text-slate-400">
                            Loading player equipment...
                        </p>
                    )}

                    {player && !playerLoading && (
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                            <div>
                                <p className="font-bold text-white">
                                    {player.name}
                                </p>
                                <p className="text-xs text-slate-400">
                                    {player.tag} · Town Hall {player.townHallLevel}
                                </p>
                            </div>
                            <span className="rounded-lg bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-400">
                                {player.heroEquipment?.length ?? 0} equipment owned
                            </span>
                        </div>
                    )}
                </section>

                {/* Ore totals */}
                <section className="mb-5">
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="text-base font-bold text-slate-100">
                            Total Required Ores
                        </h2>
                        <span className="text-xs text-slate-400">
                            {selectedCount} / {totalEquipmentCount} selected
                        </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                        {oreInfo.map((ore) => (
                            <div
                                key={ore.key}
                                className="flex min-w-0 flex-col items-center justify-center rounded-xl bg-[#293244] px-2 py-4"
                            >
                                <Image
                                    src={ore.image}
                                    alt={ore.name}
                                    width={48}
                                    height={48}
                                    className="h-10 w-10 object-contain sm:h-12 sm:w-12"
                                />
                                <p className="mt-2 text-lg font-extrabold text-white sm:text-2xl">
                                    {formatNumber(requiredOres[ore.key])}
                                </p>
                                <p className="mt-1 text-center text-[11px] text-slate-300 sm:text-xs">
                                    {ore.name}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="my-5 border-t border-[#3A4050]" />

                {/* Equipment list */}
                {!player && !playerLoading && (
                    <div className="rounded-xl bg-[#293244] p-6 text-center">
                        <p className="text-lg font-bold text-white">
                            Load your Clash of Clans player
                        </p>
                        <p className="mt-2 text-sm text-slate-400">
                            Your owned Hero Equipment and current levels will appear here.
                        </p>
                    </div>
                )}

                {player && !playerLoading && (
                    <section>
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                            <h2 className="text-base font-bold text-slate-100">
                                Your Hero Equipment
                            </h2>

                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={selectAllEquipment}
                                    className="rounded-lg bg-[#293244] px-3 py-2 text-xs font-bold text-amber-400 hover:bg-[#354158]"
                                >
                                    Select All
                                </button>
                                <button
                                    type="button"
                                    onClick={deselectAllEquipment}
                                    className="rounded-lg bg-[#293244] px-3 py-2 text-xs font-bold text-slate-300 hover:bg-[#354158]"
                                >
                                    Clear All
                                </button>
                            </div>
                        </div>

                        {equipmentGroups.length === 0 ? (
                            <div className="rounded-xl bg-[#293244] p-6 text-center">
                                <p className="font-bold text-white">
                                    No Hero Equipment found
                                </p>
                                <p className="mt-2 text-sm text-slate-400">
                                    This player does not have any equipment returned by the API.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {equipmentGroups.map((group) => (
                                    <div key={group.heroName}>
                                        <div className="mb-2 flex items-center gap-2">
                                            {group.heroName !== "Other Equipment" && (
                                                <Image
                                                    src={`/images/heroes/icons/${group.heroName}.png`}
                                                    alt={group.heroName.replaceAll("_", " ")}
                                                    width={28}
                                                    height={36}
                                                    className="h-8 w-7 object-contain"
                                                />
                                            )}
                                            <h3 className="text-sm font-bold text-amber-400">
                                                {group.heroName.replaceAll("_", " ")}
                                            </h3>
                                            <span className="text-xs text-slate-500">
                                                ({group.items.length})
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
                                            {group.items.map((equipment) => {
                                                const currentLevel = equipment.level ?? 1;
                                                const maxLevel = equipment.maxLevel ?? 33;

                                                return (
                                                    <EquipmentCard
                                                        key={equipment.name}
                                                        equipment={equipment}
                                                        selected={
                                                            selectedEquipment[equipment.name] === true
                                                        }
                                                        targetLevel={Math.min(
                                                            targetLevels[equipment.name] ?? maxLevel,
                                                            maxLevel
                                                        )}
                                                        onToggle={() =>
                                                            toggleEquipment(equipment.name)
                                                        }
                                                        onTargetChange={(value) =>
                                                            setTargetLevels((previous) => ({
                                                                ...previous,
                                                                [equipment.name]: value,
                                                            }))
                                                        }
                                                    />
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <p className="mt-4 text-xs text-slate-500">
                            Select the equipment you want to upgrade and choose a target level for each item. The totals update automatically.
                        </p>
                    </section>
                )}

                <p className="mt-6 text-center text-xs text-slate-500">
                    Clash Journey · Hero Equipment Ore Calculator
                </p>
            </div>
        </main>
    );
}
