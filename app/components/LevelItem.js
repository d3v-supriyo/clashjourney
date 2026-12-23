import SafeImage from "./SafeImage";

// Troop, spell, siege machine and pet card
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
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#323C50] p-3 transition hover:border-amber-400 hover:shadow-md">
      {/* Image */}
      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#222B3B] p-1">
        <SafeImage
          src={`/images/troops/${item.name}.png`}
          width={56}
          height={56}
          alt={item.name}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Details */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-bold text-white">
            {item.name}
          </span>

          {!isSuperTroop && (
            <span
              className={`shrink-0 rounded-md px-2 py-1 text-xs font-bold ${isMaxed
                ? "bg-green-500 text-white"
                : "bg-amber-400 text-black"
                }`}
            >
              {isMaxed ? "MAX" : `Lv. ${currentLevel}/${maxLevel}`}
            </span>
          )}
        </div>

        {!isSuperTroop && (
          <div
            role="progressbar"
            aria-label={`${item.name} level`}
            aria-valuenow={currentLevel}
            aria-valuemin={0}
            aria-valuemax={maxLevel}
            className="relative mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-600"
          >
            {/* Progress fill */}
            <div
              className={`h-full transition-all duration-500 ${isMaxed ? "bg-green-500" : "bg-amber-500"
                }`}
              style={{ width: `${progress}%` }}
            />

            {/* Exact divider lines between levels (no outer end tick) */}
            {!isMaxed && maxLevel > 1 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid"
                style={{
                  gridTemplateColumns: `repeat(${maxLevel}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: maxLevel }, (_, index) => (
                  <span
                    key={index}
                    className={
                      index < maxLevel - 1
                        ? "border-r-2 border-slate-950/75"
                        : ""
                    }
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}