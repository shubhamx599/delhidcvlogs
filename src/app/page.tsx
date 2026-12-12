import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Compass,
  ExternalLink,
  Flame,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { YouTubeIcon, InstagramIcon } from "@/components/SocialIcons";
import {
  BRANDS_AND_EVENTS,
  CREATOR_PROFILE,
  SOCIAL_PLATFORMS,
} from "@/data/profile";
import { GARAGE_BIKES } from "@/data/garage";
import { GEAR_ITEMS } from "@/data/gear";
import { CONTENT_ARCHIVE } from "@/data/reviews";
import { HomeReviewsPreview } from "@/components/HomeReviewsPreview";
import { VideoFacade } from "@/components/VideoFacade";

export default function HomePage() {
  const featuredSeries = CONTENT_ARCHIVE[0]; // Mission Rhino Ep.5
  const topGarage = GARAGE_BIKES.slice(0, 3);
  const featuredGear = GEAR_ITEMS.slice(0, 4);

  return (
    <div className="bg-carbon-grid">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img
            src="/images/hero-black-panther.jpg"
            alt="Black Panther custom streetfighter motorcycle in Delhi night rain"
            className="h-full w-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090B0E] via-[#090B0E]/88 to-[#090B0E]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090B0E] via-transparent to-[#090B0E]/60" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-[#12161E]/90 px-3.5 py-1.5 backdrop-blur">
                <BadgeCheck className="h-4 w-4 shrink-0 text-[#FACC15]" />
                <span className="font-[family-name:var(--font-mono)] text-[11px] sm:text-xs font-semibold tracking-wider text-amber-200 uppercase whitespace-nowrap">
                  Verified · YouTube · IG · Threads
                </span>
              </div>

              <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Danish Ansari
                <span className="mt-1 block text-[#FACC15]">
                  Rider. Reviewer. Modifier.
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                The voice behind <strong className="text-white">DELHI DC VLOGS</strong>,{" "}
                <strong className="text-white">@dc_vlogss</strong>, and{" "}
                <strong className="text-white">Danish Journey</strong> — testing
                India&apos;s newest motorcycles, EVs, budget modifications, and
                extreme Himalayan endurance routes since 2012.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/collaborate"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-6 py-3.5 text-sm font-bold text-[#090B0E] shadow-xl shadow-amber-400/25 transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  <Sparkles className="h-4 w-4" />
                  Collaborate / Media Kit
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/garage"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-[#FACC15] hover:text-[#FACC15]"
                >
                  <Wrench className="h-4 w-4" />
                  Explore My Garage
                </Link>
                <Link
                  href="/links"
                  className="inline-flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-5 py-3.5 text-sm font-semibold text-red-200 transition-colors hover:bg-red-500/20"
                >
                  <Flame className="h-4 w-4 text-[#EF4444]" />
                  Bio Hub (/links)
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#FACC15]" />
                  Delhi NCR, India
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  RIDE HARD RIDE SAFE
                </span>
                <a
                  href={`mailto:${CREATOR_PROFILE.primaryEmail}`}
                  className="font-[family-name:var(--font-mono)] text-slate-300 hover:text-[#FACC15]"
                >
                  {CREATOR_PROFILE.primaryEmail}
                </a>
              </div>
            </div>

            {/* Right Telemetry HUD Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0D1017]/90 p-5 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Creator Telemetry · Dec 2026
                    </span>
                  </div>
                  <span className="rounded bg-amber-400/15 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#FACC15]">
                    ACTIVE ON ROAD
                  </span>
                </div>

                <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                  <div className="relative aspect-[4/3]">
                    <img
                      src="/images/rider-highway-profile.jpg"
                      alt="Moto-vlogger in full black helmet and armored jacket beside custom motorcycle"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090B0E] via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                      <div>
                        <div className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[#FACC15]">
                          Featured Active Ride
                        </div>
                        <div className="font-[family-name:var(--font-display)] text-base font-bold text-white">
                          Mission Rhino · Delhi → Kolkata
                        </div>
                      </div>
                      <Link
                        href="/garage"
                        className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur hover:bg-[#FACC15] hover:text-[#090B0E]"
                      >
                        Garage Specs
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <a
                    href="https://www.youtube.com/@DelhiDcVlogs"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/10 bg-white/5 p-3 transition-colors hover:border-red-500/40"
                  >
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <YouTubeIcon className="h-3.5 w-3.5 text-red-500" />
                      DELHI DC VLOGS
                    </div>
                    <div className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                      452K+
                    </div>
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400">
                      136.5M+ YT Views
                    </div>
                  </a>

                  <a
                    href="https://www.instagram.com/dc_vlogss"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/10 bg-white/5 p-3 transition-colors hover:border-amber-400/40"
                  >
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <InstagramIcon className="h-3.5 w-3.5 text-pink-400" />
                      @dc_vlogss
                    </div>
                    <div className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                      132K+
                    </div>
                    <div className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400">
                      Verified · 2,787 Posts
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REACH TELEMETRY STRIP */}
      <section className="border-b border-white/10 bg-[#0D1016]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: "Combined Community", value: CREATOR_PROFILE.combinedFollowers, sub: "Across 4 verified hubs" },
            { label: "Total YouTube Views", value: CREATOR_PROFILE.combinedYoutubeViews, sub: "DELHI DC + Journey" },
            { label: "Videos Published", value: CREATOR_PROFILE.totalVideos, sub: "Reviews, Mods & Rides" },
            { label: "Creator Experience", value: `${CREATOR_PROFILE.yearsActive} Yrs`, sub: "Since Jul 9, 2012" },
            { label: "Danish Journey YT", value: "35.2K", sub: "16.65M+ views" },
            { label: "Threads Followers", value: "15.2K", sub: "Verified @dc_vlogss" },
          ].map((stat) => (
            <div key={stat.label} className="bg-[#0D1016] px-4 py-6 text-center sm:px-6">
              <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#FACC15] sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-white">
                {stat.label}
              </div>
              <div className="mt-0.5 font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BRANDS, OEMs & LAUNCH EVENTS MARQUEE */}
      <section className="border-b border-white/10 bg-[#090B0E] py-6 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-widest text-slate-400">
            OEMs, EV Makers, Gear &amp; Workshops Featured Across Reviews &amp; Events
          </span>
          <Link href="/collaborate" className="text-xs font-semibold text-[#FACC15] hover:underline">
            Partner With Danish →
          </Link>
        </div>
        <div className="relative overflow-hidden py-2">
          <div className="animate-marquee gap-4">
            {[...BRANDS_AND_EVENTS, ...BRANDS_AND_EVENTS].map((b, i) => (
              <div
                key={`${b.name}-${i}`}
                className="flex shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-[#12161E] px-4 py-2.5"
              >
                <span className="font-[family-name:var(--font-display)] text-sm font-bold text-white">
                  {b.name}
                </span>
                <span className="text-xs text-slate-400">· {b.context}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURRENT SERIES SPOTLIGHT */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border border-white/10 bg-[#11151D] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold text-red-300">
              <Compass className="h-3.5 w-3.5" />
              Active Expedition · Dec 2026
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
              Mission Rhino: 800KM+ Delhi to West Bengal
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Riding his modified <strong className="text-white">Hero Xtreme 125R (&ldquo;Black Panther&rdquo;)</strong> non-stop across states to rescue his long-time{" "}
              <strong className="text-white">Bajaj Dominar 400 (&ldquo;Rhino&rdquo;)</strong> after 4 years — complete with real-world highway endurance, Kolkata tyre hunting, and breakdown storytelling.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/garage"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-5 py-2.5 text-sm font-bold text-[#090B0E] hover:bg-amber-300"
              >
                See Black Panther &amp; Rhino Builds
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://www.youtube.com/@Danishjourney05"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:border-white/40"
              >
                Danish Journey YT
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <VideoFacade item={featuredSeries} />
          </div>
        </div>
      </section>

      {/* MY GARAGE PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[#FACC15]">
              Signature Machines
            </span>
            <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
              Inside Danish&apos;s Garage
            </h2>
          </div>
          <Link
            href="/garage"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#FACC15] hover:underline"
          >
            All Builds &amp; Bike Comparator
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {topGarage.map((bike) => (
            <Link
              key={bike.id}
              href={`/garage#${bike.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#12161E] transition-all hover:-translate-y-1 hover:border-amber-400/50"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={bike.image}
                  alt={`${bike.nickname} — ${bike.model}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12161E] via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-[#FACC15] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#090B0E] shadow-lg shadow-black/50">
                  {bike.plateOrTag}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="text-xs font-medium text-slate-400">
                    {bike.category}
                  </div>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    {bike.nickname}{" "}
                    <span className="text-sm font-normal text-slate-400">
                      · {bike.model}
                    </span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {bike.summary}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-semibold text-[#FACC15]">
                  <span>{bike.testedHighlight.split("·")[0]}</span>
                  <span className="inline-flex items-center gap-1">
                    Build Specs <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FILTERABLE REVIEWS & REELS */}
      <HomeReviewsPreview />

      {/* GEAR & MOD ESSENTIALS TEASER */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#11141B]">
          <div className="grid items-center lg:grid-cols-12">
            <div className="relative h-64 lg:col-span-5 lg:h-full">
              <img
                src="/images/creator-gear-flatlay.jpg"
                alt="Riding helmet, boots, gloves, action cameras, and bike maintenance kit"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#11141B]/90 hidden lg:block" />
            </div>
            <div className="p-6 sm:p-10 lg:col-span-7 space-y-6">
              <div>
                <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[#FACC15]">
                  Tested on Highways &amp; Trails
                </span>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold text-white">
                  Shop My Riding Gear, Cameras &amp; Mods
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  Every helmet, armored DSG boot/glove, DJI/Insta360 camera, HJG fog lamp, and WD-40 maintenance essential featured in Danish&apos;s vlogs — organized in one storefront.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {featuredGear.map((g) => (
                  <Link
                    key={g.id}
                    href={`/go/${g.slug}`}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#090B0E] p-3.5 transition-colors hover:border-amber-400/50"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-[#FACC15]">
                        {g.brand} · {g.badge}
                      </div>
                      <div className="truncate text-sm font-semibold text-white">
                        {g.name}
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                  </Link>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/gear"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-5 py-3 text-sm font-bold text-[#090B0E] hover:bg-amber-300"
                >
                  Open Full Gear Storefront
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/partners"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:border-white/30"
                >
                  Delhi-NCR Mod Workshops
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL BRAND CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-[#1A1F2B] via-[#11141B] to-[#090B0E] p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-widest text-[#FACC15]">
                For OEMs, Dealerships, Gear &amp; Aftermarket Brands
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                Ready to Put Your Machine or Brand in Front of 634K+ Riders?
              </h2>
              <p className="text-sm text-slate-300 sm:text-base">
                Access Danish&apos;s live multi-platform Media Kit, print a clean 1-page PDF for your marketing team, or submit a campaign brief directly.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/collaborate"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-7 py-4 text-sm font-bold text-[#090B0E] shadow-lg shadow-amber-400/20 hover:bg-amber-300"
              >
                Launch Brand Inquiry &amp; Media Kit
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${CREATOR_PROFILE.primaryEmail}`}
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-[family-name:var(--font-mono)] text-xs text-slate-200 hover:border-white/30"
              >
                {CREATOR_PROFILE.primaryEmail}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
