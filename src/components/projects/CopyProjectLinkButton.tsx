"use client";

import { Check, Share2 } from "lucide-react";
import React, { useState } from "react";

export function CopyProjectLinkButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-sm border border-white/[0.12] bg-[#121212] text-[11px] font-medium uppercase tracking-[0.08em] text-[#C5C5C5] hover:text-[#F5F5F5] hover:border-white/[0.3] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F5F5]"
      aria-label="Salin tautan halaman proyek"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-[#86C5B1]" />
          <span className="text-[#86C5B1]">LINK COPIED</span>
        </>
      ) : (
        <>
          <Share2 className="w-3.5 h-3.5" />
          <span>SHARE</span>
        </>
      )}
    </button>
  );
}
