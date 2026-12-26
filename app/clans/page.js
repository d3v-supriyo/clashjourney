"use client";

import { useState, useEffect, useCallback, useRef } from "react";

import Section from "../components/Section";
import Stat from "../components/Stat";
import SafeImage from "../components/SafeImage";
import MemberCard from "../components/MemberCard";
import ClanResultCard from "../components/ClanResultCard";
import { normalizeTag } from "@/lib/tags";
import { CLAN_ERROR_MESSAGES, WAR_FREQUENCY_LABELS } from "@/lib/constants";

const CLAN_TYPE_LABELS = {
  open: "Open",
  inviteOnly: "Invite only",
  closed: "Closed",
};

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
    <main className="flex-1 px-2 pb-6 pt-0 sm:px-4">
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
              {/* Exact Clash of Clans Olive-Khaki Clan Details Card */}
              <section className="relative overflow-hidden rounded-xl border-2 border-[#2a281c] bg-gradient-to-b from-[#8f8d6c] via-[#7f7d5d] to-[#6e6c50] shadow-[inset_0_2px_0_rgba(255,255,255,0.25),inset_0_-3px_6px_rgba(0,0,0,0.28),0_5px_12px_rgba(0,0,0,0.48),0_3px_0_rgba(0,0,0,0.55)]">
                {/* Subtle map-grid texture overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.12] bg-[linear-gradient(rgba(30,28,18,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(30,28,18,0.6)_1px,transparent_1px)] bg-[length:28px_28px]"
                />
                {/* Soft sunlit glow behind badge (matches screenshot) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-8 -top-8 h-48 w-48 rounded-full bg-[#e8efc4]/30 blur-2xl"
                />

                <div className="relative z-10 grid grid-cols-1 gap-5 p-4 sm:p-5 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
                  {/* Left: Badge + Clan Name/Tag + Description + Labels */}
                  <div className="flex min-w-0 flex-col justify-between gap-4">
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      {/* Clan Badge */}
                      <div className="relative shrink-0">
                        {clan.badgeUrls?.large && (
                          <SafeImage
                            src={clan.badgeUrls.large}
                            width={160}
                            height={160}
                            priority
                            alt={`${clan.name} badge`}
                            className="h-20 w-20 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)] sm:h-24 sm:w-24"
                          />
                        )}
                      </div>

                      {/* Name, Tag & Description */}
                      <div className="min-w-0 flex-1 pt-2">
                        <h2 className="coc-text wrap-break-word font-supercell text-xl leading-tight tracking-wide sm:text-2xl">
                          {clan.name}
                        </h2>
                        <p className="coc-text-sm mt-1 font-supercell text-xs tracking-wide opacity-95 sm:text-sm">
                          {clan.tag}
                        </p>
                        {clan.description && (
                          <p className="coc-text-sm mt-2 text-xs font-bold leading-5 text-[#f6f4e6] sm:text-sm">
                            {clan.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Clan Labels row */}
                    {clan.labels?.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2">
                        {clan.labels.map((label) => (
                          <div
                            key={label.id ?? label.name}
                            title={label.name}
                            className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-[#2a271c] bg-gradient-to-b from-[#4d4a3a] to-[#323025] p-1 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.22),0_2px_0_rgba(0,0,0,0.35)]"
                          >
                            <SafeImage
                              src={label.iconUrls.small}
                              width={36}
                              height={36}
                              alt={label.name}
                              className="h-full w-full object-contain drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Exact Key-Value Details List with hairline dividers */}
                  <div className="flex flex-col justify-center">
                    {[
                      {
                        label: "Clan War League",
                        value: clan.warLeague?.name ?? "Unranked",
                      },
                      {
                        label: "Clan Location:",
                        value: clan.location?.name ?? "International",
                      },
                      ...(clan.chatLanguage?.name
                        ? [
                            {
                              label: "Chat Language:",
                              value: clan.chatLanguage.name,
                            },
                          ]
                        : []),
                      {
                        label: "Type:",
                        value:
                          CLAN_TYPE_LABELS[clan.type] ?? clan.type ?? "Unknown",
                      },
                      {
                        label: "Members:",
                        value: `${memberCount}/50`,
                      },
                      {
                        label: "War Frequency:",
                        value:
                          WAR_FREQUENCY_LABELS[clan.warFrequency] ??
                          clan.warFrequency ??
                          "Unknown",
                      },
                      ...(clan.requiredTrophies !== undefined
                        ? [
                            {
                              label: "Required Trophies:",
                              value: clan.requiredTrophies.toLocaleString(),
                            },
                          ]
                        : []),
                      ...(clan.requiredTownhallLevel !== undefined
                        ? [
                            {
                              label: "Required Town Hall level:",
                              value: clan.requiredTownhallLevel,
                            },
                          ]
                        : []),
                    ].map((row, idx, arr) => (
                      <div
                        key={row.label}
                        className={`flex items-center justify-between gap-4 py-1.5 text-xs sm:text-[13px] ${idx < arr.length - 1 ? "border-b border-black/40 shadow-[0_1px_0_rgba(255,255,255,0.08)]" : ""
                          }`}
                      >
                        <span className="coc-text-sm font-bold text-[#f2f0e2]">
                          {row.label}
                        </span>
                        <span className="coc-text text-right font-extrabold">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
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
