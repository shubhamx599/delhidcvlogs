"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, ShieldCheck, BarChart3 } from "lucide-react";
import type { GoLinkConfig } from "@/data/links";

interface GoRedirectCardProps {
  config: GoLinkConfig;
  totalClicks: number;
}

export function GoRedirectCard({ config, totalClicks }: GoRedirectCardProps) {
  const [countdown, setCountdown] = useState(3);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (countdown <= 0) {
      window.open(config.destination, "_blank", "noopener,noreferrer");
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown, paused, config.destination]);

  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-white/15 bg-[#11141B] p-8 text-center shadow-2xl space-y-6">
      <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#FACC15]">
        <ShieldCheck className="h-4 w-4" />
        DELHI DC VLOGS · Branded Link Hub
      </div>

      <div className="space-y-2">
        <div className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-slate-400">
          {config.category}
        </div>
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
          {config.label}
        </h1>
        <p className="text-xs text-slate-400">{config.note}</p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#090B0E] p-4 space-y-2">
        <div className="flex items-center justify-center gap-2 font-[family-name:var(--font-mono)] text-xs text-emerald-300">
          <BarChart3 className="h-4 w-4" />
          <span>Tracked Clicks on /go/{config.slug}: {totalClicks}</span>
        </div>
        <div className="truncate font-[family-name:var(--font-mono)] text-[11px] text-slate-500">
          Destination: {config.destination}
        </div>
      </div>

      <div className="space-y-3">
        <a
          href={config.destination}
          target="_blank"
          rel="noreferrer"
          onClick={() => setPaused(true)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-6 py-3.5 text-sm font-bold text-[#090B0E] hover:bg-amber-300"
        >
          Open Destination Now
          <ExternalLink className="h-4 w-4" />
        </a>

        <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
          <Link
            href="/gear"
            className="inline-flex items-center gap-1 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Gear &amp; Mods
          </Link>

          {!paused ? (
            <button
              type="button"
              onClick={() => setPaused(true)}
              className="font-[family-name:var(--font-mono)] text-[#FACC15] hover:underline"
            >
              Opening tab in {countdown}s (Pause)
            </button>
          ) : (
            <span className="font-[family-name:var(--font-mono)] text-slate-500">
              Auto-open paused
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
