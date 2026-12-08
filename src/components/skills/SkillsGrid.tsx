import { Card } from "@/components/ui/Card";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillCategories } from "@/config/skills";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import React from "react";

export function SkillsGrid() {
  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      <FadeIn immediate>
        <SectionHeader
          badge="Kompetensi Berbasis Bukti"
          title="Keahlian & Teknologi yang Saya Kuasai"
          description="Setiap keahlian di bawah ini terhubung langsung dengan proyek nyata yang bisa Anda lihat dan periksa kodenya di GitHub saya."
        />
      </FadeIn>

      <div className="space-y-12">
        {skillCategories.map((category, idx) => (
          <FadeIn key={idx} delay={idx * 0.05} className="space-y-5">
            <div className="border-b border-[var(--border-subtle)] pb-3.5">
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-primary)]" />
                <span>{category.title}</span>
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1.5">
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
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                          {skill.name}
                        </h3>
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent-secondary)] flex-shrink-0 mt-0.5" />
                      </div>
                      {skill.description && (
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                          {skill.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center gap-1.5 flex-wrap">
                      <span className="text-[11px] font-medium text-[var(--text-muted)]">
                        Dipakai di:
                      </span>
                      {skill.verifiedIn.map((repo) => (
                        <Link
                          key={repo}
                          href={`/projects/${repo.toLowerCase()}`}
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary-soft)] border border-[var(--border-subtle)] transition-colors truncate max-w-[220px]"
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
