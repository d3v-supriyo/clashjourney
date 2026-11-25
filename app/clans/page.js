"use client";

import { useState, useEffect, useCallback, useRef } from "react";

import Section from "../components/Section";
import Stat from "../components/Stat";
import SafeImage from "../components/SafeImage";
import MemberCard from "../components/MemberCard";
import ClanResultCard from "../components/ClanResultCard";
import { normalizeTag } from "@/lib/tags";
import { CLAN_ERROR_MESSAGES, WAR_FREQUENCY_LABELS } from "@/lib/constants";

export default function Clans() {
  const [searchMode, setSearchMode] = useState("tag");
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [clan, setClan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const abortRef = useRef(null);

  // One shared request helper (replaces the duplicated fetch logic in
  // handleSubmit and handleSelectClan). Returns the JSON, or null on
  // failure / cancellation.
  const request = useCallback(async (params) => {
    // Cancel any request still in flight
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError("");
    setClan(null);
    setSearchResults([]);

    try {
      const res = await fetch(`/api/clans?${params}`, {
        signal: controller.signal,
      });

      let data = null;
      try {
        data = await res.json();
      } catch {
        // non-JSON response; handled below
      }

      if (!res.ok || !data) {
        throw new Error(
          CLAN_ERROR_MESSAGES[res.status] ??
          "Couldn't load that clan. Please try again."
        );
      }

      return controller.signal.aborted ? null : data;
    } catch (err) {
      if (err.name === "AbortError") return null; // a newer request replaced this one
      setError(
        err instanceof TypeError
          ? "Network error. Check your connection and try again."
          : err.message || "Something went wrong."
      );
      return null;
    } finally {
      // Only clear loading if this is still the latest request
      if (abortRef.current === controller) {
        setLoading(false);
      }
    }
  }, []);

  const loadClan = useCallback(
    async (rawTag) => {
      const tag = normalizeTag(rawTag);
      if (!tag) return;

      const data = await request(`tag=${encodeURIComponent(tag)}`);
      if (!data) return;

      setClan(data);

      // Keep the URL shareable / refreshable
      window.history.replaceState(null, "", `?tag=${encodeURIComponent(tag)}`);
    },
    [request]
  );

  const searchByName = useCallback(
    async (name) => {
      const data = await request(`name=${encodeURIComponent(name)}`);
      if (!data) return;

      const items = data.items ?? [];
      setSearchResults(items);

      if (!items.length) {
        setError("No clans found. Try another clan name.");
      }
    },
    [request]
  );

  // Auto-load from ?tag= in the URL
  useEffect(() => {
    const tag = new URLSearchParams(window.location.search).get("tag");
    if (tag) {
      setQuery(normalizeTag(tag));
      loadClan(tag);
    }
  }, [loadClan]);

  function changeMode(mode) {
    if (mode === searchMode) return;

    // Drop any in-flight request so it can't land in the other mode
    abortRef.current?.abort();
    abortRef.current = null;

    setSearchMode(mode);
    setQuery("");
    setSearchResults([]);
    setClan(null);
    setError("");
    setLoading(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (searchMode === "tag") {
      const tag = normalizeTag(query);

      if (!tag) {
        setError("Please enter a clan tag.");
        return;
      }

      setQuery(tag);
      loadClan(tag);
      return;
    }

    const name = query.trim();

    if (!name) {
      setError("Please enter a clan name.");
      return;
    }

    // The Clash of Clans API rejects name searches under 3 characters
    if (name.length < 3) {
      setError("Clan names must be at least 3 characters.");
      return;
    }

    searchByName(name);
  }

  const toggleButtonClass = (mode) =>
    `rounded-lg px-5 py-2 text-sm font-bold transition ${searchMode === mode
      ? "bg-amber-400 text-black"
      : "text-slate-400 hover:text-white"
    }`;

  const memberCount = clan?.members ?? clan?.memberList?.length ?? 0;

  const clanStats = clan
    ? [
      { label: "War Wins", value: clan.warWins },
      { label: "War Losses", value: clan.warLosses },
      { label: "War Ties", value: clan.warTies },
      { label: "Win Streak", value: clan.warWinStreak },
      { label: "Clan Points", value: clan.clanPoints },
      {
        label: "Builder Base Points",
        value: clan.clanBuilderBasePoints ?? clan.clanVersusPoints,
      },
      { label: "Capital Points", value: clan.clanCapitalPoints },
      {
        label: "Capital League",
        value: clan.capitalLeague?.name ?? "Unranked",
      },
    ]
    : [];

  return (
    <main className="flex-1 px-3 py-6 text-slate-100 sm:px-6 sm:py-8">
      {/* Header */}
      <header className="mx-auto mb-8 max-w-7xl text-center">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-amber-400">
          Clash Journey
        </p>

        <h1 className="font-supercell text-xl font-bold text-amber-400 sm:text-3xl">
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
          <div
            role="group"
            aria-label="Search by"
            className="flex rounded-xl border border-amber-400/20 bg-[#252C3B] p-1"
          >
            <button
              type="button"
              aria-pressed={searchMode === "tag"}
              onClick={() => changeMode("tag")}
              className={toggleButtonClass("tag")}
            >
              # Clan Tag
            </button>

            <button
              type="button"
              aria-pressed={searchMode === "name"}
              onClick={() => changeMode("name")}
              className={toggleButtonClass("name")}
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
          <label htmlFor="clan-query" className="sr-only">
            {searchMode === "tag" ? "Clan tag" : "Clan name"}
          </label>
          <input
            id="clan-query"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              searchMode === "tag"
                ? "Enter clan tag (e.g. #ABC123)"
                : "Enter clan name (e.g. X-Elite)"
            }
            autoComplete="off"
            autoCapitalize={searchMode === "tag" ? "characters" : "none"}
            spellCheck={false}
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
        <p
          role="alert"
          className="
            mx-auto mt-4 max-w-2xl
            rounded-xl border border-red-400/20
            bg-red-500/10 p-3
            text-center text-sm font-semibold text-red-400
          "
        >
          {error}
        </p>
      )}

      {/* Loading skeleton */}
      {loading && (
        <div
          role="status"
          aria-live="polite"
          className="mx-auto mt-8 flex max-w-7xl flex-col gap-5"
        >
          <span className="sr-only">Loading clan data…</span>
          <div className="h-64 animate-pulse rounded-2xl bg-[#293244]/60" />
          <div className="h-40 animate-pulse rounded-2xl bg-[#293244]/60" />
          <div className="h-56 animate-pulse rounded-2xl bg-[#293244]/60" />
        </div>
      )}

      {/* Clan Search Results */}
      {searchResults.length > 0 && (
        <div className="mx-auto mt-8 max-w-4xl">
          <h2 className="mb-4 text-lg font-black text-amber-400">
            Found Clans ({searchResults.length})
          </h2>

          <div className="grid grid-cols-1 gap-3">
            {searchResults.map((item) => (
              <ClanResultCard
                key={item.tag}
                item={item}
                onSelect={loadClan}
                disabled={loading}
              />
            ))}
          </div>
        </div>
      )}

      {/* Clan Details */}
      {clan && (
        <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-5">
          {/* Clan Overview */}
          <section
            className="
              relative overflow-hidden
              rounded-2xl border border-amber-400/30
              bg-linear-to-br from-[#293244] via-[#222B3B] to-[#171D2A]
              p-5 shadow-xl shadow-black/20
              sm:p-8
            "
          >
            {/* Decorative Glow */}
            <div
              className="
                pointer-events-none absolute
                -right-20 -top-20
                h-64 w-64 rounded-full
                bg-amber-400/5 blur-3xl
              "
            />

            <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-[auto_1fr]">
              {/* Clan Badge */}
              <div className="flex flex-col items-center rounded-2xl border border-white/5 bg-black/10 p-5">
                {clan.badgeUrls?.large && (
                  <SafeImage
                    src={clan.badgeUrls.large}
                    width={160}
                    height={160}
                    priority
                    alt={`${clan.name} badge`}
                    className="
                      h-32 w-32 object-contain
                      drop-shadow-[0_10px_15px_rgba(0,0,0,0.4)]
                      transition duration-300
                      hover:scale-110
                      sm:h-40 sm:w-40
                    "
                  />
                )}

                <div className="mt-3 rounded-lg bg-amber-400 px-4 py-1 text-sm font-black text-black">
                  Level {clan.clanLevel ?? "—"}
                </div>
              </div>

              {/* Clan Identity */}
              <div className="min-w-0 text-center lg:text-left">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                  Clan Profile
                </p>

                <h2
                  className="
                    mt-3 wrap-break-word font-supercell
                    text-xl font-black text-white
                    sm:text-2xl lg:text-3xl
                  "
                >
                  {clan.name}
                </h2>

                <p className="mt-2 text-sm font-semibold text-slate-400">
                  {clan.tag}
                </p>

                <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 lg:mx-0">
                  {clan.description || "No clan description available."}
                </p>

                {/* Clan Labels */}
                {clan.labels?.length > 0 && (
                  <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
                    {clan.labels.map((label) => (
                      <SafeImage
                        key={label.id ?? label.name}
                        src={label.iconUrls.small}
                        width={36}
                        height={36}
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
                )}
              </div>
            </div>

            {/* Clan Information */}
            <div className="relative mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4">
              <Stat
                label="Location"
                value={clan.location?.name ?? "International"}
              />

              <Stat
                label="War League"
                value={clan.warLeague?.name ?? "Unranked"}
              />

              <Stat label="Members" value={`${memberCount}/50`} />

              <Stat
                label="War Frequency"
                value={
                  WAR_FREQUENCY_LABELS[clan.warFrequency] ??
                  clan.warFrequency ??
                  "Unknown"
                }
              />
            </div>
          </section>

          {/* Clan Statistics */}
          <Section title="🏆 Clan Statistics">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {clanStats.map((stat) => (
                <Stat
                  key={stat.label}
                  label={stat.label}
                  value={stat.value}
                  fallback="—"
                />
              ))}
            </div>
          </Section>

          {/* Members */}
          <Section title={`⚔️ Clan Members (${clan.memberList?.length ?? 0})`}>
            {clan.memberList?.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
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
