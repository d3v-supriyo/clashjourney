import SafeImage from "./SafeImage";

// Exact match to official Clash of Clans Laboratory portrait cards (New Reference 1)
export default function LevelItem({
  item,
  isSuperTroop = false,
  troopLevels,
  superTroopBaseMap,
  townHallLevel,
  builderHallLevel,
}) {
  const hallKey =
    item.village === "builderBase"
      ? `bh${builderHallLevel}`
      : `th${townHallLevel}`;
  const localTroopName = superTroopBaseMap?.[item.name] ?? item.name;
  const localMaxLevel = troopLevels?.[hallKey]?.[localTroopName];
  const maxLevel = Math.max(
    1,
    localMaxLevel !== undefined && localMaxLevel !== null
      ? Number(localMaxLevel)
      : item.maxLevel ?? 1
  );
  const currentLevel = Math.max(0, Math.min(item.level ?? 0, maxLevel));
  const isMaxed = currentLevel >= maxLevel;
  const progress = Math.min(100, (currentLevel / maxLevel) * 100);

  return (
    <div
      title={
        isSuperTroop
          ? item.name
          : `${item.name} — Level ${currentLevel} / ${maxLevel}`
      }
      className="group flex flex-col items-center"
    >
      {/* Laboratory Sky-Blue (or Gold for Super/Max) Portrait Card */}
      <div
        className={`relative aspect-square w-full overflow-hidden rounded-xl transition-transform duration-200 group-hover:-translate-y-0.5 ${isSuperTroop || isMaxed ? "coc-lab-card-max" : "coc-lab-card"
          }`}
      >
        {/* Top sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[36%] bg-gradient-to-b from-white/45 to-transparent"
        />

        {/* Unit Portrait */}
        <SafeImage
          src={`/images/troops/${item.name}.png`}
          width={96}
          height={96}
          alt={item.name}
          className="relative z-10 h-full w-full object-contain p-1 pb-4 drop-shadow-[0_3px_3px_rgba(0,0,0,0.35)] transition-transform duration-200 group-hover:scale-108"
        />

        {/* Left-lower iconic black square level badge (gold when maxed) */}
        {!isSuperTroop && (
          <span
            className={`absolute bottom-5 left-1 z-20 flex min-w-6 items-center justify-center rounded px-1 py-0.5 font-supercell text-[10px] leading-none sm:text-[11px] ${isMaxed ? "coc-level-badge-max" : "coc-level-badge"
              }`}
          >
            {currentLevel}
          </span>
        )}

        {/* Maxed green check badge */}
        {!isSuperTroop && isMaxed && (
          <span
            aria-label="Max level"
            className="absolute right-1 top-1 z-20 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-[#203b09] bg-gradient-to-b from-[#b6ec4f] to-[#5aa314] text-[9px] font-black text-white shadow"
          >
            ✓
          </span>
        )}

        {/* Bottom Lab progress / outlined label strip (like cost row in Reference 1) */}
        {!isSuperTroop && (
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/75 via-black/45 to-transparent px-1 pb-1 pt-2">
            <div className="flex items-center justify-center">
              <span className="coc-text-sm font-supercell text-[9px] leading-none tracking-wide sm:text-[10px]">
                {isMaxed ? "MAX!" : `${currentLevel}/${maxLevel}`}
              </span>
            </div>
            <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full border border-black/80 bg-[#1a1816]/90">
              <div
                className={`relative h-full transition-all duration-500 ${isMaxed
                  ? "bg-gradient-to-b from-[#ffe97d] to-[#e09800]"
                  : "bg-gradient-to-b from-[#b6ec4f] to-[#5aa314]"
                  }`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Unit name neatly below card */}
      <p className="mt-1 w-full truncate text-center text-[11px] font-extrabold leading-tight text-[#3d352c]">
        {item.name}
      </p>
    </div>
  );
}
