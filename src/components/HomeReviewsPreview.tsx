"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONTENT_ARCHIVE, type ReviewCategory } from "@/data/reviews";
import { VideoFacade } from "./VideoFacade";

const CATEGORIES: ("Featured" | ReviewCategory)[] = [
  "Featured",
  "Bike Reviews",
  "Electric Vehicles",
  "Modifications",
  "Endurance Rides",
  "Gear & Cars",
];

export function HomeReviewsPreview() {
  const [selected, setSelected] = useState<"Featured" | ReviewCategory>("Featured");

  const items =
    selected === "Featured"
      ? CONTENT_ARCHIVE.slice(0, 6)
      : CONTENT_ARCHIVE.filter((item) => item.category === selected).slice(0, 6);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[#FACC15]">
            3,334+ Videos Across Two Channels
          </span>
          <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Latest Reviews, EV Tests & Builds
          </h2>
        </div>

        <Link
          href="/reviews"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#FACC15] hover:underline"
        >
          Browse Full Archive
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                active
                  ? "bg-[#FACC15] text-[#090B0E] shadow-md shadow-amber-400/20"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <VideoFacade key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
