import React from "react";
import type { Metadata } from "next";
import { BadgeCheck, CheckCircle2, ExternalLink, Mail, MapPin } from "lucide-react";
import {
  BRANDS_AND_EVENTS,
  COLLAB_SERVICES,
  CREATOR_PROFILE,
  SOCIAL_PLATFORMS,
} from "@/data/profile";
import { CollaborationForm } from "@/components/CollaborationForm";
import { MediaKitPrintTrigger } from "@/components/MediaKitPrintTrigger";
import { BrandMark } from "@/components/BrandMark";

export const metadata: Metadata = {
  title: "Collaborate & Brand Media Kit",
  description:
    "Partner with Danish Ansari (DELHI DC VLOGS / @dc_vlogss). View verified multi-platform reach (634K+ community, 153M+ views), download 1-page PDF media kit, and submit campaign inquiries.",
};

export default async function CollaboratePage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="bg-carbon-grid py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Screen Header */}
        <div className="no-print flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[#FACC15]">
              <BadgeCheck className="h-4 w-4" />
              Official Brand Partnerships &amp; Media Kit
            </div>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              Partner With Danish Ansari
            </h1>
            <p className="text-base leading-relaxed text-slate-300">
              Reach <strong className="text-white">634K+ automotive followers</strong> across YouTube, Instagram, and Threads with high-trust Hinglish reviews, Delhi-NCR showroom traffic, and pan-India endurance testing.
            </p>
          </div>
          <MediaKitPrintTrigger />
        </div>

        {/* Printable One-Page Media Kit Executive Summary (Also visible neatly on screen & formatted cleanly on Print/PDF) */}
        <section className="print-only-sheet rounded-3xl border border-white/10 bg-[#11141B] p-6 sm:p-8 space-y-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
            <BrandMark />
            <div className="space-y-1 text-left sm:text-right text-xs">
              <div className="font-bold text-white print:text-slate-900">
                {CREATOR_PROFILE.fullName} ({CREATOR_PROFILE.primaryHandle})
              </div>
              <div className="flex items-center gap-1.5 sm:justify-end text-slate-400 print:text-slate-600">
                <Mail className="h-3.5 w-3.5" />
                {CREATOR_PROFILE.primaryEmail}
              </div>
              <div className="flex items-center gap-1.5 sm:justify-end text-slate-400 print:text-slate-600">
                <MapPin className="h-3.5 w-3.5" />
                {CREATOR_PROFILE.location} · Active Since {CREATOR_PROFILE.activeSince}
              </div>
            </div>
          </div>

          {/* Verified Platform Breakdown */}
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-wider text-[#FACC15] print:text-slate-900">
              Verified Multi-Platform Reach (Snapshot: Dec 2026)
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SOCIAL_PLATFORMS.map((plat) => (
                <div
                  key={plat.id}
                  className="print-card rounded-2xl border border-white/10 bg-[#090B0E] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-300 print:text-slate-700">
                      {plat.name}
                    </span>
                    {plat.verified && (
                      <BadgeCheck className="h-4 w-4 text-[#FACC15]" />
                    )}
                  </div>
                  <div className="font-[family-name:var(--font-display)] text-3xl font-bold text-white print:text-slate-900">
                    {plat.metricValue}
                  </div>
                  <div className="font-[family-name:var(--font-mono)] text-[11px] text-[#FACC15] print:text-slate-700">
                    {plat.handle} · {plat.metricLabel}
                  </div>
                  <p className="text-xs text-slate-400 print:text-slate-600">
                    {plat.secondaryMetric}
                  </p>
                  <a
                    href={plat.url}
                    target="_blank"
                    rel="noreferrer"
                    className="no-print inline-flex items-center gap-1 text-[11px] font-semibold text-slate-300 hover:text-[#FACC15]"
                  >
                    Visit Channel <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables & Services */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-wider text-white print:text-slate-900">
                Campaign Formats Offered
              </h2>
              <div className="space-y-3">
                {COLLAB_SERVICES.map((svc) => (
                  <div
                    key={svc.id}
                    className="print-card rounded-2xl border border-white/10 bg-[#090B0E] p-4"
                  >
                    <div className="flex items-center gap-2 font-semibold text-white print:text-slate-900">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FACC15]" />
                      {svc.title}
                    </div>
                    <p className="mt-1 pl-6 text-xs text-slate-300 print:text-slate-700">
                      {svc.deliverables}
                    </p>
                    <p className="mt-1 pl-6 text-[11px] text-slate-400 print:text-slate-600">
                      <strong>Best for:</strong> {svc.idealFor}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-wider text-white print:text-slate-900">
                Audience &amp; Brand Highlights
              </h2>
              <div className="print-card rounded-2xl border border-white/10 bg-[#090B0E] p-5 space-y-4 text-xs leading-relaxed text-slate-300 print:text-slate-700">
                <div>
                  <strong className="text-white print:text-slate-900">
                    Total Lifetime YouTube Views:
                  </strong>{" "}
                  153.19M+ (136.5M+ on DELHI DC VLOGS · 16.65M+ on Danish Journey)
                </div>
                <div>
                  <strong className="text-white print:text-slate-900">
                    Core Demographic:
                  </strong>{" "}
                  Indian commuter &amp; performance bike buyers, EV early adopters,
                  custom modification enthusiasts, and Delhi-NCR showroom buyers.
                </div>
                <div>
                  <strong className="text-white print:text-slate-900">
                    Story Highlights &amp; Events:
                  </strong>{" "}
                  {CREATOR_PROFILE.storyHighlights.join(" · ")}
                </div>
                <div>
                  <strong className="text-white print:text-slate-900">
                    Brands &amp; Events Covered:
                  </strong>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {BRANDS_AND_EVENTS.slice(0, 10).map((b) => (
                      <span
                        key={b.name}
                        className="rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[11px] text-slate-200 print:border-slate-300 print:text-slate-800"
                      >
                        {b.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Brand Inquiry Form */}
        <div className="no-print">
          <CollaborationForm initialType={params?.type} />
        </div>
      </div>
    </div>
  );
}
