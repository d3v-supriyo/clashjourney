
"use client";

import { useState } from "react";
import Link from "next/link";

// Reusable Section
function Section({ title, children, className = "" }) {
  return (
    <section
      className={`
        overflow-hidden rounded-2xl
        border border-amber-400/20
        bg-linear-to-br from-[#293244] to-[#1D2432]
        shadow-lg shadow-black/20
        ${className}
      `}
    >
      <div className="
        border-b border-amber-400/20
        bg-black/10 px-5 py-4
      ">
        <h2 className="text-lg font-black tracking-wide
                       text-amber-400 sm:text-xl">
          {title}
        </h2>
      </div>

      <div className="p-4 sm:p-6">
        {children}
      </div>
    </section>
  );
}

// Reusable Stat Card
function Stat({ label, value }) {
  return (
    <div className="
      rounded-xl border border-white/5
      bg-[#323C50] p-4
      transition duration-200
      hover:border-amber-400/40
      hover:bg-[#39465C]
    ">
      <p className="text-xs font-semibold uppercase
                    tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-2 text-xl font-black
                    text-amber-400 sm:text-2xl">
        {typeof value === "number"
          ? value.toLocaleString()
          : value ?? "—"}
      </p>
    </div>
  );
}

// Member Card
function MemberCard({ member, index }) {
  const league = member.league ?? member.leagueTier;

  return (
    <div className="
      group flex min-w-0 items-center gap-3
      rounded-xl border border-white/5
      bg-[#323C50] p-3
      transition duration-200
      hover:border-amber-400/40
      hover:bg-[#39465C]
    ">

      {/* Rank */}
      <div className="
        flex h-8 w-8 shrink-0 items-center
        justify-center rounded-lg
        bg-black/20 text-sm font-black
        text-amber-400
      ">
        {index + 1}
      </div>

      {/* Member Info */}
      <div id={member.tag} className="min-w-0 flex-1">

        <h3 className="truncate text-sm font-bold
                       text-white sm:text-base">
          {member.name}
        </h3>

        <div className="mt-1 flex flex-wrap items-center gap-2">

          <span className="
            rounded-md bg-amber-400/10
            px-2 py-0.5 text-[10px]
            font-bold uppercase text-amber-400
          ">
            {member.role}
          </span>

          <span className="text-xs text-slate-400">
            TH {member.townHallLevel}
          </span>

        </div>

        <div className="mt-2 flex items-center gap-2">

          <img
            src={member.leagueTier.iconUrls.small}
            alt=""
            className="h-5 w-5 object-contain"
          />
          <span className="truncate text-xs text-slate-400">
            {member.leagueTier.name}
          </span>
        </div>
      </div>

      {/* Trophies */}
      <div className="shrink-0 text-right">
        <p className="text-xs text-slate-400">
          Trophies
        </p>

        <p className="mt-1 font-black text-amber-400">
          {(member.trophies ?? 0).toLocaleString()}
        </p>
      </div>
      {/* Visit Player Button */}
      <Link
        href={`/?tag=${encodeURIComponent(member.tag)}`}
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

export default function Clans() {

  const [searchMode, setSearchMode] = useState("tag");
  const [searchResults, setSearchResults] = useState([]);
  const [clanId, setClanId] = useState("");
  const [clan, setClan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!clanId.trim()) {
      setError(
        searchMode === "tag"
          ? "Please enter a clan tag."
          : "Please enter a clan name."
      );
      return;
    }

    setLoading(true);
    setError("");
    setClan(null);
    setSearchResults([]);

    try {
      const query =
        searchMode === "tag"
          ? `tag=${encodeURIComponent(clanId.trim())}`
          : `name=${encodeURIComponent(clanId.trim())}`;

      const res = await fetch(`/api/clans?${query}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch clan");
      }

      if (searchMode === "tag") {
        setClan(data);
      } else {
        setSearchResults(data.items || []);

        if (!data.items?.length) {
          setError("No clans found. Try another clan name.");
        }
      }

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }
  async function handleSelectClan(tag) {
    setLoading(true);
    setError("");
    setClan(null);
    setSearchResults([]);

    try {
      const res = await fetch(
        `/api/clans?tag=${encodeURIComponent(tag)}`
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch clan");
      }

      setClan(data);

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="
      min-h-svh px-3 py-6
      text-slate-100
      sm:px-6 sm:py-8
    ">

      {/* Header */}
      <header className="mx-auto mb-8 max-w-7xl text-center">

        <p className="mb-2 text-xs font-bold uppercase
                      tracking-[0.3em] text-amber-400">
          Clash Journey
        </p>

        <h1 className="
          font-supercell text-xl font-bold
          text-amber-400 sm:text-3xl
        ">
          Clan Headquarters
        </h1>

        <p className="mt-3 text-sm text-slate-400 sm:text-base">
          Discover your clan, its members and war achievements.
        </p>

      </header>

      {/* Search */}

      <div className="mx-auto w-full max-w-2xl">

        {/* Search Mode Toggle */}
        <div className="mb-4 flex justify-center">

          <div className="flex rounded-xl border border-amber-400/20 bg-[#252C3B] p-1">

            <button
              type="button"
              onClick={() => {
                setSearchMode("tag");
                setClanId("");
                setSearchResults([]);
                setClan(null);
                setError("");
              }}
              className={`rounded-lg px-5 py-2 text-sm font-bold transition ${searchMode === "tag"
                ? "bg-amber-400 text-black"
                : "text-slate-400 hover:text-white"
                }`}
            >
              # Clan Tag
            </button>

            <button
              type="button"
              onClick={() => {
                setSearchMode("name");
                setClanId("");
                setSearchResults([]);
                setClan(null);
                setError("");
              }}
              className={`rounded-lg px-5 py-2 text-sm font-bold transition ${searchMode === "name"
                ? "bg-amber-400 text-black"
                : "text-slate-400 hover:text-white"
                }`}
            >
              Clan Name
            </button>

          </div>
        </div>

        {/* Search Input */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 sm:flex-row"
        >

          <input
            type="text"
            value={clanId}
            onChange={(e) => setClanId(e.target.value)}
            placeholder={
              searchMode === "tag"
                ? "Enter clan tag (e.g. #ABC123)"
                : "Enter clan name (e.g. X-Elite)"
            }
            className="
        min-w-0 flex-1 rounded-xl
        border border-amber-400/30
        bg-[#252C3B] px-4 py-3
        text-sm text-white
        placeholder:text-slate-500
        outline-none transition
        focus:border-amber-400
        focus:ring-2 focus:ring-amber-400/10
        sm:text-base
      "
          />

          <button
            type="submit"
            disabled={loading}
            className="
        rounded-xl bg-amber-400
        px-8 py-3 font-black text-black
        shadow-lg shadow-amber-500/10
        transition hover:bg-amber-300
        disabled:cursor-not-allowed
        disabled:opacity-50
      "
          >
            {loading ? "Searching..." : "Search Clan"}
          </button>

        </form>
      </div>

      {/* Error */}
      {error && (
        <p className="
          mx-auto mt-4 max-w-2xl
          rounded-xl border border-red-400/20
          bg-red-500/10 p-3
          text-center text-sm font-semibold text-red-400
        ">
          {error}
        </p>
      )}

      {/* Clan Search Results */}

      {searchResults.length > 0 && (
        <div className="mx-auto mt-8 max-w-4xl">

          <h2 className="mb-4 text-lg font-black text-amber-400">
            Found Clans ({searchResults.length})
          </h2>

          <div className="grid grid-cols-1 gap-3">

            {searchResults.map((item) => (
              <button
                key={item.tag}
                type="button"
                onClick={() => handleSelectClan(item.tag)}
                disabled={loading}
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
                <img
                  src={item.badgeUrls?.medium}
                  alt="Clan badge"
                  className="h-16 w-16 shrink-0 object-contain"
                />

                {/* Clan Information */}
                <div className="min-w-0 flex-1">

                  <h3 className="truncate font-bold text-white">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    {item.tag}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-400">

                    <span>Level {item.clanLevel}</span>

                    <span>
                      {item.members}/50 Members
                    </span>

                    <span>
                      {item.location?.name || "International"}
                    </span>

                  </div>
                </div>

                {/* Select Arrow */}
                <span className="text-xl font-bold text-amber-400">
                  →
                </span>

              </button>
            ))}

          </div>
        </div>
      )}
      {/* Clan Details */}
      {clan && (
        <div className="
          mx-auto mt-8 flex max-w-7xl
          flex-col gap-5
        ">

          {/* Clan Overview */}
          <section className="
            relative overflow-hidden
            rounded-2xl border border-amber-400/30
            bg-linear-to-br from-[#293244] via-[#222B3B] to-[#171D2A]
            p-5 shadow-xl shadow-black/20
            sm:p-8
          ">

            {/* Decorative Glow */}
            <div className="
              pointer-events-none absolute
              -right-20 -top-20
              h-64 w-64 rounded-full
              bg-amber-400/5 blur-3xl
            "/>

            <div className="
              relative grid grid-cols-1
              items-center gap-6
              lg:grid-cols-[auto_1fr]
            ">

              {/* Clan Badge */}
              <div className="
                flex flex-col items-center
                rounded-2xl border border-white/5
                bg-black/10 p-5
              ">

                {clan.badgeUrls?.large && (
                  <img
                    src={clan.badgeUrls.large}
                    alt="Clan badge"
                    className="
                      h-32 w-32 object-contain
                      drop-shadow-[0_10px_15px_rgba(0,0,0,0.4)]
                      transition duration-300
                      hover:scale-110
                      sm:h-40 sm:w-40
                    "
                  />
                )}

                <div className="
                  mt-3 rounded-lg
                  bg-amber-400 px-4 py-1
                  text-sm font-black text-black
                ">
                  Level {clan.clanLevel ?? "—"}
                </div>

              </div>

              {/* Clan Identity */}
              <div className="min-w-0 text-center lg:text-left">

                <p className="
                  text-xs font-bold uppercase
                  tracking-[0.2em] text-amber-400
                ">
                  Clan Profile
                </p>

                <h2 className="
                  mt-3 wrap-break-words font-supercell
                  text-xl font-black text-white
                  sm:text-2xl lg:text-3xl
                ">
                  {clan.name}
                </h2>

                <p className="mt-2 text-sm font-semibold
                              text-slate-400">
                  {clan.tag}
                </p>

                <p className="
                  mx-auto mt-4 max-w-2xl
                  text-sm leading-7 text-slate-300
                  lg:mx-0
                ">
                  {clan.description || "No clan description available."}
                </p>

                {/* Clan Labels */}
                <div className="
                  mt-4 flex flex-wrap
                  justify-center gap-2
                  lg:justify-start
                ">
                  {clan.labels?.map((label, index) => (
                    <img
                      key={index}
                      src={label.iconUrls.small}
                      alt={label.name}
                      title={label.name}
                      className="
                        h-9 w-9 rounded-lg
                        border border-white/10
                        bg-black/20 p-1 object-contain
                      "
                    />
                  ))}
                </div>

              </div>
            </div>

            {/* Clan Information */}
            <div className="
              relative mt-7 grid
              grid-cols-2 gap-3
              border-t border-white/10 pt-6
              sm:grid-cols-4
            ">

              <Stat
                label="Location"
                value={clan.location?.name ?? "International"}
              />

              <Stat
                label="War League"
                value={clan.warLeague?.name ?? "Unranked"}
              />

              <Stat
                label="Members"
                value={`${clan.members ?? clan.memberList?.length ?? 0}/50`}
              />

              <Stat
                label="War Frequency"
                value={clan.warFrequency ?? "Unknown"}
              />

            </div>

          </section>

          {/* Clan Statistics */}
          <Section title="🏆 Clan Statistics">

            <div className="
              grid grid-cols-2 gap-3
              sm:grid-cols-3 lg:grid-cols-4
            ">

              <Stat
                label="War Wins"
                value={clan.warWins}
              />

              <Stat
                label="War Losses"
                value={clan.warLosses}
              />

              <Stat
                label="War Ties"
                value={clan.warTies}
              />

              <Stat
                label="Win Streak"
                value={clan.warWinStreak}
              />

              <Stat
                label="Clan Points"
                value={clan.clanPoints}
              />

              <Stat
                label="Versus Points"
                value={clan.clanVersusPoints}
              />

              <Stat
                label="Capital Points"
                value={clan.clanCapitalPoints}
              />

              <Stat
                label="Capital League"
                value={clan.capitalLeague?.name ?? "Unranked"}
              />

            </div>

          </Section>

          {/* Members */}
          <Section title={`⚔️ Clan Members (${clan.memberList?.length ?? 0})`}>

            {clan.memberList?.length > 0 ? (

              <div className="
                grid grid-cols-1 gap-3
                lg:grid-cols-2
              ">

                {clan.memberList.map((member, index) => (
                  <MemberCard
                    key={member.tag ?? member.name}
                    member={member}
                    index={index}
                  />
                ))}

              </div>

            ) : (

              <p className="py-6 text-center text-slate-400">
                No clan members found.
              </p>
            )}
          </Section>
        </div>
      )}
    </main>
  );
}