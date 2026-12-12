"use client";

import React, { useMemo, useState } from "react";
import { Search, Compass, Filter, ExternalLink } from "lucide-react";
import { YouTubeIcon } from "@/components/SocialIcons";
import {
  CONTENT_ARCHIVE,
  ENDURANCE_EXPEDITIONS,
  type ReviewCategory,
} from "@/data/reviews";
import { VideoFacade } from "@/components/VideoFacade";

const CATEGORY_OPTIONS: ("All" | ReviewCategory)[] = [
  "All",
  "Bike Reviews",
  "Electric Vehicles",
  "Modifications",
  "Endurance Rides",
  "Gear & Cars",
];

export default function ReviewsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ReviewCategory>("All");
  const [brand, setBrand] = useState("All");

  const brands = useMemo(() => {
    const unique = Array.from(new Set(CONTENT_ARCHIVE.map((c) => c.brand)));
    return ["All", ...unique];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CONTENT_ARCHIVE.filter((item) => {
      const matchCat = category === "All" || item.category === category;
      const matchBrand = brand === "All" || item.brand === brand;
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q);
      return matchCat && matchBrand && matchSearch;
    });
  }, [query, category, brand]);

  return (
    <div className="bg-carbon-grid py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3">
            <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[#FACC15]">
              Reviews · EV Tests · Custom Mods · Rides
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              Content &amp; Expedition Archive
            </h1>
            <p className="text-base text-slate-300">
              Search highlighted reviews, showroom walkarounds, modifications, and long-haul series spanning{" "}
              <strong className="text-white">@DelhiDcVlogs</strong>,{" "}
              <strong className="text-white">@Danishjourney05</strong>, and{" "}
              <strong className="text-white">@dc_vlogss</strong>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.youtube.com/@DelhiDcVlogs/playlists"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#EF4444] px-4 py-2.5 text-xs font-bold text-white hover:bg-red-500"
            >
              <YouTubeIcon className="h-4 w-4" />
              All 47 Playlists (@DelhiDcVlogs)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Search + Filter Controls */}
        <div className="rounded-2xl border border-white/10 bg-[#11141B] p-5 space-y-4">
          <div className="grid gap-4 md:grid-cols-12">
            <div className="relative md:col-span-8">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Splendor, Xtreme 125R, Oben Rorr, Royal Enfield, DSG, Fog Lamp..."
                className="w-full rounded-xl border border-white/15 bg-[#090B0E] py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-[#FACC15] focus:outline-none"
              />
            </div>

            <div className="relative md:col-span-4">
              <Filter className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                aria-label="Filter by brand"
                className="w-full rounded-xl border border-white/15 bg-[#090B0E] py-3 pl-10 pr-4 text-sm text-white focus:border-[#FACC15] focus:outline-none"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>
                    Brand: {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_OPTIONS.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#FACC15] text-[#090B0E]"
                      : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
            <span className="ml-auto font-[family-name:var(--font-mono)] text-xs text-slate-400">
              Showing {filtered.length} of {CONTENT_ARCHIVE.length} featured drops
            </span>
          </div>
        </div>

        {/* Results Grid */}
        {filtered.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <VideoFacade key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#11141B] p-12 text-center">
            <p className="text-lg font-semibold text-white">
              No matching videos or reels for &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setBrand("All");
              }}
              className="mt-4 rounded-xl bg-[#FACC15] px-5 py-2.5 text-xs font-bold text-[#090B0E]"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Endurance Ride Expeditions Timeline */}
        <section className="rounded-3xl border border-white/10 bg-[#11141B] p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[#FACC15]">
                <Compass className="h-4 w-4" />
                Endurance Touring Log
              </div>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                Iconic Long-Distance Expeditions
              </h2>
            </div>
            <a
              href="https://www.youtube.com/@Danishjourney05/playlists"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-[#FACC15] hover:underline"
            >
              Explore Playlists on @Danishjourney05 →
            </a>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ENDURANCE_EXPEDITIONS.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl border border-white/10 bg-[#090B0E] p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-red-500/15 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-red-300">
                    {exp.yearTag}
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                    {exp.episodes}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  {exp.route}
                </h3>
                <div className="text-xs font-semibold text-[#FACC15]">
                  Machine: {exp.machine}
                </div>
                <p className="text-xs leading-relaxed text-slate-400">
                  {exp.highlight}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
