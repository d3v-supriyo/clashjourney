import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { ROLE_LABELS } from "@/lib/constants";

function TrophyIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#facc15"
        stroke="#4a2a00"
        strokeWidth="1.4"
        strokeLinejoin="round"
        d="M7 4h10v2h3v3a4 4 0 0 1-3.5 3.97A5.002 5.002 0 0 1 13 16.9V19h3v2H8v-2h3v-2.1A5.002 5.002 0 0 1 7.5 12.97 4 4 0 0 1 4 9V6h3V4Zm-1 4v1a2 2 0 0 0 1.25 1.85L7 8H6Zm12 0h-1l-.25 2.85A2 2 0 0 0 18 9V8Z"
      />
    </svg>
  );
}

export default function MemberCard({ member, index }) {
  const league = member.leagueTier ?? member.league;
  const leagueIcon = league?.iconUrls?.small;
  const isTopRank = index < 3;

  return (
    <div
      className="coc-row-cream group grid min-w-0 grid-cols-[36px_44px_minmax(0,1fr)_64px] items-center gap-2 rounded-xl px-2 py-2.5 transition hover:brightness-[1.02] sm:flex sm:flex-nowrap sm:gap-3 sm:px-3 sm:py-2"
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 font-supercell text-xs shadow-[inset_0_1.5px_0_rgba(255,255,255,0.45),0_2px_0_rgba(0,0,0,0.3)] sm:h-9 sm:w-9 ${isTopRank
          ? "border-[#2a4a0c] bg-linear-to-b from-[#9ee342] to-[#5ea316]"
          : "border-[#542214] bg-linear-to-b from-[#e06a3b] to-[#a83619]"
          }`}
      >
        <span className="coc-text-sm">{index + 1}.</span>
      </div>

      {/* League Icon */}
      {leagueIcon ? (
        <div className="hidden h-9 w-9 shrink-0 items-center justify-center sm:flex">
          <SafeImage
            src={leagueIcon}
            width={36}
            height={36}
            alt={league?.name || "League"}
            className="h-9 w-9 object-contain drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)]"
          />
        </div>
      ) : null}
      {/* Town Hall Icon */}
      {member.townHallLevel ? (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center sm:h-10 sm:w-10">
          <SafeImage
            src={`/images/TownHall/Town Hall ${member.townHallLevel}.png`}
            width={40}
            height={40}
            alt={`Town Hall ${member.townHallLevel}`}
            className="h-9 w-9 object-contain drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)] sm:h-10 sm:w-10"
          />
        </div>
      ) : null}
      {/* Member Name & Role */}
      <div className="min-w-0 flex-1">
        <h3 className="coc-text truncate font-supercell text-sm tracking-wide sm:text-base">
          {member.name}
        </h3>
        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-[#4a4434]">
          <span>{ROLE_LABELS[member.role] ?? member.role}</span>
          <span aria-hidden="true">•</span>
          <span>TH {member.townHallLevel}</span>
        </div>
      </div>
      {/* Troops Donated / Received Pills (Screenshot 1) */}
      {(member.donations !== undefined ||
        member.donationsReceived !== undefined) && (
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <div className="text-center">
              <p className="text-[9px] font-extrabold text-[#4e4838]">
                Troops donated:
              </p>
              <div className="coc-stat-pill mt-0.5 min-w-17 rounded-md px-2 py-0.5 text-xs font-black tabular-nums text-[#2b241c]">
                {(member.donations ?? 0).toLocaleString()}
              </div>
            </div>
            <div className="text-center">
              <p className="text-[9px] font-extrabold text-[#4e4838]">
                Troops received:
              </p>
              <div className="coc-stat-pill mt-0.5 min-w-17 rounded-md px-2 py-0.5 text-xs font-black tabular-nums text-[#2b241c]">
                {(member.donationsReceived ?? 0).toLocaleString()}
              </div>
            </div>
          </div>
        )}

      <div className="flex min-w-0 flex-col items-stretch gap-1.5 sm:flex-row sm:items-center">
        {/* Right-side Trophy Grey Pill (Screenshot 1) */}
        <div className="coc-trophy-pill flex shrink-0 items-center justify-center gap-1 rounded-lg px-1.5 py-1 sm:gap-1.5 sm:px-2.5 sm:py-1.5">
          <span className="coc-text-sm font-supercell text-[11px] tabular-nums sm:text-sm">
            {(member.trophies ?? 0).toLocaleString()}
          </span>
          <TrophyIcon className="h-4 w-4 shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)] sm:h-5 sm:w-5" />
        </div>

        {/* Visit Button */}
        <Link
          href={`/?tag=${encodeURIComponent(member.tag)}`}
          aria-label={`View ${member.name}'s profile`}
          className="coc-btn-green shrink-0 rounded-lg px-2 py-1.5 text-center font-supercell text-[11px] sm:px-3"
        >
          Visit
        </Link>
      </div>
    </div>
  );
}
