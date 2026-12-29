"use client";

import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillCategories } from "@/config/skills";
import { VERIFIED_FALLBACK_PROJECTS } from "@/lib/github/fallback-data";
import { cn } from "@/lib/utils/cn";
import Link from "next/link";
import React, { useMemo, useState } from "react";

export function SkillsGrid() {
  const [activeDomain, setActiveDomain] = useState<string>("ALL");

  const visibleCategories = useMemo(() => {
    if (activeDomain === "ALL") return skillCategories;
    return skillCategories.filter((c) => c.title === activeDomain);
  }, [activeDomain]);

  const totalSkills = useMemo(
    () => skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0),
    []
  );

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-24">
      <SectionHeader
        badge="PORTFOLIO · EXPERTISE"
        title="Capabilities & technologies."
        description={`Setiap keahlian di bawah ini dibuktikan langsung oleh kode nyata pada ${VERIFIED_FALLBACK_PROJECTS.length} proyek unggulan terverifikasi di GitHub saya.`}
      />

      {/* Interactive Domain Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-2 pb-6 border-b border-white/[0.08]"
        role="group"
        aria-label="Filter domain keahlian"
      >
        <button
          type="button"
          onClick={() => setActiveDomain("ALL")}
          className={cn(
            "px-3.5 py-2 rounded-sm text-[11px] font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer border",
            activeDomain === "ALL"
              ? "bg-[#C5C5C5] text-[#080808] border-[#C5C5C5]"
              : "bg-[#121212] text-[#919191] border-white/[0.08] hover:text-[#F5F5F5] hover:border-white/[0.2]"
          )}
        >
          ALL DOMAINS ({totalSkills})
        </button>

        {skillCategories.map((cat, idx) => {
          const isSelected = activeDomain === cat.title;
          return (
            <button
              key={cat.title}
              type="button"
              onClick={() => setActiveDomain(cat.title)}
              className={cn(
                "px-3.5 py-2 rounded-sm text-[11px] font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer border",
                isSelected
                  ? "bg-[#C5C5C5] text-[#080808] border-[#C5C5C5]"
                  : "bg-[#121212] text-[#919191] border-white/[0.08] hover:text-[#F5F5F5] hover:border-white/[0.2]"
              )}
            >
              {String(idx + 1).padStart(2, "0")} · {cat.skills.length} SKILLS
            </button>
          );
        })}
      </div>

      <div className="space-y-14">
        {visibleCategories.map((category, idx) => (
          <section key={category.title} className="space-y-6">
            <div className="border-b border-white/[0.08] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1.5">
                <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#919191]">
                  {String(idx + 1).padStart(2, "0")} · DOMAIN
                </p>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#F5F5F5]">
                  {category.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#919191]">
                  {category.description}
                </p>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#787878] whitespace-nowrap">
                {category.skills.length} VERIFIED CAPABILITIES
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {category.skills.map((skill) => (
                <Card
                  key={skill.name}
                  hoverEffect
                  className="p-5 h-full flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <h3 className="text-sm sm:text-base font-semibold text-[#F5F5F5]">
                      {skill.name}
                    </h3>
                    {skill.description && (
                      <p className="text-xs sm:text-sm text-[#919191] leading-relaxed">
                        {skill.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-white/[0.08] flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#787878]">
                      VERIFIED IN:
                    </span>
                    {skill.verifiedIn.map((repo) => (
                      <Link
                        key={repo}
                        href={`/projects/${repo.toLowerCase()}`}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#181818] text-[#C5C5C5] hover:text-[#F5F5F5] border border-white/[0.08] hover:border-[#C5C5C5]/35 transition-colors truncate max-w-[220px]"
                        title={repo}
                      >
                        {repo}
                      </Link>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
