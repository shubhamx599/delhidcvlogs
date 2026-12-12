import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  ExternalLink,
  Flame,
  Mail,
  ShoppingBag,
  Sparkles,
  Wrench,
  MessageCircle,
} from "lucide-react";
import { YouTubeIcon, InstagramIcon } from "@/components/SocialIcons";
import { CREATOR_PROFILE, OTHER_SOCIALS } from "@/data/profile";
import { readJsonStore } from "@/lib/storage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Bio Links Hub (@dc_vlogss)",
  description:
    "Official mobile link hub for Danish Ansari (@dc_vlogss) — active brand campaigns, latest Mission Rhino vlogs, riding gear shop, and brand collaborations.",
};

export default async function LinksHubPage() {
  const clicks = await readJsonStore<Record<string, number>>("clicks.json", {});
  const totalTrackedClicks = Object.values(clicks).reduce((a, b) => a + b, 0);

  return (
    <div className="bg-carbon-grid min-h-[85vh] py-10 sm:py-14">
      <div className="mx-auto max-w-md px-4 space-y-6">
        {/* Profile Header Card */}
        <div className="rounded-3xl border border-white/15 bg-[#11141B] p-6 text-center shadow-2xl">
          <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-2 border-[#FACC15] shadow-lg shadow-amber-400/20">
            <img
              src="/images/rider-highway-profile.jpg"
              alt="Danish Ansari — @dc_vlogss"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-4 flex items-center justify-center gap-1.5">
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
              Danish Ansari
            </h1>
            <BadgeCheck className="h-5 w-5 text-sky-400" />
          </div>
          <p className="font-[family-name:var(--font-mono)] text-xs text-[#FACC15]">
            @dc_vlogss · Rider | Reviewer · Delhi
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            634K+ Community · 153M+ Views · RIDE HARD RIDE SAFE
          </p>

          {totalTrackedClicks > 0 && (
            <div className="mt-3 inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] text-emerald-300">
              {totalTrackedClicks} Tracked Bio Link Clicks Logged
            </div>
          )}
        </div>

        {/* Highlighted Active Campaign (Replaces raw bit.ly) */}
        <Link
          href="/go/wd40"
          className="group flex items-center justify-between rounded-2xl border border-amber-400 bg-gradient-to-r from-amber-400/20 via-amber-400/10 to-[#11141B] p-4 shadow-lg shadow-amber-400/10 transition-transform hover:-translate-y-0.5"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FACC15] text-[#090B0E]">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <div className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-[#FACC15]">
                Active Bio Campaign · WD-40
              </div>
              <div className="text-sm font-bold text-white">
                WD-40 Multi-Use Bike Care Link
              </div>
            </div>
          </div>
          <ExternalLink className="h-4 w-4 text-[#FACC15] transition-transform group-hover:translate-x-0.5" />
        </Link>

        {/* Core Links Stack */}
        <div className="space-y-3">
          <Link
            href="/go/youtube-main"
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#12161E] p-4 transition-colors hover:border-red-500/50"
          >
            <div className="flex items-center gap-3.5">
              <YouTubeIcon className="h-5 w-5 shrink-0 text-red-500" />
              <div>
                <div className="text-sm font-bold text-white">
                  DELHI DC VLOGS (YouTube Main)
                </div>
                <div className="text-xs text-slate-400">
                  452K Subscribers · Reviews &amp; Splendor Mods
                </div>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-slate-400" />
          </Link>

          <Link
            href="/go/youtube-journey"
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#12161E] p-4 transition-colors hover:border-red-500/50"
          >
            <div className="flex items-center gap-3.5">
              <YouTubeIcon className="h-5 w-5 shrink-0 text-red-400" />
              <div>
                <div className="text-sm font-bold text-white">
                  Danish Journey (Touring &amp; Mission Rhino)
                </div>
                <div className="text-xs text-slate-400">
                  35.2K Subscribers · Black Panther &amp; Dominar 400
                </div>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-slate-400" />
          </Link>

          <Link
            href="/garage"
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#12161E] p-4 transition-colors hover:border-amber-400/50"
          >
            <div className="flex items-center gap-3.5">
              <Wrench className="h-5 w-5 shrink-0 text-[#FACC15]" />
              <div>
                <div className="text-sm font-bold text-white">
                  My Garage &amp; Bike Specs
                </div>
                <div className="text-xs text-slate-400">
                  Black Panther, Rhino, Splendors + Bike Comparator
                </div>
              </div>
            </div>
            <span className="font-[family-name:var(--font-mono)] text-xs text-[#FACC15]">
              Open →
            </span>
          </Link>

          <Link
            href="/gear"
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#12161E] p-4 transition-colors hover:border-amber-400/50"
          >
            <div className="flex items-center gap-3.5">
              <ShoppingBag className="h-5 w-5 shrink-0 text-[#FACC15]" />
              <div>
                <div className="text-sm font-bold text-white">
                  Shop My Riding Gear, Cameras &amp; Fog Lights
                </div>
                <div className="text-xs text-slate-400">
                  DSG Boots/Gloves, DJI Action, Insta360, HJG Lamps
                </div>
              </div>
            </div>
            <span className="font-[family-name:var(--font-mono)] text-xs text-[#FACC15]">
              Shop →
            </span>
          </Link>

          <Link
            href="/collaborate"
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#12161E] p-4 transition-colors hover:border-amber-400/50"
          >
            <div className="flex items-center gap-3.5">
              <Sparkles className="h-5 w-5 shrink-0 text-[#FACC15]" />
              <div>
                <div className="text-sm font-bold text-white">
                  Brand Collaborations &amp; Media Kit
                </div>
                <div className="text-xs text-slate-400">
                  OEMs, Dealerships, Gear &amp; Event Inquiries
                </div>
              </div>
            </div>
            <span className="font-[family-name:var(--font-mono)] text-xs text-[#FACC15]">
              Pitch →
            </span>
          </Link>
        </div>

        {/* Social Pills Row */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/go/instagram"
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-xs font-semibold text-white hover:border-pink-400/50"
          >
            <InstagramIcon className="h-4 w-4 text-pink-400" />
            Instagram (132K)
          </Link>
          <Link
            href="/go/threads"
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-xs font-semibold text-white hover:border-white/40"
          >
            <MessageCircle className="h-4 w-4 text-slate-200" />
            Threads (15.2K)
          </Link>
          {OTHER_SOCIALS.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-xs font-semibold text-slate-200 hover:border-white/40"
            >
              {s.name}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>

        <div className="text-center">
          <a
            href={`mailto:${CREATOR_PROFILE.primaryEmail}`}
            className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs text-slate-400 hover:text-[#FACC15]"
          >
            <Mail className="h-3.5 w-3.5" />
            {CREATOR_PROFILE.primaryEmail}
          </a>
        </div>
      </div>
    </div>
  );
}
