import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Wrench, CheckCircle2, Play, Sparkles } from "lucide-react";
import { GARAGE_BIKES } from "@/data/garage";
import { BikeComparator } from "@/components/BikeComparator";

export const metadata: Metadata = {
  title: "My Garage & Custom Builds",
  description:
    "Explore Danish Ansari's signature builds — Black Panther (Hero Xtreme 125R), Rhino (Bajaj Dominar 400), #Khushi Hero Splendor+ BS6, and compare commuter & EV bikes.",
};

export default function GaragePage() {
  return (
    <div className="bg-carbon-grid py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[#FACC15]">
            <Wrench className="h-3.5 w-3.5" />
            Machines &amp; Modification Breakdowns
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            Danish&apos;s Official Garage
          </h1>
          <p className="text-base leading-relaxed text-slate-300">
            Every motorcycle in Danish&apos;s fleet has a story — tested across Delhi traffic, custom-built with NCR workshops, and proven on Himalayan and cross-country endurance runs.
          </p>
        </div>

        {/* Garage Fleet Cards */}
        <div className="space-y-10">
          {GARAGE_BIKES.map((bike, idx) => (
            <article
              id={bike.id}
              key={bike.id}
              className="overflow-hidden rounded-3xl border border-white/10 bg-[#11141B] shadow-2xl"
            >
              <div className="grid lg:grid-cols-12">
                <div
                  className={`relative min-h-[280px] lg:col-span-5 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={bike.image}
                    alt={`${bike.nickname} — ${bike.model}`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11141B] via-transparent to-transparent lg:bg-none" />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#FACC15] px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-bold text-[#090B0E] shadow-lg shadow-black/50">
                      {bike.plateOrTag}
                    </span>
                    <span className="rounded-full bg-[#EF4444]/90 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-bold text-white">
                      {bike.status}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 lg:col-span-7 space-y-6">
                  <div>
                    <div className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-slate-400">
                      {bike.category}
                    </div>
                    <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold text-white">
                      {bike.nickname}{" "}
                      <span className="text-lg font-medium text-[#FACC15]">
                        — {bike.model}
                      </span>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {bike.summary}
                    </p>
                  </div>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {bike.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-xl border border-white/10 bg-[#090B0E] p-3"
                      >
                        <div className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-slate-400">
                          {spec.label}
                        </div>
                        <div className="mt-1 text-xs font-bold text-white sm:text-sm">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Mod Breakdown */}
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-wider text-white">
                      Key Upgrades &amp; Build Highlights
                    </h3>
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {bike.mods.map((mod) => (
                        <div
                          key={mod.part}
                          className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                        >
                          <div>
                            <div className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                              <span className="text-sm font-semibold text-white">
                                {mod.part}
                              </span>
                            </div>
                            <p className="mt-1 pl-6 text-xs text-slate-400">
                              <strong className="text-slate-300">
                                {mod.brandOrShop}:
                              </strong>{" "}
                              {mod.note}
                            </p>
                          </div>
                          {mod.goSlug && (
                            <Link
                              href={`/go/${mod.goSlug}`}
                              className="mt-2 ml-6 inline-flex items-center gap-1 text-xs font-semibold text-[#FACC15] hover:underline"
                            >
                              Check Part / Gear
                              <ExternalLink className="h-3 w-3" />
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                    <a
                      href={bike.featuredPlaylistUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#EF4444] px-5 py-2.5 text-xs font-bold text-white hover:bg-red-500"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Watch Build &amp; Ride Series
                    </a>
                    <Link
                      href="/collaborate?type=mod"
                      className="inline-flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-xs font-semibold text-[#FACC15] hover:bg-amber-400 hover:text-[#090B0E]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Sponsor a Build Upgrade
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Bike Comparator */}
        <BikeComparator />
      </div>
    </div>
  );
}
