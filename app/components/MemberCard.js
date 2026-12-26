import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { ROLE_LABELS } from "@/lib/constants";

function formatClashNumber(value) {
  return (value ?? 0).toLocaleString("en-US").replace(/,/g, " ");
}

function TrophyIcon({ className = "h-7 w-7" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="coc-trophy-gold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff3a1" />
          <stop offset="45%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <path
        fill="url(#coc-trophy-gold)"
        stroke="#3a2304"
        strokeWidth="1.35"
        strokeLinejoin="round"
        d="M6.5 3.5h11v2h3v2.8c0 2.1-1.5 3.8-3.6 4.1A5.2 5.2 0 0 1 13 16.4V18h2.5v2.5h-7V18H11v-1.6a5.2 5.2 0 0 1-3.9-4C5 12.1 3.5 10.4 3.5 8.3V5.5h3v-2Zm-1 3.8v1c0 1 .6 1.8 1.5 2.1L6.5 7.3h-1Zm13 0h-1l-.5 3.1c.9-.3 1.5-1.1 1.5-2.1v-1Z"
      />
    </svg>
  );
}

// Rank shield PNG with bold white outlined rank number overlay
function RankShield({ rank }) {
  return (
    <div className="relative flex h-7 w-8 shrink-0 items-center justify-center lg:h-9 lg:w-10">
      <SafeImage
        src="/images/others/rank-shield.png"
        width={1270}
        height={1149}
        alt={`Rank ${rank}`}
        className="pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_2px_1.5px_rgba(0,0,0,0.38)]"
      />

      {/* Bold white Clash-outlined rank number */}
      <span
        className={`coc-text relative z-10 -mt-0.5 font-supercell leading-none ${rank >= 10 ? "text-[9px] lg:text-[12px]" : "text-[11px] lg:text-[14px]"
          }`}
      >
        {rank}.
      </span>
    </div>
  );
}

