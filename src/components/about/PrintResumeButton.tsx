"use client";

import { Printer } from "lucide-react";
import React from "react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-white/[0.14] bg-[#121212] text-[11px] font-mono uppercase tracking-[0.16em] text-[#C5C5C5] hover:text-[#F5F5F5] hover:border-[#C5C5C5] transition-colors cursor-pointer print:hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F5F5]"
    >
      <Printer className="w-3.5 h-3.5" />
      <span>PRINT / SAVE PDF</span>
    </button>
  );
}
