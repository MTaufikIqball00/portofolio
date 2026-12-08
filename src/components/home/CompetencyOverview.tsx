import { Card } from "@/components/ui/Card";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Bot, Cpu, GitBranch, Layers } from "lucide-react";
import Link from "next/link";
import React from "react";

const PILLARS = [
  {
    icon: Bot,
    spanClass: "md:col-span-7",
    cardVariant: "accent" as const,
    iconBgClass: "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]",
    title: "AI yang Jujur, Terukur & Aman (RAG & Text-to-SQL)",
    description:
      "Tersertifikasi Ilmuwan Data Madya (BNSP) & Google Gemini: merancang asisten dokumen berbasis bukti (Enterprise RAG & GraphRAG), penerjemah bahasa alami ke SQL yang read-only (DATA-TO-ACTION), serta sistem evaluasi otomatis agar AI tidak mudah mengarang.",
    verifiedProjects: [
      { name: "AutomatedGraph", slug: "automatedgraph" },
      { name: "Enterprise-RAG", slug: "enterprise-rag" },
      { name: "DATA-TO-ACTION", slug: "autonomous-decision-intelligence-enterprise-text-to-sql-action-engine" },
      { name: "LLMOps Control Center", slug: "llmops-evaluasi-model-end-to-end" },
    ],
  },
  {
    icon: Cpu,
    spanClass: "md:col-span-5",
    cardVariant: "default" as const,
    iconBgClass: "bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]",
    title: "Backend Kinerja Tinggi & Audit Presisi (Rust)",
    description:
      "Membangun server API yang cepat, aman memori, dan bebas kesalahan pembulatan dengan Rust (Axum, Tokio, SQLx, rust_decimal) untuk diagnostik medis serta rekonsiliasi tagihan keuangan.",
    verifiedProjects: [
      { name: "OmniMed-Insight", slug: "omnimed-insight" },
      { name: "ABIFR Financial Engine", slug: "autonomous-billing-integrity-financial-reconciliation-engine" },
    ],
  },
  {
    icon: GitBranch,
    spanClass: "md:col-span-5",
    cardVariant: "sage" as const,
    iconBgClass: "bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]",
    title: "Robotika Otonom & Simulasi (Tugas Akhir UNIKOM)",
    description:
      "Lulus dengan IPK 3.39 lewat riset wahana drone pemantau lahan pertanian: memadukan ROS 2 Jazzy, PX4 Autopilot, simulasi Gazebo Harmonic, dan LiDAR 2D penghindar rintangan.",
    verifiedProjects: [{ name: "Harvest_Drone", slug: "harvest_drone" }],
  },
  {
    icon: Layers,
    spanClass: "md:col-span-7",
    cardVariant: "default" as const,
    iconBgClass: "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]",
    title: "Aplikasi Web Modern, LMS & Sistem Kesehatan",
    description:
      "Berpengalaman sebagai Full Stack Developer di Kemendikbud Bandung (proyek LMS) serta membangun rekam medis terenkripsi sesuai standar SATUSEHAT menggunakan Next.js, TypeScript, dan PostgreSQL RLS.",
    verifiedProjects: [
      { name: "LMS (Kemendikbud)", slug: "lms" },
      { name: "Medchain", slug: "medchain" },
    ],
  },
];

export function CompetencyOverview() {
  return (
    <section className="py-16 border-t border-[var(--border-subtle)]">
      <SectionHeader
        badge="Bidang Keahlian"
        title="Bagaimana Saya Membantu Mewujudkan Solusi"
        description="Empat pilar keahlian utama yang dibuktikan langsung oleh kode proyek nyata—mulai dari kecerdasan buatan hingga aplikasi web ramah pengguna."
      />

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {PILLARS.map((pillar, idx) => {
          const Icon = pillar.icon;
          return (
            <StaggerItem key={idx} className={pillar.spanClass}>
              <Card
                variant={pillar.cardVariant}
                hoverEffect
                className="h-full flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${pillar.iconBgClass}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)] leading-snug">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    Terlihat di:
                  </span>
                  {pillar.verifiedProjects.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/projects/${p.slug}`}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/40 transition-colors"
                    >
                      {p.name}
                    </Link>
                  ))}
                </div>
              </Card>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </section>
  );
}