export default function MemberCard({ member, index }) {
  const league = member.leagueTier ?? member.league;
  const leagueIcon = league?.iconUrls?.small;
  const roleLabel = ROLE_LABELS[member.role] ?? member.role;
  const hasDonations =
    member.donations !== undefined || member.donationsReceived !== undefined;
  const isEven = index % 2 === 0;

  return (
    <Link
      href={`/?tag=${encodeURIComponent(member.tag)}`}
      aria-label={`View ${member.name}'s profile`}
      className={`group relative flex min-w-0 flex-wrap items-center gap-1.5 overflow-hidden rounded-lg border-2 border-[#7a7364] px-2 py-1.5 shadow-[0_2px_0_rgba(60,52,42,0.35)] transition hover:brightness-[1.03] sm:flex-nowrap sm:gap-0 sm:px-2 sm:py-1.5 lg:rounded-xl lg:px-3 lg:py-2 ${isEven
        ? "bg-linear-to-b from-[#ebe8db] to-[#e0dccb]"
        : "bg-linear-to-b from-[#bcb7a3] to-[#a9a28d]"
        }`}
    >
      {/* Inset rounded-rectangle lighter gloss cap at top of every card */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-1 top-0.5 h-[44%] rounded-[6px] lg:top-1 lg:rounded-[7px] ${isEven
          ? "bg-linear-to-b from-white/70 to-white/35"
          : "bg-linear-to-b from-white/45 to-white/18"
          }`}
      />

      {/* Rank column */}
      <div className="relative z-10 flex shrink-0 items-center sm:border-r sm:border-[#b0aa98] sm:pr-1.5 lg:pr-2.5">
        <RankShield rank={index + 1} />
      </div>

      {/* Identity section: League | TH | Name/Role */}
      <div className="relative z-10 flex min-w-0 flex-1 items-center gap-1.5 sm:px-1.5 lg:gap-2 lg:px-2.5">
        {leagueIcon ? (
          <div className="flex h-7 w-8 shrink-0 items-center justify-center border-r border-[#9e9887] pr-1.5 lg:h-9 lg:w-11 lg:pr-2">
            <SafeImage
              src={leagueIcon}
              width={40}
              height={40}
              alt={league?.name || "League"}
              className="h-7 w-7 object-contain drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)] lg:h-9 lg:w-9"
            />
          </div>
        ) : null}

        {member.townHallLevel ? (
          <div className="flex h-8 w-8 shrink-0 items-center justify-center lg:h-10 lg:w-10">
            <SafeImage
              src={`/images/TownHall/Town Hall ${member.townHallLevel}.png`}
              width={44}
              height={44}
              alt={`Town Hall ${member.townHallLevel}`}
              className="h-8 w-8 object-contain drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)] lg:h-10 lg:w-10"
            />
          </div>
        ) : null}

        <div className="min-w-0 flex-1">
          <h3 className="coc-text truncate font-supercell text-[11px] leading-tight tracking-wide group-hover:text-[#fff6cc] sm:text-xs lg:text-[14px]">
            {member.name}
          </h3>
          <p className="mt-0.5 truncate text-[9px] font-bold text-[#4f493b] lg:text-[11px]">
            {roleLabel}
          </p>
        </div>
      </div>

      {/* Stats section: Donated | Received | Cups  */}
      <div className="relative z-10 flex w-full shrink-0 items-end justify-between border-t border-[#b0aa98]/70 pt-1.5 sm:w-auto sm:items-center sm:justify-end sm:border-t-0 sm:pt-0">
        {hasDonations && (
          <>
            <div className="flex-1 pr-1.5 text-center sm:flex-none sm:border-l sm:border-[#b0aa98] sm:px-1.5 lg:px-3">
              <p className="whitespace-nowrap text-[7.5px] font-extrabold leading-tight text-[#464133] lg:text-[9px]">
                Troops donated:
              </p>
              <div className="mx-auto mt-0.5 min-w-[52px] rounded-[4px] border border-[#c8c4b5] bg-[#f8f7f1] px-1.5 py-0.5 text-center text-[10px] font-black tabular-nums text-[#1f1a14] shadow-[inset_0_1px_1px_rgba(0,0,0,0.08)] lg:min-w-[74px] lg:rounded-[5px] lg:px-2 lg:text-xs">
                {formatClashNumber(member.donations)}
              </div>
            </div>

            <div className="flex-1 border-l border-[#b0aa98] px-1.5 text-center sm:flex-none lg:px-3">
              <p className="whitespace-nowrap text-[7.5px] font-extrabold leading-tight text-[#464133] lg:text-[9px]">
                Troops received:
              </p>
              <div className="mx-auto mt-0.5 min-w-[52px] rounded-[4px] border border-[#c8c4b5] bg-[#f8f7f1] px-1.5 py-0.5 text-center text-[10px] font-black tabular-nums text-[#1f1a14] shadow-[inset_0_1px_1px_rgba(0,0,0,0.08)] lg:min-w-[74px] lg:rounded-[5px] lg:px-2 lg:text-xs">
                {formatClashNumber(member.donationsReceived)}
              </div>
            </div>
          </>
        )}

        {/* Cups / Trophy Pill with overlapping Gold Trophy */}
        <div className="relative flex shrink-0 items-center border-l border-[#b0aa98] pl-1.5 pr-1.5 lg:pl-3 lg:pr-2">
          <div className="coc-trophy-pill flex min-w-[68px] items-center justify-end rounded-[6px] py-0.5 pl-2 pr-5 lg:min-w-[100px] lg:rounded-[7px] lg:py-1 lg:pl-3 lg:pr-7">
            <span className="coc-text-sm font-supercell text-[10px] tabular-nums sm:text-[11px] lg:text-[14px]">
              {formatClashNumber(member.trophies)}
            </span>
          </div>
          <TrophyIcon className="pointer-events-none absolute -right-0.5 top-1/2 h-6 w-6 -translate-y-1/2 drop-shadow-[0_2px_2px_rgba(0,0,0,0.45)] lg:h-8 lg:w-8" />
        </div>
      </div>
    </Link>
  );
}
