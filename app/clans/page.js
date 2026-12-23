"use client";

import { useState, useEffect, useCallback, useRef } from "react";

import Section from "../components/Section";
import Stat from "../components/Stat";
import SafeImage from "../components/SafeImage";
import MemberCard from "../components/MemberCard";
import ClanResultCard from "../components/ClanResultCard";
import { normalizeTag } from "@/lib/tags";
import { CLAN_ERROR_MESSAGES, WAR_FREQUENCY_LABELS } from "@/lib/constants";

// Exact Screenshot 1: Warm Stone / Cream Parchment "My Clan" Window
export default function Clans() {
  const [searchMode, setSearchMode] = useState("tag");
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [clan, setClan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const abortRef = useRef(null);

  const request = useCallback(async (params) => {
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
      if (err.name === "AbortError") return null;
      setError(
        err instanceof TypeError
          ? "Network error. Check your connection and try again."
          : err.message || "Something went wrong."
      );
      return null;
    } finally {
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

  useEffect(() => {
    const tag = new URLSearchParams(window.location.search).get("tag");
    if (tag) {
      setQuery(normalizeTag(tag));
      loadClan(tag);
    }
  }, [loadClan]);

  function changeMode(mode) {
    if (mode === searchMode) return;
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
    if (name.length < 3) {
      setError("Clan names must be at least 3 characters.");
      return;
    }
    searchByName(name);
  }

  const subtabClass = (mode) =>
    `rounded-lg px-5 py-2 font-supercell text-xs tracking-wide transition ${searchMode === mode
      ? "coc-subtab-active"
      : "coc-subtab-inactive coc-text-sm hover:brightness-105"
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
    <main className="min-h-screen flex-1 px-2 pb-6 pt-0 sm:px-4">
      <div className="coc-window-stone mx-auto max-w-7xl rounded-b-2xl border-t-0 p-2 sm:p-3">
        <div className="coc-surface-cream rounded-xl p-3 sm:p-5">
          {/* Header */}
          <header className="mb-5 text-center">
            <h1 className="coc-text font-supercell text-xl tracking-wide sm:text-3xl">
              Clan Headquarters
            </h1>
            <p className="mt-1.5 text-xs font-extrabold text-[#5a5145] sm:text-sm">
              Discover your clan, its members and war achievements.
            </p>
          </header>

          {/* Search Mode Sub-tabs (Screenshot 1 top pill tabs) */}
          <div className="mx-auto w-full max-w-2xl">
            <div className="mb-3 flex justify-center">
              <div role="group" aria-label="Search by" className="flex gap-2">
                <button
                  type="button"
                  aria-pressed={searchMode === "tag"}
                  onClick={() => changeMode("tag")}
                  className={subtabClass("tag")}
                >
                  # Clan Tag
                </button>

                <button
                  type="button"
                  aria-pressed={searchMode === "name"}
                  onClick={() => changeMode("name")}
                  className={subtabClass("name")}
                >
                  Clan Name
                </button>
              </div>
            </div>

            {/* Search Input */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-2.5 sm:flex-row"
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
                className="coc-input min-w-0 flex-1 rounded-xl px-4 py-3 text-sm font-bold sm:text-base"
              />

              <button
                type="submit"
                disabled={loading}
                className="coc-btn-green rounded-xl px-7 py-3 font-supercell text-sm tracking-wide disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Loading..." : "Search Clan"}
              </button>
            </form>
          </div>

          {/* Error */}
          {error && (
            <p
              role="alert"
              className="mx-auto mt-4 max-w-2xl rounded-xl border-2 border-[#6e1212] bg-gradient-to-b from-[#e84545] to-[#b51d1d] p-3 text-center font-supercell text-xs text-white"
            >
              {error}
            </p>
          )}

          {/* Loading skeleton */}
          {loading && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 flex flex-col gap-4"
            >
              <span className="sr-only">Loading clan data…</span>
              <div className="h-56 animate-pulse rounded-2xl border-2 border-[#8c8575] bg-[#d4cfbe]" />
              <div className="h-36 animate-pulse rounded-2xl border-2 border-[#8c8575] bg-[#d4cfbe]" />
              <div className="h-52 animate-pulse rounded-2xl border-2 border-[#8c8575] bg-[#d4cfbe]" />
            </div>
          )}

          {/* Clan Search Results */}
          {searchResults.length > 0 && (
            <div className="mx-auto mt-6 max-w-4xl">
              <Section
                variant="cream"
                title="Found Clans"
                description="Select a clan to inspect its roster and stats."
                meta={`${searchResults.length} Results`}
              >
                <div className="flex flex-col gap-2">
                  {searchResults.map((item) => (
                    <ClanResultCard
                      key={item.tag}
                      item={item}
                      onSelect={loadClan}
                      disabled={loading}
                    />
                  ))}
                </div>
              </Section>
            </div>
          )}

          {/* Clan Details */}
          {clan && (
            <div className="mt-6 flex flex-col gap-5">
              {/* Clan Overview Card */}
              <section className="coc-row-cream rounded-2xl p-4 sm:p-6">
                <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[auto_1fr]">
                  {/* Clan Badge */}
                  <div className="coc-stat-pill flex flex-col items-center rounded-2xl p-4">
                    {clan.badgeUrls?.large && (
                      <SafeImage
                        src={clan.badgeUrls.large}
                        width={160}
                        height={160}
                        priority
                        alt={`${clan.name} badge`}
                        className="h-28 w-28 object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.4)] transition duration-300 hover:scale-110 sm:h-36 sm:w-36"
                      />
                    )}
                    <div className="coc-level-badge-max mt-2.5 rounded-md px-3.5 py-1 font-supercell text-xs">
                      Level {clan.clanLevel ?? "—"}
                    </div>
                  </div>

                  {/* Clan Identity */}
                  <div className="min-w-0 text-center lg:text-left">
                    <span className="coc-subtab-active inline-block rounded-full px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.2em]">
                      Clan Profile
                    </span>

                    <h2 className="coc-text mt-3 wrap-break-word font-supercell text-xl sm:text-2xl lg:text-3xl">
                      {clan.name}
                    </h2>

                    <p className="mt-1 font-mono text-sm font-bold text-[#5d5548]">
                      {clan.tag}
                    </p>

                    <p className="mx-auto mt-3 max-w-2xl text-sm font-semibold leading-6 text-[#3b342b] lg:mx-0">
                      {clan.description || "No clan description available."}
                    </p>

                    {clan.labels?.length > 0 && (
                      <div className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
                        {clan.labels.map((label) => (
                          <SafeImage
                            key={label.id ?? label.name}
                            src={label.iconUrls.small}
                            width={36}
                            height={36}
                            alt={label.name}
                            title={label.name}
                            className="h-9 w-9 rounded-lg border-2 border-[#7b7466] bg-[#d9d5c5] p-1 object-contain"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Clan Information */}
                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t-2 border-[#c8c2b0] pt-4 sm:grid-cols-4">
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
              <Section
                variant="cream"
                title="🏆 Clan Statistics"
                description="Overall war record and clan progression."
              >
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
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

              {/* Exact Screenshot 1 Clan Members Vertical List */}
              <Section
                variant="cream"
                title="⚔️ Clan Members"
                description="Full roster with donations, received troops, and trophies."
                meta={`${clan.memberList?.length ?? 0} / 50`}
              >
                {clan.memberList?.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    {clan.memberList.map((member, index) => (
                      <MemberCard
                        key={member.tag ?? member.name}
                        member={member}
                        index={index}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="py-6 text-center text-sm font-bold text-[#5a5145]">
                    No clan members found.
                  </p>
                )}
              </Section>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
