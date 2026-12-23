"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Rewards from "@/lib/journeyRewards";
import { normalizeTag } from "@/lib/tags";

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
        let cancelled = false;
        const savedTag = localStorage.getItem("clashJourneyPlayerTag");

        if (savedTag) {
            const savedData = localStorage.getItem("clashJourneyPlayerData");
            if (savedData) {
                try {
                    const savedPlayer = JSON.parse(savedData);
                    queueMicrotask(() => {
                        if (!cancelled) setPlayer(savedPlayer);
                    });
                } catch {
                    localStorage.removeItem("clashJourneyPlayerData");
                }
            }
            queueMicrotask(() => {
                if (!cancelled) loadPlayer(savedTag, true);
            });
        }

        return () => {
            cancelled = true;
            abortRef.current?.abort();
        };
    }, [loadPlayer]);

    const equipment = player?.heroEquipment || [];
    const getEquipment = (name) =>
        equipment.find((item) => item.name.toLowerCase() === name.toLowerCase());

    const ownedCount = Rewards.filter((reward) => getEquipment(reward.name)).length;
    const previewMode = !player;

    const { totalHeroLevel, maxHeroLevel, heroesList } = useMemo(() => {
        const list = (player?.heroes || []).filter(
            (h) => !h.village || h.village === "home"
        );
        const total = list.reduce((sum, h) => sum + (h.level || 0), 0);
        const max = list.reduce((sum, h) => sum + (h.maxLevel || 0), 0);
        return { totalHeroLevel: total, maxHeroLevel: max, heroesList: list };
    }, [player]);

    return (
        <main className="min-h-screen flex-1 px-2 pb-6 pt-0 sm:px-4">
            <div className="coc-window-metal mx-auto max-w-7xl rounded-b-2xl border-t-0 p-2 sm:p-3">
                <div className="overflow-hidden rounded-xl border-2 border-[#3e3a36]">
                    {/* Dark illuminated showcase header */}
                    <div className="bg-gradient-to-b from-[#172133] via-[#222f46] to-[#1a1816] px-4 py-5 text-center sm:px-6">
                        <h1 className="coc-text font-supercell text-xl tracking-wide sm:text-3xl">
                            Hero Journey Rewards
                        </h1>
                        <p className="mt-1.5 text-xs font-semibold text-[#e6dfd3]/85 sm:text-sm">
                            Track your milestone equipment unlocks across your total Hero levels.
                        </p>

                        {player && !loading && (
                            <div className="mt-4 flex flex-col items-center gap-3">
                                <div className="flex flex-wrap items-center justify-center gap-2.5">
                                    <div className="coc-ore-pill rounded-xl px-4 py-2 text-left">
                                        <p className="coc-text-sm font-supercell text-sm">
                                            {player.name}
                                        </p>
                                        <p className="font-mono text-[11px] font-bold text-[#d4cfc4]">
                                            {player.tag}
                                        </p>
                                    </div>
                                    <div className="coc-ore-pill rounded-xl px-4 py-2 text-center">
                                        <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#d4cfc4]">
                                            Hero Level
                                        </p>
                                        <p className="coc-text-sm font-supercell text-sm text-[#ffe26b]">
                                            {totalHeroLevel}
                                            {maxHeroLevel > 0 ? ` / ${maxHeroLevel}` : ""}
                                        </p>
                                    </div>
                                    <div className="coc-ore-pill rounded-xl px-4 py-2 text-center">
                                        <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#d4cfc4]">
                                            Owned
                                        </p>
                                        <p className="coc-text-sm font-supercell text-sm text-[#b6ec4f]">
                                            {ownedCount} / {Rewards.length}
                                        </p>
                                    </div>
                                </div>

                                {heroesList.length > 0 && (
                                    <div className="flex flex-wrap justify-center gap-1.5">
                                        {heroesList.map((hero) => (
                                            <div
                                                key={hero.name}
                                                className="coc-ore-pill flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px]"
                                            >
                                                <span className="font-bold text-[#ece7dc]">
                                                    {hero.name}
                                                </span>
                                                <span className="coc-level-badge-max rounded px-1.5 py-0.5 font-supercell text-[9px]">
                                                    {hero.level}
                                                </span>
                                                {hero.maxLevel > 0 && (
                                                    <span className="font-mono text-[10px] text-[#bdb6a8]">
                                                        /{hero.maxLevel}
                                                    </span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {error && (
                            <p
                                role="alert"
                                className="mx-auto mt-4 max-w-2xl rounded-xl border-2 border-[#6e1212] bg-gradient-to-b from-[#e84545] to-[#b51d1d] p-3 text-center font-supercell text-xs text-white"
                            >
                                {error}
                            </p>
                        )}
                    </div>

                    {/* Light warm-grey Rewards Track Tray */}
                    <div className="coc-surface-stone-tray border-x-0 border-b-0 p-3 sm:p-5">
                        {loading && (
                            <div
                                role="status"
                                aria-live="polite"
                                className="h-56 animate-pulse rounded-xl border-2 border-[#8c887f] bg-[#c7c5be]"
                            >
                                <span className="sr-only">Loading player data…</span>
                            </div>
                        )}

                        {!player && !loading && !error && (
                            <div className="coc-row-cream mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3">
                                <p className="text-xs font-extrabold text-[#4c4539] sm:text-sm">
                                    Preview mode — search for a player on the Players tab to track your progress.
                                </p>
                                <Link
                                    href="/"
                                    className="coc-btn-green rounded-lg px-4 py-2 font-supercell text-[11px]"
                                >
                                    Search Player →
                                </Link>
                            </div>
                        )}

                        {!loading && (
                            <div className="coc-tray-stone rounded-xl p-3 sm:p-4">
                                <div className="relative overflow-x-auto py-3">
                                    <div className="flex min-w-max">
                                        {Rewards.map((reward, index) => {
                                            const owned = player ? getEquipment(reward.name) : null;
                                            const available = player
                                                ? totalHeroLevel >= reward.points
                                                : false;
                                            const segStart = index === 0 ? 0 : Rewards[index - 1].points;
                                            const segEnd = reward.points;
                                            const segSpan = Math.max(1, segEnd - segStart);
                                            const milestoneLv = segEnd;
                                            const pxPerPoint = 5.5;
                                            const minColWidth = 94;
                                            const maxColWidth = 180;
                                            const colWidth = Math.min(
                                                maxColWidth,
                                                Math.max(minColWidth, Math.round(segSpan * pxPerPoint))
                                            );
                                            const segFillPct = player
                                                ? Math.min(
                                                    100,
                                                    Math.max(0, ((totalHeroLevel - segStart) / segSpan) * 100)
                                                )
                                                : 0;
                                            const reached = player ? totalHeroLevel >= segEnd : false;
                                            const isCurrent =
                                                player && totalHeroLevel >= segStart && totalHeroLevel < segEnd;

                                            const tileClass = owned
                                                ? "coc-tile-gold"
                                                : available
                                                    ? "coc-tile-blue"
                                                    : "coc-tile-gray";

                                            return (
                                                <div
                                                    key={reward.name}
                                                    style={{ width: `${colWidth}px` }}
                                                    className="relative flex shrink-0 flex-col items-center justify-between"
                                                >
                                                    <div className="flex w-full flex-col items-center">
                                                        <div
                                                            className={`relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl p-1 transition hover:scale-105 ${tileClass}`}
                                                        >
                                                            {(owned || available) && (
                                                                <span
                                                                    aria-hidden="true"
                                                                    className="pointer-events-none absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-white/35 to-transparent"
                                                                />
                                                            )}
                                                            <Image
                                                                src={`/images/hero-journey-rewards/${reward.name}.png`}
                                                                alt={reward.name}
                                                                width={70}
                                                                height={70}
                                                                className={`relative z-10 h-16 w-16 object-contain drop-shadow-[0_2px_3px_rgba(0,0,0,0.5)] ${!available && !owned ? "opacity-40 grayscale" : ""
                                                                    }`}
                                                            />
                                                            {owned && (
                                                                <div className="absolute right-1 top-1 z-20 flex h-5 w-5 items-center justify-center rounded-full border border-[#203b09] bg-gradient-to-b from-[#b6ec4f] to-[#5aa314] text-[10px] font-black text-white shadow">
                                                                    ✓
                                                                </div>
                                                            )}
                                                        </div>

                                                        <p className="coc-text-sm mt-2 font-supercell text-xs">
                                                            {reward.points}
                                                        </p>

                                                        <p className="mt-0.5 px-1 text-center text-[10px] font-extrabold leading-tight text-[#3d362d]">
                                                            {reward.name}
                                                        </p>

                                                        <span
                                                            className={`mt-1 rounded px-2 py-0.5 font-supercell text-[9px] ${previewMode
                                                                ? "coc-stat-pill text-[#5c5448]"
                                                                : owned
                                                                    ? "coc-level-badge-max"
                                                                    : available
                                                                        ? "coc-btn-green"
                                                                        : "coc-level-badge opacity-70"
                                                                }`}
                                                        >
                                                            {previewMode
                                                                ? "Preview"
                                                                : owned
                                                                    ? `Lv. ${owned.level}`
                                                                    : available
                                                                        ? "Ready"
                                                                        : "Locked"}
                                                        </span>
                                                    </div>

                                                    {/* Horizontal CoC progress track */}
                                                    <div className="relative mt-5 flex w-full flex-col items-center">
                                                        <div className="relative h-3 w-full overflow-hidden border-y-2 border-[#2a2520] bg-[#4c463f] shadow-[inset_0_2px_2px_rgba(0,0,0,0.45)]">
                                                            <div
                                                                className="relative h-full bg-gradient-to-b from-[#b6ec4f] via-[#73c421] to-[#4f920e] transition-all duration-500"
                                                                style={{ width: `${segFillPct}%` }}
                                                            >
                                                                <span
                                                                    aria-hidden="true"
                                                                    className="pointer-events-none absolute inset-x-0 top-0 h-[40%] bg-white/35"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div
                                                            className={`-mt-4 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#2a2520] shadow ${reached
                                                                ? "bg-gradient-to-b from-[#ffe26b] to-[#cf8204]"
                                                                : isCurrent
                                                                    ? "bg-[#b6ec4f]"
                                                                    : "bg-[#8f8980]"
                                                                }`}
                                                        >
                                                            {isCurrent && (
                                                                <span className="h-2 w-2 rounded-full bg-white" />
                                                            )}
                                                        </div>
                                                        <span
                                                            className={`mt-1 font-supercell text-[9px] ${reached ? "text-[#9c6300]" : "text-[#5a5347]"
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

                                {/* Bottom Collection Bar */}
                                <div className="mt-4 border-t-2 border-[#b4afa2] pt-3">
                                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                        <span className="font-supercell text-[11px] text-[#3b342b]">
                                            Hero Equipment Collection
                                        </span>
                                        <span className="font-supercell text-[11px] text-[#5e8f13]">
                                            {previewMode
                                                ? "Enter tag to track"
                                                : `${ownedCount} / ${Rewards.length} Owned • Hero Lv. ${totalHeroLevel}${maxHeroLevel > 0 ? `/${maxHeroLevel}` : ""}`}
                                        </span>
                                    </div>
                                    <div className="mt-2 h-3.5 overflow-hidden rounded-full border-2 border-[#2a2520] bg-[#4c463f] shadow-[inset_0_2px_3px_rgba(0,0,0,0.55)]">
                                        <div
                                            className={`relative h-full transition-all duration-500 ${ownedCount >= Rewards.length && !previewMode
                                                ? "bg-gradient-to-b from-[#ffe26b] via-[#f5b316] to-[#cf8204]"
                                                : "bg-gradient-to-b from-[#b6ec4f] via-[#73c421] to-[#4f920e]"
                                                }`}
                                            style={{
                                                width: previewMode
                                                    ? "0%"
                                                    : `${(ownedCount / Rewards.length) * 100}%`,
                                            }}
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="pointer-events-none absolute inset-x-0 top-0 h-[40%] bg-white/35"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
