"use client";

import React, { useState } from "react";
import { Play, ExternalLink } from "lucide-react";
import type { ContentItem } from "@/data/reviews";
import { YouTubeIcon, InstagramIcon } from "./SocialIcons";

interface VideoFacadeProps {
  item: ContentItem;
}

export function VideoFacade({ item }: VideoFacadeProps) {
  const [playing, setPlaying] = useState(false);
  const [imgSrc, setImgSrc] = useState(
    item.youtubeId
      ? `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`
      : item.fallbackImage
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#12161E] transition-all hover:border-amber-400/40">
      <div className="relative aspect-video w-full overflow-hidden bg-[#090B0E]">
        {playing && item.youtubeId ? (
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0`}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            <img
              src={imgSrc}
              alt={item.title}
              onError={() => {
                if (imgSrc !== item.fallbackImage) {
                  setImgSrc(item.fallbackImage);
                }
              }}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B0E] via-[#090B0E]/20 to-transparent" />

            <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium text-white backdrop-blur">
                {item.platform === "Instagram Reel" ? (
                  <InstagramIcon className="h-3 w-3 text-pink-400" />
                ) : (
                  <YouTubeIcon className="h-3 w-3 text-red-500" />
                )}
                {item.platform}
              </span>
              <span className="rounded-full bg-amber-400/90 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#090B0E]">
                {item.brand}
              </span>
            </div>

            {item.youtubeId ? (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`Play ${item.title}`}
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EF4444] text-white shadow-xl shadow-red-600/40 transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </span>
              </button>
            ) : (
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Watch ${item.title}`}
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md border border-white/30 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#FACC15] group-hover:text-[#090B0E]">
                  <ExternalLink className="h-5 w-5" />
                </span>
              </a>
            )}
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
            <span className="font-semibold text-[#FACC15]">{item.metricBadge}</span>
            <span>{item.dateLabel}</span>
          </div>
          <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-white">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            {item.summary}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
          <span className="text-xs font-medium text-slate-400">
            {item.category}
          </span>
          <a
            href={item.externalUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FACC15] hover:underline"
          >
            {item.youtubeId ? "Open on YouTube" : "Watch Reel"}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
