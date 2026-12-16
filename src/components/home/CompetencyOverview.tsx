import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const EXPERTISE_CARDS = [
  {
    code: "01 AI & MACHINE LEARNING",
    title: "Evidence-Grounded AI",
    description:
      "Merancang sistem Enterprise RAG, GraphRAG dengan sitasi terverifikasi, Text-to-SQL read-only bervalidator AST, evaluasi Ragas/TruLens, serta computer vision & RL.",
  },
  {
    code: "02 SOFTWARE ENGINEERING",
    title: "Resilient Systems & Web",
    description:
      "Membangun layanan backend Rust (Axum, Tokio, SQLx) yang aman memori, aplikasi web Next.js & TypeScript, arsitektur multi-tenant RBAC/RLS, hingga integrasi HL7 FHIR R4.",
  },
  {
    code: "03 DATA & INTELLIGENCE",
    title: "Precision Data Pipelines",
    description:
      "Mengolah dokumen multimodal (OCR & ekstraksi tabel), rekonsiliasi finansial presisi rust_decimal, analitik PostgreSQL, clustering K-Means, dan navigasi robotika ROS 2.",
  },
];

const SELECTED_TOOLS = [
  "Rust (Axum / Tokio / SQLx)",
  "Python",
  "TypeScript",
  "Next.js",
  "React",
  "PostgreSQL & RLS",
  "SQLite",
  "FastAPI",
  "PyTorch",
  "GraphRAG",
  "MCP Protocol",
  "LightGBM & TreeSHAP",
  "Ragas & TruLens",
  "PaddleOCR",
  "ROS 2 & PX4",
  "Docker",
  "Tailwind CSS",
  "Vercel",
];

export function CompetencyOverview() {
  return (
    <section className="py-20 sm:py-24 border-t border-white/[0.08]">
      <SectionHeader
        badge="03 · EXPERTISE"
        title="Where I create value."
        description="Tiga ranah utama yang ditopang oleh 12 proyek unggulan terverifikasi dan 8 sertifikasi kompetensi resmi."
      />

      {/* 3-Column Expertise Grid */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {EXPERTISE_CARDS.map((card) => (
          <StaggerItem key={card.code} className="h-full">
            <div className="h-full rounded-sm border border-white/[0.08] bg-[#121212] p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-white/[0.2] transition-colors">
              <div className="space-y-3">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#919191]">
                  {card.code}
                </p>
                <h3 className="text-lg font-semibold text-[#F5F5F5] tracking-tight">
                  {card.title}
                </h3>
                <p className="text-sm text-[#919191] leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Selected Tools & Technologies */}
      <FadeIn delay={0.08} className="mt-12 pt-10 border-t border-white/[0.08] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#919191]">
            SELECTED TOOLS &amp; TECHNOLOGIES
          </p>
          <Link
            href="/skills"
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5C5C5] hover:text-[#F5F5F5] transition-colors group"
          >
            <span>VIEW FULL CAPABILITY MATRIX</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {SELECTED_TOOLS.map((tool) => (
            <span
              key={tool}
              className="px-3.5 py-1.5 rounded-full border border-white/[0.10] bg-[#121212] text-xs font-medium text-[#C5C5C5] hover:border-white/[0.24] hover:text-[#F5F5F5] transition-colors"
            >
              {tool}
            </span>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
