import React from "react";

interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-amber-400/40 bg-gradient-to-br from-[#171B23] to-[#090B0E] shadow-lg shadow-amber-400/10">
        <svg
          viewBox="0 0 36 36"
          className="h-6 w-6"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 24C5 15.163 11.492 8 19.5 8C24.8 8 29.4 10.9 31.8 15.3"
            stroke="#FACC15"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M27.5 24.5C29.7 21.8 30.8 18.5 30.8 15"
            stroke="#EF4444"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M10.5 23.5L17.5 14.5L20 18.5L26 13"
            stroke="#F8FAFC"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="24" r="2.2" fill="#FACC15" />
        </svg>
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="font-[family-name:var(--font-display)] text-base font-bold tracking-wider text-white uppercase">
            DELHI <span className="text-[#FACC15]">DC</span> VLOGS
          </div>
          <div className="font-[family-name:var(--font-mono)] text-[10px] tracking-widest text-slate-400 uppercase">
            Danish Ansari · @dc_vlogss
          </div>
        </div>
      )}
    </div>
  );
}
