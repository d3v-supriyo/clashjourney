
"use client";

import { useState } from "react";
import Image from "next/image";

const oreCosts = [
    { level: 2, shiny: 120, glowy: 0, starry: 0 },
    { level: 3, shiny: 240, glowy: 20, starry: 0 },
    { level: 4, shiny: 400, glowy: 0, starry: 0 },
    { level: 5, shiny: 600, glowy: 0, starry: 0 },
    { level: 6, shiny: 840, glowy: 100, starry: 0 },
    { level: 7, shiny: 1120, glowy: 0, starry: 0 },
    { level: 8, shiny: 1440, glowy: 0, starry: 0 },
    { level: 9, shiny: 1800, glowy: 200, starry: 10 },
    { level: 10, shiny: 1900, glowy: 0, starry: 0 },
    { level: 11, shiny: 2000, glowy: 0, starry: 0 },
    { level: 12, shiny: 2100, glowy: 400, starry: 20 },
    { level: 13, shiny: 2200, glowy: 0, starry: 0 },
    { level: 14, shiny: 2300, glowy: 0, starry: 0 },
    { level: 15, shiny: 2400, glowy: 600, starry: 30 },
    { level: 16, shiny: 2500, glowy: 0, starry: 0 },
    { level: 17, shiny: 2600, glowy: 0, starry: 0 },
    { level: 18, shiny: 2700, glowy: 600, starry: 50 },
    { level: 19, shiny: 2800, glowy: 0, starry: 0 },
    { level: 20, shiny: 2900, glowy: 0, starry: 0 },
    { level: 21, shiny: 3000, glowy: 600, starry: 100 },
    { level: 22, shiny: 3100, glowy: 0, starry: 0 },
    { level: 23, shiny: 3200, glowy: 0, starry: 0 },
    { level: 24, shiny: 3300, glowy: 600, starry: 120 },
    { level: 25, shiny: 3400, glowy: 0, starry: 0 },
    { level: 26, shiny: 3500, glowy: 0, starry: 0 },
    { level: 27, shiny: 3600, glowy: 600, starry: 150 },
    { level: 28, shiny: 3700, glowy: 0, starry: 0 },
    { level: 29, shiny: 3800, glowy: 0, starry: 0 },
    { level: 30, shiny: 3900, glowy: 760, starry: 135 },
    { level: 31, shiny: 4000, glowy: 0, starry: 0 },
    { level: 32, shiny: 4100, glowy: 0, starry: 0 },
    { level: 33, shiny: 4200, glowy: 790, starry: 140 },
];

const oreInfo = [
    {
        name: "Shiny Ore",
        key: "shiny",
        image: "/images/ores/Shiny Ore.png",
        total: 79760,
    },
    {
        name: "Glowy Ore",
        key: "glowy",
        image: "/images/ores/Glowy Ore.png",
        total: 5270,
    },
    {
        name: "Starry Ore",
        key: "starry",
        image: "/images/ores/Starry Ore.png",
        total: 755,
    },
];

const formatNumber = (number) =>
    new Intl.NumberFormat("en-US").format(number);

function OreSummaryCard({ ore }) {
    return (
        <div className="flex min-w-0 flex-col items-center justify-center rounded-xl bg-[#293244] px-3 py-4">
            <Image
                src={ore.image}
                alt={ore.name}
                width={64}
                height={64}
                className="h-14 w-14 object-contain"
            />

            <p className="mt-2 text-xl font-extrabold text-white">
                {formatNumber(ore.total)}
            </p>

            <p className="mt-1 text-sm text-slate-300">
                {ore.name}
            </p>
        </div>
    );
}

