"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

const rewards = [
    { th: 9, points: 20, name: "Spiky Ball" },
    { th: 10, points: 50, name: "Frozen Arrow" },
    { th: 11, points: 99, name: "Dark Crown" },
    { th: 12, points: 150, name: "Fireball" },
    { th: 12, points: 180, name: "Snake Bracelet" },
    { th: 12, points: 203, name: "Magic Mirror" },
    { th: 13, points: 250, name: "Rocket Spear" },
    { th: 14, points: 302, name: "Meteor Staff" },
    { th: 15, points: 354, name: "Lavaloon Puppet" },
    { th: 16, points: 373, name: "Rocket Backpack" },
    { th: 17, points: 425, name: "Electro Boots" },
    { th: 18, points: 452, name: "Stick Horse" },
];

function normalizeTag(raw) {
    const cleaned = raw
        .trim()
        .replace(/^#/, "")
        .toUpperCase()
        .replace(/O/g, "0");

    return cleaned ? `#${cleaned}` : "";
}

export default function HeroesJourney() {
    const [player, setPlayer] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const abortRef = useRef(null);

    const loadPlayer = useCallback(async (rawTag, background = false) => {
        const tag = normalizeTag(rawTag);

        if (!tag) {
            setError("Please enter a player tag.");
            return;
        }

        abortRef.current?.abort();

        const controller = new AbortController();
        abortRef.current = controller;

        try {
            if (!background) setLoading(true);
            setError("");

            const res = await fetch(
                `/api/player?tag=${encodeURIComponent(tag)}`,
                { signal: controller.signal }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to load player.");
            }

            setPlayer(data);
            localStorage.setItem("clashJourneyPlayerData", JSON.stringify(data));
            localStorage.setItem("clashJourneyPlayerTag", data.tag || tag);
        } catch (err) {
            if (err.name === "AbortError") return;

            if (!background) setPlayer(null);
            setError(err.message || "Something went wrong.");
        } finally {
            if (abortRef.current === controller) {
                abortRef.current = null;
                if (!background) setLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        const savedTag = localStorage.getItem("clashJourneyPlayerTag");

        if (savedTag) {
            const savedData = localStorage.getItem("clashJourneyPlayerData");
            if (savedData) {
                try {
                    setPlayer(JSON.parse(savedData));
                } catch {
                    localStorage.removeItem("clashJourneyPlayerData");
                }
            }
            loadPlayer(savedTag, true);
        }

        return () => {
            abortRef.current?.abort();
        };
    }, [loadPlayer]);

    const equipment = player?.heroEquipment || [];

    const getEquipment = (name) =>
        equipment.find((item) => item.name.toLowerCase() === name.toLowerCase());

    const ownedCount = rewards.filter((reward) => getEquipment(reward.name)).length;
    const previewMode = !player;

    const { totalHeroLevel, maxHeroLevel, heroesList } = useMemo(() => {
        const list = (player?.heroes || []).filter(
            (h) => !h.village || h.village === "home"
        );
        const total = list.reduce((sum, h) => sum + (h.level || 0), 0);
        const max = list.reduce((sum, h) => sum + (h.maxLevel || 0), 0);

        return {
            totalHeroLevel: total,
            maxHeroLevel: max,
            heroesList: list,
        };
    }, [player]);

    const timelineMax = maxHeroLevel > 0 ? maxHeroLevel : 400;

    return (
        <main className="mx-auto mb-8 w-full max-w-5xl px-3 py-4 sm:px-5">
            <div className="rounded-[22px] border border-[#3A4050] bg-[#171B27] p-3 text-slate-100 shadow-xl sm:p-5">
                {/* Header */}
                <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2">
                        <h1 className="font-supercell text-lg sm:text-xl">
                            Hero Journey
                        </h1>
                        <span className="text-xs text-neutral-500">
                            {ownedCount}/{rewards.length}
                        </span>
                    </div>
                    {player && (
                        <div className="flex items-center gap-3">
                            <div className="rounded-md border border-[#3A4050] bg-[#202124] px-2.5 py-1 text-xs">
                                <span className="text-neutral-400">Total Hero Lv. </span>
                                <span className="font-bold text-amber-400">
                                    {totalHeroLevel}
                                </span>
                                {maxHeroLevel > 0 && (
                                    <span className="text-neutral-500">
                                        {" "}
                                        / {maxHeroLevel}
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center gap-2">
                                <Image
                                    src={`/images/TownHall/Town Hall ${player.townHallLevel}.png`}
                                    alt="Town Hall"
                                    width={25}
                                    height={25}
                                    className="object-contain"
                                />
                                <span className="text-xs text-neutral-400">
                                    TH {player.townHallLevel}
                                </span>
                            </div>
                        </div>
                    )}
                </header>

                {/* Player Information */}
                {player && !loading && (
                    <div className="mb-4 flex items-center justify-between border-b border-[#3A4050] pb-3">
                        <div>
                            <p className="text-sm font-bold text-white">
                                {player.name}
                            </p>
                            <p className="mt-1 text-xs text-neutral-500">
                                {player.tag}
                            </p>
                        </div>
                        <div className="flex items-center gap-6 text-right">
                            <div>
                                <p className="text-sm font-bold text-amber-400">
                                    {totalHeroLevel}
                                    {maxHeroLevel > 0 ? ` / ${maxHeroLevel}` : ""}
                                </p>
                                <p className="text-[10px] text-neutral-500">
                                    Total Hero Level
                                </p>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-amber-400">
                                    {ownedCount}/{rewards.length}
                                </p>
                                <p className="text-[10px] text-neutral-500">
                                    Equipment Owned
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Error */}
                {error && (
                    <p
                        role="alert"
                        className="mx-auto mb-4 max-w-2xl rounded-lg bg-red-100 p-3 text-center text-sm font-semibold text-red-600"
                    >
                        {error}
                    </p>
                )}

                {/* Loading */}
                {loading && (
                    <div className="py-10 text-center text-sm text-neutral-400">
                        Loading player data...
                    </div>
                )}

                {/* Empty State */}
                {!player && !loading && !error && (
                    <div className="py-6 text-center text-sm text-neutral-500">
                        Search for a player on the home page to view their Hero Journey.
                    </div>
                )}

                {/* Merged Rewards + Total Hero Level Timeline */}
                {!loading && (
                    <section>
                        <div className="relative overflow-x-auto pb-5 scrollbar-thin scrollbar-thumb-neutral-700">
                            <div className="flex min-w-max">
                                {rewards.map((reward, index) => {
                                    const owned = player ? getEquipment(reward.name) : null;
                                    const available = player
                                        ? player.townHallLevel >= reward.th
                                        : false;

                                    const segStart = (index / rewards.length) * timelineMax;
                                    const segEnd = ((index + 1) / rewards.length) * timelineMax;
                                    const milestoneLv = Math.round(segEnd);

                                    const segFillPct = player
                                        ? Math.min(
                                            100,
                                            Math.max(
                                                0,
                                                ((totalHeroLevel - segStart) /
                                                    (segEnd - segStart)) *
                                                100
                                            )
                                        )
                                        : 0;

                                    const reached = player ? totalHeroLevel >= segEnd : false;
                                    const isCurrent =
                                        player &&
                                        totalHeroLevel >= segStart &&
                                        totalHeroLevel < segEnd;

                                    return (
                                        <div
                                            key={reward.name}
                                            className="relative flex w-20.25 shrink-0 flex-col items-center sm:w-22.5"
                                        >
                                            {/* Town Hall Milestone */}
                                            <div className="flex h-8 w-full items-start justify-center">
                                                <div className="flex items-center gap-1 rounded-md border border-[#353535] bg-[#202124] px-2 py-1">
                                                    <span className="text-[11px]">
                                                        🏛️
                                                    </span>
                                                    <span className="text-[11px] font-bold text-neutral-300">
                                                        {reward.th}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Vertical Divider */}
                                            <div className="absolute top-8 left-0 h-26.25 border-l border-dashed border-neutral-700/70" />

                                            {/* Equipment Card */}
                                            <div
                                                className={`relative flex h-18.5 w-18.5 items-center justify-center rounded-xl border bg-[#202123] transition-all hover:border-amber-400 sm:h-20.5 sm:w-20.5 ${owned
                                                    ? "border-amber-400/70"
                                                    : available
                                                        ? "border-[#414141]"
                                                        : "border-[#303030]"
                                                    }`}
                                            >
                                                <Image
                                                    src={`/images/HeroEquipments/${reward.name}.png`}
                                                    alt={reward.name}
                                                    width={70}
                                                    height={70}
                                                    className={`h-16.25 w-16.25 object-contain p-1 ${!available ? "opacity-30 grayscale" : ""
                                                        }`}
                                                />
                                                {owned && (
                                                    <div className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-[#111] bg-emerald-500 text-[11px] font-bold text-white">
                                                        ✓
                                                    </div>
                                                )}
                                            </div>

                                            {/* Points */}
                                            <p className="mt-2 text-sm font-bold text-white">
                                                {reward.points}
                                            </p>

                                            {/* Equipment Name */}
                                            <p className="mt-1 px-1 text-center text-[10px] leading-tight text-neutral-400">
                                                {reward.name}
                                            </p>

                                            {/* Ownership Status */}
                                            <p
                                                className={`mt-1 text-[9px] font-semibold ${previewMode
                                                    ? "text-neutral-500"
                                                    : owned
                                                        ? "text-emerald-400"
                                                        : available
                                                            ? "text-amber-400"
                                                            : "text-neutral-600"
                                                    }`}
                                            >
                                                {previewMode
                                                    ? "Preview"
                                                    : owned
                                                        ? `Lv. ${owned.level}`
                                                        : available
                                                            ? "Available"
                                                            : "Locked"}
                                            </p>

                                            {/* Merged Total Hero Level Timeline Segment */}
                                            <div className="relative mt-3 flex w-full flex-col items-center">
                                                <div className="relative h-1.5 w-full bg-[#252A38]">
                                                    <div
                                                        className="h-full bg-amber-400 transition-all duration-500"
                                                        style={{ width: `${segFillPct}%` }}
                                                    />
                                                </div>

                                                {/* Node at end of segment */}
                                                <div
                                                    className={`-mt-2.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${reached
                                                        ? "border-amber-200 bg-amber-400"
                                                        : isCurrent
                                                            ? "border-amber-400 bg-[#171B27]"
                                                            : "border-[#3A4050] bg-[#171B27]"
                                                        }`}
                                                >
                                                    {isCurrent && (
                                                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                                                    )}
                                                </div>

                                                <span
                                                    className={`mt-1 text-[9px] font-semibold ${reached
                                                        ? "text-amber-400"
                                                        : "text-neutral-500"
                                                        }`}
                                                >
                                                    Lv.{milestoneLv}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Hero Breakdown + Collection Progress */}
                        {heroesList.length > 0 && (
                            <div className="mb-3 flex flex-wrap gap-1.5 border-t border-[#3A4050] pt-3">
                                {heroesList.map((hero) => (
                                    <div
                                        key={hero.name}
                                        className="flex items-center gap-1.5 rounded-md border border-[#3A4050] bg-[#1B2030] px-2 py-1 text-[11px]"
                                    >
                                        <span className="text-neutral-300">
                                            {hero.name}
                                        </span>
                                        <span className="font-bold text-amber-400">
                                            {hero.level}
                                        </span>
                                        {hero.maxLevel > 0 && (
                                            <span className="text-neutral-500">
                                                /{hero.maxLevel}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="mt-2 border-t border-[#3A4050] pt-3">
                            <div className="flex items-center justify-between text-xs text-neutral-500">
                                <span>Hero Equipment Collection</span>
                                <span className="font-semibold text-neutral-300">
                                    {previewMode
                                        ? "Enter tag to track progress"
                                        : `${ownedCount} / ${rewards.length} Owned • Hero Lv. ${totalHeroLevel}${maxHeroLevel > 0 ? `/${maxHeroLevel}` : ""}`}
                                </span>
                            </div>
                            <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#292929]">
                                <div
                                    className="h-full rounded-full bg-amber-400 transition-all"
                                    style={{
                                        width: previewMode
                                            ? "0%"
                                            : `${(ownedCount / rewards.length) * 100}%`,
                                    }}
                                />
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}