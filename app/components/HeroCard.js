import SafeImage from "./SafeImage";
import { HERO_THEMES, DEFAULT_HERO_THEME } from "/lib/constants";

const bannerClip = "polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%)";

// Exact match to official Clash of Clans Hero Hall cards (Reference 2)
export default function HeroCard({ hero, maxLevel }) {
  const theme = HERO_THEMES[hero.name] ?? DEFAULT_HERO_THEME;
  const safeMax = Math.max(1, Number(maxLevel) || 1);
  const currentLevel = Math.max(0, Math.min(hero.level ?? 0, safeMax));
  const isMaxed = currentLevel >= safeMax;
  const progress = Math.min(100, (currentLevel / safeMax) * 100);
  const remaining = Math.max(0, safeMax - currentLevel);

  return (
    <div
      className="group relative mx-auto flex h-full w-full max-w-60 flex-col overflow-hidden rounded-xl border-[3px] border-[#1c140e] bg-gradient-to-b from-[#695240] via-[#4f3b2d] to-[#32251b] shadow-[inset_0_1px_0_rgba(255,228,196,0.22),0_4px_0_rgba(0,0,0,0.45)] transition duration-200 hover:-translate-y-0.5"
    >
      {/* Subtle radial dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,#f5e4cc_1px,transparent_1.5px)] bg-[length:16px_16px]"
      />

      {/* V-shaped Colored Hero Banner — sits cleanly above the edge-to-edge artwork */}
      <div className="relative z-20 -mb-2 shrink-0 drop-shadow-[0_3px_4px_rgba(0,0,0,0.6)]">
        <div className="bg-[#1c140e] pb-[3px]" style={{ clipPath: bannerClip }}>
          <div
            className={`${theme.bannerRim} pb-[2px]`}
            style={{ clipPath: bannerClip }}
          >
            <div
              className={`${theme.header} flex flex-col items-center px-1.5 pb-3.5 pt-2 sm:pb-4 sm:pt-2.5`}
              style={{ clipPath: bannerClip }}
            >
              <h3 className="coc-text-sm w-full truncate text-center font-supercell text-[10px] leading-tight tracking-wide sm:text-xs">
                {hero.name}
              </h3>

              {/* Iconic centered dark square level badge (gold when maxed) */}
              <div
                className={`mt-1 flex min-w-7 items-center justify-center rounded-md px-1.5 py-0.5 font-supercell text-[10px] leading-none sm:mt-1.5 sm:text-xs ${isMaxed ? "coc-level-badge-max" : "coc-level-badge"
                  }`}
              >
                {currentLevel}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Artwork */}
      <div className="relative w-full shrink-0 overflow-hidden bg-gradient-to-b from-transparent via-[#2b1f17]/15 to-[#1f1610]/70">
        <SafeImage
          src={`/images/heroes/${hero.name}.png`}
          width={337}
          height={380}
          sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 220px"
          alt={hero.name}
          className="relative z-10 block h-auto w-full object-bottom drop-shadow-[0_10px_12px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Bottom Progress Panel (clean dark-wood Hero Hall footer) */}
      <div className="relative z-20 mt-auto shrink-0 border-t-2 border-[#1c140e] bg-gradient-to-b from-[#433124] to-[#291d14] px-2 py-1.5 shadow-[inset_0_1px_0_rgba(255,228,196,0.16)] sm:px-2.5 sm:py-2">
        <div className="mb-1.5 flex items-center justify-between gap-1.5">
          <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#e3ccb0]">
            Level
          </span>
          <span
            className={`rounded px-1.5 py-0.5 font-supercell text-[10px] leading-none tabular-nums ${isMaxed ? "coc-level-badge-max" : "coc-level-badge"
              }`}
          >
            {currentLevel} / {safeMax}
          </span>
        </div>

        {/* Sleek Amber-Gold Progress Bar (matches Hero Hall timer bar feel) */}
        <div
          role="progressbar"
          aria-label={`${hero.name} level`}
          aria-valuenow={currentLevel}
          aria-valuemin={0}
          aria-valuemax={safeMax}
          className="relative h-2.5 w-full overflow-hidden rounded-full border-[1.5px] border-[#140d08] bg-[#1e150f] shadow-[inset_0_2px_2px_rgba(0,0,0,0.8)]"
        >
          <div
            className={`relative h-full transition-all duration-500 ${isMaxed
              ? "bg-gradient-to-b from-[#fff0a6] via-[#f5b316] to-[#c77d00] shadow-[0_0_8px_rgba(250,204,21,0.55)]"
              : "bg-gradient-to-b from-[#ffe07a] via-[#f59e0b] to-[#c25904]"
              }`}
            style={{ width: `${progress}%` }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[40%] bg-white/35"
            />
          </div>
        </div>

        <p
          className={`mt-1.5 text-center font-supercell text-[9px] leading-none tracking-wide ${isMaxed ? "text-[#ffe26b]" : "text-[#f3e1c9]"
            }`}
        >
          {isMaxed ? "MAX LEVEL" : `${remaining} TO MAX`}
        </p>
      </div>
    </div>
  );
}
