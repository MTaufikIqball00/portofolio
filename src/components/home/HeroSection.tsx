import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { siteConfig } from "@/config/site";
import { VERIFIED_FALLBACK_PROJECTS } from "@/lib/github/fallback-data";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import React from "react";

interface HeroSectionProps {
  publicReposCount?: number;
}

export function HeroSection({
  publicReposCount = siteConfig.publicReposFallback,
}: HeroSectionProps) {
  const flagshipCount = VERIFIED_FALLBACK_PROJECTS.length;

  return (
    <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-20 overflow-hidden">
      {/* Subtle architectural grid & top-right Platinum spotlight */}
      <div
        className="pointer-events-none absolute -inset-x-6 top-0 h-[440px] bg-editorial-grid opacity-90"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -inset-x-6 top-0 h-[440px] bg-hero-spotlight"
        aria-hidden="true"
      />

      {/* Asymmetric 12-column editorial layout */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        <FadeIn immediate className="lg:col-span-8 space-y-7">
          {/* Micro-label */}
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#919191]">
            PORTFOLIO · HOME
          </p>

          {/* Main Editorial Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.03em] text-[#F5F5F5] leading-[1.06]">
            {siteConfig.tagline}
          </h1>

          {/* Concise Friendly Indonesian Description */}
          <p className="text-base sm:text-lg text-[#919191] leading-relaxed max-w-2xl">
            {siteConfig.heroSubtext}
          </p>

          {/* 2 Clean Editorial CTAs + Quick Search Hint */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <Button href="/projects" variant="primary" size="md">
              <span>SELECTED WORK</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>

            <Button href="/about" variant="outline" size="md">
              <span>ABOUT ME</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>

            <span className="hidden sm:inline-flex items-center gap-2 text-[11px] font-mono text-[#787878] pl-1">
              <span>Tekan</span>
              <kbd className="px-1.5 py-0.5 rounded-sm border border-white/[0.12] bg-[#121212] text-[#C5C5C5] text-[10px]">
                Ctrl K
              </kbd>
              <span>untuk jelajah cepat</span>
            </span>
          </div>
        </FadeIn>

        {/* Right 4 Columns: Latest Public Build & Verified Snapshot Card */}
        <FadeIn immediate delay={0.06} className="lg:col-span-4">
          <div className="rounded-sm border border-white/[0.10] bg-[#121212]/90 backdrop-blur-sm p-5 sm:p-6 space-y-5 hover:border-white/[0.22] transition-colors">
            <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-white/[0.08]">
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#919191]">
                LATEST PUBLIC BUILD
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#86C5B1]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#86C5B1]" aria-hidden="true" />
                <span>DES 2026</span>
              </span>
            </div>

            <Link
              href="/projects/aeghischain"
              className="block group space-y-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F5F5] rounded-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-base font-semibold text-[#F5F5F5] group-hover:text-[#C5C5C5] transition-colors leading-snug">
                  AEGISCHAIN — OmniChain Sentinel
                </h2>
                <ArrowUpRight className="w-4 h-4 text-[#919191] group-hover:text-[#F5F5F5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 mt-0.5" />
              </div>
              <p className="text-xs text-[#919191] leading-relaxed line-clamp-2">
                Auditor keamanan smart contract Solidity &amp; Rust Anchor dengan 10-crate Axum workspace, monitor Sepolia, dan ekspor SARIF 2.1.0.
              </p>
              <div className="pt-1 flex flex-wrap gap-1.5 text-[10px] font-mono text-[#C5C5C5]">
                <span className="px-2 py-0.5 rounded-sm bg-[#181818] border border-white/[0.08]">
                  Rust Axum
                </span>
                <span className="px-2 py-0.5 rounded-sm bg-[#181818] border border-white/[0.08]">
                  Next.js 15
                </span>
                <span className="px-2 py-0.5 rounded-sm bg-[#181818] border border-white/[0.08]">
                  SARIF 2.1.0
                </span>
              </div>
            </Link>

            <div className="pt-4 border-t border-white/[0.08] grid grid-cols-2 gap-4">
              <div>
                <p className="text-lg font-semibold font-mono text-[#F5F5F5]">
                  {publicReposCount}+
                </p>
                <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#787878]">
                  PUBLIC REPOS
                </p>
              </div>
              <div>
                <p className="text-lg font-semibold font-mono text-[#F5F5F5]">
                  {flagshipCount}
                </p>
                <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#787878]">
                  FLAGSHIP SYSTEMS
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* 3-Column Metadata Strip under thin divider */}
      <FadeIn
        immediate
        className="relative mt-14 sm:mt-16 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
      >
        <div className="space-y-1.5">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#787878]">
            FOCUS
          </p>
          <p className="text-sm font-medium text-[#F5F5F5]">
            Enterprise AI, Rust Systems &amp; Smart Contract Security
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#787878]">
            APPROACH
          </p>
          <p className="text-sm font-medium text-[#F5F5F5]">
            Berbasis bukti, arsitektur aman &amp; ramah pengguna
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#787878]">
            BASED IN
          </p>
          <p className="text-sm font-medium text-[#F5F5F5]">
            {siteConfig.location} · {publicReposCount}+ Repositori Publik
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
