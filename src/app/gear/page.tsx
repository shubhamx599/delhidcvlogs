"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Shield, Sparkles, Tag } from "lucide-react";
import { GEAR_ITEMS, type GearCategory } from "@/data/gear";

const CATEGORIES: ("All" | GearCategory)[] = [
  "All",
  "Riding Gear",
  "Vlogging & Camera",
  "Bike Care & Mods",
];

export default function GearPage() {
  const [selected, setSelected] = useState<"All" | GearCategory>("All");

  const items = useMemo(() => {
    if (selected === "All") return GEAR_ITEMS;
    return GEAR_ITEMS.filter((g) => g.category === selected);
  }, [selected]);

  return (
    <div className="bg-carbon-grid py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero Banner */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#11141B]">
          <div className="grid items-center lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[#FACC15]">
                <Shield className="h-3.5 w-3.5" />
                Tested Across Ladakh, Spiti &amp; Delhi Traffic
              </div>
              <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                Riding Gear, Camera Kit &amp; Mod Parts
              </h1>
              <p className="text-base leading-relaxed text-slate-300">
                Every helmet, armored boot, action camera, fog lamp, and maintenance spray documented in Danish&apos;s YouTube descriptions, YouTube Shopping tags, and Instagram Reels — unified under tracked{" "}
                <code className="rounded bg-black/40 px-1.5 py-0.5 text-[#FACC15]">/go</code> links.
              </p>
            </div>
            <div className="relative h-64 lg:col-span-5 lg:h-full">
              <img
                src="/images/creator-gear-flatlay.jpg"
                alt="Motorcycle helmet, gloves, boots, action cams and maintenance spray flatlay"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#FACC15] text-[#090B0E]"
                      : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="font-[family-name:var(--font-mono)] text-xs text-slate-400">
            {items.length} Verified Kit Items
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#12161E] p-6 transition-all hover:border-amber-400/50"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#FACC15]">
                    {item.brand}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-bold ${
                      item.affiliateStatus === "active-campaign"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : "bg-white/10 text-slate-200"
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>

                <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                  {item.name}
                </h2>

                <p className="text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>

                <div className="flex items-center gap-2 rounded-lg bg-[#090B0E] px-3 py-2 text-xs text-slate-300">
                  <Tag className="h-3.5 w-3.5 shrink-0 text-[#FACC15]" />
                  <span>{item.featuredOn}</span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                  /go/{item.slug}
                </span>
                <Link
                  href={`/go/${item.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#FACC15] px-4 py-2 text-xs font-bold text-[#090B0E] hover:bg-amber-300"
                >
                  {item.affiliateStatus === "active-campaign"
                    ? "Open Active Offer"
                    : "Check Product"}
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Client Configuration Note */}
        <div className="rounded-2xl border border-amber-400/25 bg-amber-400/5 p-5 text-xs leading-relaxed text-slate-300">
          <div className="flex items-center gap-2 font-bold text-[#FACC15]">
            <Sparkles className="h-4 w-4" />
            Affiliate Link Config Ready
          </div>
          <p className="mt-1">
            The <strong>WD-40 Maintenance Campaign</strong> routes directly to Danish&apos;s verified active bio link (<code className="text-white">bit.ly/WD40MPS420MAY26</code>). Other gear links route through tracked <code className="text-white">/go/[slug]</code> redirects to official Amazon/Flipkart product searches and can be swapped with Danish&apos;s personal Amazon Associates / Flipkart affiliate URLs inside <code className="text-white">src/data/links.ts</code>.
          </p>
        </div>
      </div>
    </div>
  );
}
