import SafeImage from "./SafeImage";

export default function ClanResultCard({ item, onSelect, disabled }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item.tag)}
      disabled={disabled}
      className="
        flex w-full items-center gap-4
        rounded-xl border border-white/10
        bg-[#293244] p-4 text-left
        transition duration-200
        hover:border-amber-400/50
        hover:bg-[#323C50]
        disabled:opacity-50
      "
    >
      {/* Clan Badge */}
      {item.badgeUrls?.medium && (
        <SafeImage
          src={item.badgeUrls.medium}
          width={64}
          height={64}
          alt={`${item.name} badge`}
          className="h-16 w-16 shrink-0 object-contain"
        />
      )}

      {/* Clan Information */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-bold text-white">{item.name}</h3>

        <p className="mt-1 text-xs text-slate-400">{item.tag}</p>

        <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-400">
          <span>Level {item.clanLevel}</span>
          <span>{item.members}/50 Members</span>
          <span>{item.location?.name || "International"}</span>
        </div>
      </div>

      {/* Select Arrow */}
      <span aria-hidden="true" className="text-xl font-bold text-amber-400">
        →
      </span>
    </button>
  );
}
