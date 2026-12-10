import { Card } from "@/components/ui/Card";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillCategories } from "@/config/skills";
import Link from "next/link";
import React from "react";

export function SkillsGrid() {
  return (
    <div className="max-w-5xl mx-auto space-y-16 pb-24">
      <FadeIn immediate>
        <SectionHeader
          badge="PORTFOLIO · EXPERTISE"
          title="Capabilities & technologies."
          description="Setiap keahlian di bawah ini dibuktikan langsung oleh kode nyata pada 10 repositori publik GitHub saya."
        />
      </FadeIn>

      <div className="space-y-14">
        {skillCategories.map((category, idx) => (
          <FadeIn key={idx} delay={idx * 0.04} className="space-y-6">
            <div className="border-b border-white/[0.08] pb-4 space-y-1.5">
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

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {category.skills.map((skill, sIdx) => (
                <StaggerItem key={sIdx} className="h-full">
                  <Card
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
                          className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#181818] text-[#C5C5C5] hover:text-[#F5F5F5] border border-white/[0.08] hover:border-white/[0.22] transition-colors truncate max-w-[220px]"
                          title={repo}
                        >
                          {repo}
                        </Link>
                      ))}
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
