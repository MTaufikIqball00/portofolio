import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { siteConfig } from "@/config/site";
import { ArrowRight } from "lucide-react";
import React from "react";

interface HeroSectionProps {
  publicReposCount?: number;
}

export function HeroSection({ publicReposCount = 61 }: HeroSectionProps) {
  return (
    <section className="pt-16 pb-16 sm:pt-24 sm:pb-20">
      <FadeIn immediate className="space-y-8 max-w-4xl">
        {/* Micro-label */}
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#919191]">
          PORTFOLIO · HOME
        </p>

        {/* Main Editorial Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-semibold tracking-[-0.03em] text-[#F5F5F5] leading-[1.06]">
          {siteConfig.tagline}
        </h1>

        {/* Concise 2-line Friendly Indonesian Description */}
        <p className="text-base sm:text-lg text-[#919191] leading-relaxed max-w-2xl">
          {siteConfig.heroSubtext}
        </p>

        {/* 2 Clean Editorial CTAs */}
        <div className="pt-2 flex flex-wrap items-center gap-3.5">
          <Button href="/projects" variant="primary" size="md">
            <span>SELECTED WORK</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>

          <Button href="/about" variant="outline" size="md">
            <span>ABOUT ME</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>

          <span className="hidden sm:inline-flex items-center gap-2 text-[11px] font-mono text-[#787878] pl-2">
            <span>Tekan</span>
            <kbd className="px-1.5 py-0.5 rounded-sm border border-white/[0.12] bg-[#121212] text-[#C5C5C5] text-[10px]">
              Ctrl K
            </kbd>
            <span>untuk jelajah cepat</span>
          </span>
        </div>
      </FadeIn>

      {/* 3-Column Metadata Strip under thin divider */}
      <FadeIn
        immediate
        className="mt-16 sm:mt-20 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
      >
        <div className="space-y-1.5">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#787878]">
            FOCUS
          </p>
          <p className="text-sm font-medium text-[#F5F5F5]">
            Enterprise AI, Rust Systems &amp; Full-Stack Web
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
