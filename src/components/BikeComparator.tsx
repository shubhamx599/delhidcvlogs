"use client";

import React, { useState } from "react";
import { ArrowLeftRight, ExternalLink, Award, Gauge } from "lucide-react";
import { BIKE_COMPARATOR_LIST } from "@/data/garage";

export function BikeComparator() {
  const [leftId, setLeftId] = useState(BIKE_COMPARATOR_LIST[0].id);
  const [rightId, setRightId] = useState(BIKE_COMPARATOR_LIST[1].id);

  const leftBike =
    BIKE_COMPARATOR_LIST.find((b) => b.id === leftId) ?? BIKE_COMPARATOR_LIST[0];
  const rightBike =
    BIKE_COMPARATOR_LIST.find((b) => b.id === rightId) ?? BIKE_COMPARATOR_LIST[1];

  return (
    <section className="rounded-3xl border border-white/10 bg-[#11141B] p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[#FACC15]">
            <ArrowLeftRight className="h-4 w-4" />
            Interactive Verdict Tool
          </div>
          <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
            Compare Bikes — Danish&apos;s Field Verdict
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Pick two motorcycles or EVs reviewed across DELHI DC VLOGS &amp; Danish Journey to compare real-world strengths.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="compare-left"
            className="mb-1.5 block font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-slate-400"
          >
            Machine A
          </label>
          <select
            id="compare-left"
            value={leftId}
            onChange={(e) => setLeftId(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#090B0E] px-4 py-3 text-sm font-medium text-white focus:border-[#FACC15] focus:outline-none"
          >
            {BIKE_COMPARATOR_LIST.map((bike) => (
              <option key={bike.id} value={bike.id}>
                {bike.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="compare-right"
            className="mb-1.5 block font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-slate-400"
          >
            Machine B
          </label>
          <select
            id="compare-right"
            value={rightId}
            onChange={(e) => setRightId(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#090B0E] px-4 py-3 text-sm font-medium text-white focus:border-[#FACC15] focus:outline-none"
          >
            {BIKE_COMPARATOR_LIST.map((bike) => (
              <option key={bike.id} value={bike.id}>
                {bike.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {[leftBike, rightBike].map((bike, idx) => (
          <div
            key={`${bike.id}-${idx}`}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#090B0E] p-5"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block rounded-md bg-amber-400/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#FACC15]">
                    {bike.segment}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    {bike.name}
                  </h3>
                </div>
                <span className="font-[family-name:var(--font-mono)] text-xs text-slate-500">
                  #{idx === 0 ? "A" : "B"}
                </span>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#12161E] p-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Gauge className="h-3.5 w-3.5 text-[#FACC15]" />
                  Observed Benchmark / Highlight
                </div>
                <div className="mt-1 text-sm font-bold text-white">
                  {bike.highlightNumber}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">
                  {bike.coveredFormat}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Ideal Rider Profile
                </div>
                <p className="mt-1 text-sm text-slate-200">{bike.bestFor}</p>
              </div>

              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <Award className="h-3.5 w-3.5" />
                  Danish&apos;s Field Take
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  {bike.danishVerdict}
                </p>
              </div>
            </div>

            <a
              href={bike.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-[#FACC15] transition-colors hover:bg-amber-400 hover:text-[#090B0E]"
            >
              {bike.sourceLabel}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
