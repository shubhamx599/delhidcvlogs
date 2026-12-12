"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, Phone, ExternalLink, Wrench, Building2, Play } from "lucide-react";
import { PARTNER_LOCATIONS } from "@/data/partners";

export default function PartnersPage() {
  const [filter, setFilter] = useState<"All" | "Modification Workshop" | "Authorized Dealership">("All");

  const list = useMemo(() => {
    if (filter === "All") return PARTNER_LOCATIONS;
    return PARTNER_LOCATIONS.filter((p) => p.type === filter);
  }, [filter]);

  return (
    <div className="bg-carbon-grid py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[#FACC15]">
            Delhi NCR Local Directory
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            Featured Workshops &amp; Dealerships
          </h1>
          <p className="text-base leading-relaxed text-slate-300">
            Subscribers constantly ask where Danish gets his PPF wraps, fog lamps, custom touring seats, and new showroom deliveries done. Here are the Delhi &amp; NCR hubs featured directly in his reels and vlog descriptions.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["All", "Modification Workshop", "Authorized Dealership"] as const).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  filter === tab
                    ? "bg-[#FACC15] text-[#090B0E]"
                    : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {list.map((partner) => (
            <article
              key={partner.id}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#11141B] p-6 sm:p-7 space-y-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#FACC15]">
                    {partner.type === "Modification Workshop" ? (
                      <Wrench className="h-3.5 w-3.5" />
                    ) : (
                      <Building2 className="h-3.5 w-3.5" />
                    )}
                    {partner.type}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {partner.area}
                  </span>
                </div>

                <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  {partner.name}
                </h2>

                <p className="text-sm leading-relaxed text-slate-300">
                  {partner.specialty}
                </p>

                <div className="space-y-2 rounded-2xl border border-white/10 bg-[#090B0E] p-4 text-xs text-slate-300">
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                    <span>{partner.address}</span>
                  </div>
                  {partner.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                      <a
                        href={`tel:${partner.phone.replace(/\s+/g, "")}`}
                        className="font-[family-name:var(--font-mono)] font-semibold text-white hover:text-[#FACC15]"
                      >
                        {partner.phone}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                <a
                  href={partner.featuredUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#FACC15] hover:text-[#090B0E]"
                >
                  <Play className="h-3.5 w-3.5" />
                  {partner.featuredContent}
                </a>
                {partner.mapsUrl && (
                  <a
                    href={partner.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-xs font-bold text-[#FACC15] hover:bg-amber-400 hover:text-[#090B0E]"
                  >
                    Open Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Dealership / Workshop Feature Upsell Banner */}
        <div className="rounded-3xl border border-amber-400/30 bg-gradient-to-r from-[#171C26] to-[#0D1016] p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
              Run a Dealership or Custom Workshop in Delhi NCR?
            </h2>
            <p className="text-sm text-slate-300">
              Book a showroom offer reel, customer delivery feature, or installation vlog with @dc_vlogss and get listed in this directory.
            </p>
          </div>
          <Link
            href="/collaborate?type=dealership"
            className="shrink-0 rounded-xl bg-[#FACC15] px-6 py-3.5 text-sm font-bold text-[#090B0E] hover:bg-amber-300"
          >
            Book a Showroom Shoot →
          </Link>
        </div>
      </div>
    </div>
  );
}
