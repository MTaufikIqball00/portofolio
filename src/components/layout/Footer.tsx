"use client";

import { siteConfig } from "@/config/site";
import { Check, Copy } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

export function Footer() {
  const currentYear = 2026;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#080808] py-10 print:hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        {/* Left: Monogram TI. + brief tagline */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="text-base font-bold tracking-[-0.04em] text-[#F5F5F5] hover:text-[#C5C5C5] transition-colors"
          >
            {siteConfig.monogram}
          </Link>
          <span className="h-3.5 w-px bg-white/[0.14]" aria-hidden="true" />
          <p className="text-xs text-[#919191]">
            {siteConfig.fullName} — AI &amp; Full-Stack Systems
          </p>
        </div>

        {/* Right: Uppercase Links & Copyright */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium uppercase tracking-[0.18em]">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#919191] hover:text-[#F5F5F5] transition-colors"
          >
            GITHUB
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#919191] hover:text-[#F5F5F5] transition-colors"
          >
            LINKEDIN
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 text-[#919191] hover:text-[#F5F5F5] transition-colors cursor-pointer uppercase tracking-[0.18em]"
            aria-label="Salin alamat email"
            title={`Salin ${siteConfig.email}`}
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-[#86C5B1]" />
                <span className="text-[#86C5B1]">COPIED</span>
              </>
            ) : (
              <>
                <span>EMAIL</span>
                <Copy className="w-3 h-3 opacity-70" />
              </>
            )}
          </button>
          <span className="hidden sm:inline-block h-3 w-px bg-white/[0.12]" aria-hidden="true" />
          <span className="text-[#787878] tracking-[0.14em]">
            © {currentYear} · PORTFOLIO
          </span>
        </div>
      </div>
    </footer>
  );
}
