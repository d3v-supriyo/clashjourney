import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { ROLE_LABELS } from "@/lib/constants";

export default function MemberCard({ member, index }) {
  // Prefer the newer leagueTier, fall back to the legacy league field.
  const league = member.leagueTier ?? member.league;
  const leagueIcon = league?.iconUrls?.small;

  return (
    <div
      className="
        group flex min-w-0 items-center gap-3
        rounded-xl border border-white/5
        bg-[#323C50] p-3
        transition duration-200
        hover:border-amber-400/40
        hover:bg-[#39465C]
      "
    >
      {/* Rank */}
      <div
        className="
          flex h-8 w-8 shrink-0 items-center
          justify-center rounded-lg
          bg-black/20 text-sm font-black
          text-amber-400
        "
      >
        {index + 1}
      </div>

      {/* Member Info */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-bold text-white sm:text-base">
          {member.name}
        </h3>

        <div className="mt-1 flex flex-wrap items-center gap-2">
          <span
            className="
              rounded-md bg-amber-400/10
              px-2 py-0.5 text-[10px]
              font-bold uppercase text-amber-400
            "
          >
            {ROLE_LABELS[member.role] ?? member.role}
          </span>

          <span className="text-xs text-slate-400">
            TH {member.townHallLevel}
          </span>
        </div>

        {league && (
          <div className="mt-2 flex items-center gap-2">
            {leagueIcon && (
              <SafeImage
                src={leagueIcon}
                width={20}
                height={20}
                alt=""
                className="h-5 w-5 object-contain"
              />
            )}
            <span className="truncate text-xs text-slate-400">
              {league.name}
            </span>
          </div>
        )}
      </div>

      {/* Trophies */}
      <div className="shrink-0 text-right">
        <p className="text-xs text-slate-400">Trophies</p>

        <p className="mt-1 font-black text-amber-400">
          {(member.trophies ?? 0).toLocaleString()}
        </p>
      </div>

      {/* Visit Player Button */}
      <Link
        href={`/?tag=${encodeURIComponent(member.tag)}`}
        aria-label={`View ${member.name}'s profile`}
        className="
          shrink-0 rounded-lg
          bg-amber-400 px-3 py-2
          text-xs font-black text-black
          transition hover:bg-amber-300
        "
      >
        Visit →
      </Link>
    </div>
  );
}
