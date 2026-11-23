import SafeImage from "./SafeImage";
import { HERO_THEMES, DEFAULT_HERO_THEME } from "/lib/constants";

const bannerClip = "polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%)";

export default function HeroCard({ hero, maxLevel }) {
  const theme = HERO_THEMES[hero.name] ?? DEFAULT_HERO_THEME;

  const isMaxed = hero.level >= maxLevel;
  const progress =
    maxLevel > 0 ? Math.min(100, (hero.level / maxLevel) * 100) : 0;

  return (
    <div
      className={`mx-auto
        group relative flex aspect-9/16 w-full max-w-65 flex-col
        overflow-hidden rounded-2xl
        border-[3px] border-[#1A120B]
        bg-linear-to-b from-[#6C5440] via-[#594331] to-[#3B2B1E]
        shadow-xl ${theme.glow}
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-2xl
      `}
    >
      {/* Subtle background pattern */}
      <div
        className="
          pointer-events-none absolute inset-0 opacity-10
          bg-[radial-gradient(circle_at_center,#ffffff_1px,transparent_1.5px)]
          bg-size-[18px_18px]
        "
      />

      {/* Overlapping V-shaped Hero Header */}
      <div className="absolute inset-x-0 top-0 z-20 drop-shadow-[0_4px_4px_rgba(0,0,0,0.55)]">
        {/* Outer dark border layer for the V-shape */}
        <div className="bg-[#1A120B] pb-[3px]" style={{ clipPath: bannerClip }}>
          {/* Inner highlight rim */}
          <div
            className={`${theme.bannerRim} pb-[2px]`}
            style={{ clipPath: bannerClip }}
          >
            {/* Main colored banner */}
            <div
              className={`${theme.header} flex flex-col items-center px-2 pt-3 pb-5`}
              style={{ clipPath: bannerClip }}
            >
              <h3
                className="
                  font-supercell text-center text-base leading-tight
                  tracking-wide text-white
                  drop-shadow-[0_2px_0_rgba(0,0,0,0.95)]
                "
              >
                {hero.name}
              </h3>

              {/* Dark square level badge */}
              <div
                className="
                  mt-1.5 min-w-[30px] rounded-md
                  border-2 border-[#141414]
                  bg-linear-to-b from-[#3A3A3A] to-[#1A1A1A]
                  px-2 py-0.5 text-center text-xs font-black text-white
                  shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]
                "
              >
                {hero.level}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Artwork (fills space between top banner and solid bottom panel) */}
      <div className="relative w-full flex-1 overflow-hidden">
        <SafeImage
          src={`/images/heroes/${hero.name}.png`}
          fill
          sizes="(max-width: 768px) 50vw, 260px"
          alt={hero.name}
          className="
            z-10 object-contain object-bottom pt-16
            drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]
            transition-transform duration-300
            group-hover:scale-105
          "
        />
      </div>

      {/* Solid Bottom Information Panel */}
      <div
        className="
          relative z-20 shrink-0
          border-t-[3px] border-[#1A120B]
          bg-linear-to-b from-[#7A5E46] to-[#463426]
          px-3 py-2.5
          shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]
        "
      >
        {/* Level info row */}
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#F4D7A3]">
            Hero Level
          </span>

          <span
            className={`
              rounded-md border border-black/50 px-2 py-0.5
              text-xs font-black text-white shadow
              ${isMaxed ? "bg-green-600" : "bg-[#2C241E]"}
            `}
          >
            {hero.level} / {maxLevel}
          </span>
        </div>

        {/* Progress bar */}
        <div
          role="progressbar"
          aria-label={`${hero.name} level`}
          aria-valuenow={hero.level}
          aria-valuemin={0}
          aria-valuemax={maxLevel}
          className="h-3 overflow-hidden rounded-full border-2 border-[#1A120B] bg-[#2B221B] shadow-inner"
        >
          <div
            className={`
              h-full rounded-full transition-all duration-500
              ${isMaxed
                ? "bg-linear-to-b from-green-300 to-green-600"
                : "bg-linear-to-b from-yellow-300 to-amber-500"
              }
            `}
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Status label */}
        <p
          className={`
            mt-1.5 text-center text-[11px] font-black uppercase tracking-wider
            ${isMaxed ? "text-green-300" : "text-amber-200"}
          `}
        >
          {isMaxed ? "MAX LEVEL" : "UPGRADE AVAILABLE"}
        </p>
      </div>
    </div>
  );
}
