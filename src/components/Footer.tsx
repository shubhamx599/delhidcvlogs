import React from "react";
import Link from "next/link";
import { Mail, MapPin, ShieldCheck, ExternalLink } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { CREATOR_PROFILE, OTHER_SOCIALS, SOCIAL_PLATFORMS } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07080B] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandMark />
            <p className="text-sm leading-relaxed text-slate-400">
              {CREATOR_PROFILE.bioSummary}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              {CREATOR_PROFILE.safetyMotto}
            </div>
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-wider text-white">
              Explore Hub
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/garage" className="hover:text-[#FACC15]">
                  My Garage & Custom Builds
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-[#FACC15]">
                  Bike & EV Reviews Archive
                </Link>
              </li>
              <li>
                <Link href="/gear" className="hover:text-[#FACC15]">
                  Riding Gear & Camera Kit
                </Link>
              </li>
              <li>
                <Link href="/partners" className="hover:text-[#FACC15]">
                  Delhi-NCR Workshops & Dealers
                </Link>
              </li>
              <li>
                <Link href="/collaborate" className="hover:text-[#FACC15]">
                  Brand Media Kit & Inquiries
                </Link>
              </li>
              <li>
                <Link href="/links" className="hover:text-[#FACC15]">
                  Mobile Bio Links (/links)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-wider text-white">
              Official Channels
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SOCIAL_PLATFORMS.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#FACC15]"
                  >
                    <span>
                      {p.name.replace("YouTube — ", "YT: ")} ({p.metricValue})
                    </span>
                    <ExternalLink className="h-3 w-3 text-slate-500" />
                  </a>
                </li>
              ))}
              {OTHER_SOCIALS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#FACC15]"
                  >
                    <span>{s.name}</span>
                    <ExternalLink className="h-3 w-3 text-slate-500" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-wider text-white">
              Sponsorship & Business
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href={`mailto:${CREATOR_PROFILE.primaryEmail}`}
                className="flex items-center gap-2 text-[#FACC15] hover:underline"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {CREATOR_PROFILE.primaryEmail}
              </a>
              <a
                href={`mailto:${CREATOR_PROFILE.secondaryEmail}`}
                className="flex items-center gap-2 text-slate-400 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {CREATOR_PROFILE.secondaryEmail}
              </a>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="h-4 w-4 shrink-0" />
                {CREATOR_PROFILE.location}
              </div>
            </div>
            <Link
              href="/collaborate"
              className="inline-block rounded-lg border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-[#FACC15] hover:bg-amber-400 hover:text-[#090B0E] transition-colors"
            >
              Pitch a Brand Campaign →
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Danish Ansari — DELHI DC VLOGS. RIDE HARD RIDE SAFE.
          </p>
          <p>
            Verified stats snapshot: Dec 2026 · Built for high-speed mobile browsing
          </p>
        </div>
      </div>
    </footer>
  );
}
