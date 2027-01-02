import { FadeIn } from "@/components/ui/MotionPrimitives";
import { siteConfig } from "@/config/site";
import { LIVE_DEMO_COUNT, VERIFIED_FALLBACK_PROJECTS } from "@/lib/github/fallback-data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const WORKING_PRINCIPLES = [
  {
    number: "01",
    title: "Bukti di Atas Asumsi",
    description:
      "Setiap sistem AI harus dapat diaudit, menyertakan sitasi sumber asli, dan jujur menolak ketika konteks tidak memadai.",
  },
  {
    number: "02",
    title: "Keamanan Sejak Arsitektur",
    description:
      "Mengutamakan keamanan memori Rust, validasi deterministik (AST/skema), serta isolasi hak akses (RBAC & RLS) sebelum rilis.",
  },
  {
    number: "03",
    title: "Kejelasan untuk Manusia",
    description:
      "Kompleksitas tetap di balik layar; pengguna akhir menerima antarmuka yang tenang, cepat, dan mudah dipahami.",
  },
];

interface HomeAboutSectionProps {
  publicReposCount?: number;
}

export function HomeAboutSection({
  publicReposCount = siteConfig.publicReposFallback,
}: HomeAboutSectionProps) {
  return (
    <section className="py-20 sm:py-24 border-t border-white/[0.08]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Editorial Heading + Humanist Bio */}
        <FadeIn className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#919191]">
              01 · A LITTLE ABOUT ME
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#F5F5F5] leading-tight">
              Engineering with intent.
            </h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-[#919191] leading-relaxed">
            <p>
              Saya <span className="text-[#F5F5F5] font-medium">{siteConfig.fullName}</span>, lulusan{" "}
              <span className="text-[#F5F5F5]">Universitas Komputer Indonesia (IPK {siteConfig.education.gpa})</span>{" "}
              dengan riset tugas akhir drone otonom untuk pemantauan lahan pertanian, serta pernah berkontribusi sebagai{" "}
              <span className="text-[#F5F5F5]">Full Stack Developer di Kemendikbud Bandung</span> membangun platform LMS.
            </p>
            <p>
              Saat ini saya berfokus merancang sistem AI internal (Enterprise RAG, GraphRAG, Text-to-SQL), layanan backend Rust berkinerja tinggi, dan aplikasi web modern—didukung oleh{" "}
              <span className="text-[#F5F5F5]">{siteConfig.certificates.length} sertifikasi kompetensi resmi</span>{" "}
              dari BNSP, Google for Education, NVIDIA, dan Cisco.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#C5C5C5] hover:text-[#F5F5F5] transition-colors group"
            >
              <span>READ FULL PROFILE &amp; CERTIFICATIONS</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Concise Verified Metrics Strip */}
          <div className="pt-6 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-xl font-semibold text-[#F5F5F5] font-mono">
                {publicReposCount}+
              </p>
              <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#787878]">
                PUBLIC REPOS
              </p>
            </div>
            <div>
              <p className="text-xl font-semibold text-[#F5F5F5] font-mono">
                {VERIFIED_FALLBACK_PROJECTS.length}
              </p>
              <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#787878]">
                FLAGSHIP SYSTEMS
              </p>
            </div>
            <div>
              <p className="text-xl font-semibold text-[#F5F5F5] font-mono">
                {LIVE_DEMO_COUNT}
              </p>
              <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#787878]">
                LIVE VERCEL
              </p>
            </div>
            <div>
              <p className="text-xl font-semibold text-[#F5F5F5] font-mono">
                {siteConfig.certificates.length}
              </p>
              <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#787878]">
                CERTIFICATIONS
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Right Column: Working Principles Box (#121212) with 3 numbered rows */}
        <FadeIn delay={0.08} className="lg:col-span-6">
          <div className="rounded-sm border border-white/[0.08] bg-[#121212] p-6 sm:p-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#919191] pb-5 border-b border-white/[0.08]">
              WORKING PRINCIPLES
            </p>

            <div className="divide-y divide-white/[0.08]">
              {WORKING_PRINCIPLES.map((item) => (
                <div
                  key={item.number}
                  className="py-5 first:pt-5 last:pb-0 grid grid-cols-12 gap-4 items-start"
                >
                  <span className="col-span-2 text-xs font-mono text-[#919191] pt-0.5">
                    {item.number}
                  </span>
                  <div className="col-span-10 space-y-1.5">
                    <h3 className="text-sm sm:text-base font-semibold text-[#F5F5F5]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#919191] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