export default function OresCalculator() {
    const [currentLevel, setCurrentLevel] = useState(1);
    const [targetLevel, setTargetLevel] = useState(33);

    const requiredOres = oreCosts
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

    return (
        <main className="mx-auto mb-8 w-full max-w-5xl px-3 py-4 sm:px-5">
            <div className="rounded-[22px] border border-[#3A4050] bg-[#171B27] p-3 shadow-xl sm:p-4">

                {/* Header */}
                <header className="mb-3 text-center">
                    <h1 className="font-supercell text-xl font-bold text-amber-400 sm:text-2xl">
                        ORES CALCULATOR
                    </h1>

                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                        Calculate your Hero Equipment upgrade costs
                    </p>
                </header>

                {/* Ore Summary */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {oreInfo.map((ore) => (
                        <OreSummaryCard key={ore.key} ore={ore} />
                    ))}
                </div>

                {/* Divider */}
                <div className="my-5 border-t border-[#3A4050]" />

                {/* Calculator */}
                <section>
                    <h2 className="mb-4 text-left text-base font-bold text-slate-100">
                        Calculate Upgrade Cost
                    </h2>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                        {/* Current Level */}
                        <div className="text-left">
                            <label
                                htmlFor="current-level"
                                className="mb-1 block text-sm text-slate-300"
                            >
                                Current Level
                            </label>

                            <select
                                id="current-level"
                                value={currentLevel}
                                onChange={(e) => {
                                    const value = Number(e.target.value);
                                    setCurrentLevel(value);

                                    if (value >= targetLevel) {
                                        setTargetLevel(Math.min(33, value + 1));
                                    }
                                }}
                                className="w-full rounded-xl bg-[#293244] px-3 py-3 font-bold text-slate-100 outline-none transition focus:ring-2 focus:ring-amber-400"
                            >
                                {Array.from({ length: 33 }, (_, i) => i + 1).map(
                                    (level) => (
                                        <option key={level} value={level}>
                                            Level {level}
                                        </option>
                                    )
                                )}
                            </select>
                        </div>

                        {/* Target Level */}
                        <div className="text-left">
                            <label
                                htmlFor="target-level"
                                className="mb-1 block text-sm text-slate-300"
                            >
                                Target Level
                            </label>

                            <select
                                id="target-level"
                                value={targetLevel}
                                onChange={(e) =>
                                    setTargetLevel(Number(e.target.value))
                                }
                                className="w-full rounded-xl bg-[#293244] px-3 py-3 font-bold text-slate-100 outline-none transition focus:ring-2 focus:ring-amber-400"
                            >
                                {Array.from(
                                    { length: 33 - currentLevel },
                                    (_, i) => currentLevel + i + 1
                                ).map((level) => (
                                    <option key={level} value={level}>
                                        Level {level}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Result */}
                    <div className="mt-3 rounded-xl bg-[#293244] p-4 text-left">
                        <p className="text-sm font-bold text-amber-400">
                            Total required ores
                        </p>

                        <div className="mt-3">
                            <div className="flex items-center gap-3">
                                <Image
                                    src="/images/ores/Shiny Ore.png"
                                    alt="Shiny Ore"
                                    width={36}
                                    height={36}
                                    className="h-9 w-9 object-contain"
                                />

                                <div>
                                    <p className="text-2xl font-extrabold text-white sm:text-3xl">
                                        {formatNumber(requiredOres.shiny)}
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        Shiny Ore
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-600/60 pt-3">
                                <div className="flex items-center gap-2">
                                    <Image
                                        src="/images/ores/Glowy Ore.png"
                                        alt="Glowy Ore"
                                        width={30}
                                        height={30}
                                        className="h-8 w-8 object-contain"
                                    />
                                    <div>
                                        <p className="font-bold text-white">
                                            {formatNumber(requiredOres.glowy)}
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            Glowy Ore
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Image
                                        src="/images/ores/Starry Ore.png"
                                        alt="Starry Ore"
                                        width={30}
                                        height={30}
                                        className="h-8 w-8 object-contain"
                                    />
                                    <div>
                                        <p className="font-bold text-white">
                                            {formatNumber(requiredOres.starry)}
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            Starry Ore*
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <p className="mt-4 text-xs text-slate-400">
                            Level {currentLevel} → Level {targetLevel}
                        </p>
                    </div>

                    <p className="mt-3 text-left text-xs text-slate-400">
                        *Starry Ore is required only for Epic and Legendary equipment.
                    </p>
                </section>

                {/* Footer */}
                <p className="mt-5 text-center text-xs text-slate-500">
                    Clash Journey · Hero Equipment Ore Calculator
                </p>
            </div>
        </main>
    );
}
