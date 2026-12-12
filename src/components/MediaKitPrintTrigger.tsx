"use client";

import React from "react";
import { Printer } from "lucide-react";

export function MediaKitPrintTrigger() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-xl border border-amber-400/50 bg-amber-400/15 px-5 py-3 text-sm font-bold text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#090B0E]"
    >
      <Printer className="h-4 w-4" />
      Download / Print 1-Page PDF Media Kit
    </button>
  );
}
