import SafeImage from "./SafeImage";

// Warm cream CoC clan search row matching Screenshot 1
export default function ClanResultCard({ item, onSelect, disabled }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item.tag)}
      disabled={disabled}
      className="coc-row-cream group flex w-full flex-wrap items-center gap-3 rounded-xl p-3 text-left transition hover:brightness-[1.03] disabled:opacity-50 sm:flex-nowrap sm:gap-4 sm:p-3.5"
    >
      {/* Clan Badge */}
      {item.badgeUrls?.medium && (
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-[#6e665a] bg-gradient-to-b from-[#d8d4c5] to-[#bbb6a5] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] sm:h-16 sm:w-16">
          <SafeImage
            src={item.badgeUrls.medium}
            width={64}
            height={64}
            alt={`${item.name} badge`}
            className="h-full w-full object-contain drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]"
          />
        </div>
      )}

      {/* Clan Information */}
      <div className="min-w-0 flex-1">
        <h3 className="coc-text font-supercell text-sm leading-snug tracking-wide sm:truncate sm:text-base">
          {item.name}
        </h3>

        <p className="mt-0.5 font-mono text-xs font-bold text-[#61594e]">
          {item.tag}
        </p>

        <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] font-bold">
          <span className="coc-level-badge-max rounded-md px-2 py-0.5 font-supercell text-[10px]">
            Lv. {item.clanLevel}
          </span>
          <span className="coc-stat-pill rounded-md px-2 py-0.5 text-[#3b342b]">
            {item.members}/50 Members
          </span>
          <span className="coc-stat-pill rounded-md px-2 py-0.5 text-[#3b342b]">
            {item.location?.name || "International"}
          </span>
        </div>
      </div>

      {/* Glossy Green Select Button */}
      <span
        aria-hidden="true"
        className="coc-btn-green w-full shrink-0 rounded-lg px-3.5 py-2 text-center font-supercell text-xs sm:w-auto"
      >
        View →
      </span>
    </button>
  );
}
