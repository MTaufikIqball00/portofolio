import { PrintResumeButton } from "@/components/about/PrintResumeButton";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";
import { VERIFIED_FALLBACK_PROJECTS } from "@/lib/github/fallback-data";
import { ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const WORKING_PRINCIPLES = [
  {
    number: "01",
    title: "Bukti di Atas Asumsi",
    description:
      "Setiap sistem AI harus dapat diaudit, menyertakan rujukan sumber asli, dan jujur menolak ketika data tidak mencukupi.",
  },
  {
    number: "02",
    title: "Keamanan Sejak Desain Awal",
    description:
      "Mengutamakan keamanan memori Rust, validasi ketat (AST & skema), serta kontrol akses multi-tenant (RBAC & RLS).",
  },
  {
    number: "03",
    title: "Evaluasi Otomatis & Pragmatis",
    description:
      "Menguji kualitas model secara konsisten (Ragas/TruLens) serta merancang sistem yang andal di kondisi lapangan nyata.",
  },
];

export function AboutContent() {
  return (
    <div className="max-w-4xl mx-auto space-y-20 pb-24">
      {/* Intro Header */}
      <FadeIn immediate>
        <section className="pb-12 border-b border-white/[0.08] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#919191]">
              PORTFOLIO · ABOUT
            </p>
            <PrintResumeButton />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative w-20 h-20 rounded-sm overflow-hidden border border-white/[0.14] bg-[#181818] flex-shrink-0">
              <Image
                src={siteConfig.avatarUrl}
                alt={siteConfig.fullName}
                fill
                sizes="80px"
                className="object-cover"
                priority
              />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F5F5F5]">
                {siteConfig.fullName}
              </h1>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#919191]">
                {siteConfig.positioning} · {siteConfig.location}
              </p>
            </div>
          </div>

          <p className="text-base sm:text-lg text-[#919191] leading-relaxed max-w-3xl">
            Halo, saya Taufik. Saya merancang dan membangun sistem AI berbasis bukti, backend Rust berkinerja tinggi, robotika otonom, serta aplikasi web modern yang tenang dan nyaman dipakai. Fokus saya adalah memastikan teknologi kompleks tetap dapat diaudit, aman, dan benar-benar membantu pengguna.
          </p>
        </section>
      </FadeIn>

      {/* 01 · EDUCATION */}
      <FadeIn delay={0.04}>
        <section className="space-y-6">
          <SectionHeader
            badge="01 · EDUCATION"
            title="Pendidikan terakhir."
            description="Latar belakang studi sarjana dan penelitian tugas akhir wahana drone otonom."
            className="mb-6"
          />

          <Card className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
              <div className="space-y-1">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#919191]">
                  {siteConfig.education.institutionShort} · BANDUNG
                </p>
                <h3 className="text-xl font-semibold text-[#F5F5F5]">
                  {siteConfig.education.institution}
                </h3>
              </div>

              <span className="inline-flex items-center px-3 py-1 rounded-sm border border-white/[0.14] bg-[#181818] text-xs font-mono text-[#F5F5F5] self-start">
                IPK {siteConfig.education.gpa} / {siteConfig.education.maxGpa}
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#919191]">
                TUGAS AKHIR / SKRIPSI
              </p>
              <h4 className="text-base sm:text-lg font-semibold text-[#F5F5F5]">
                &ldquo;{siteConfig.education.thesis}&rdquo;
              </h4>
              <p className="text-sm text-[#919191] leading-relaxed">
                {siteConfig.education.description}
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {["ROS 2 Jazzy", "PX4 Autopilot", "LiDAR 2D", "Gazebo Harmonic", "Next.js GCS"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full border border-white/[0.10] bg-[#181818] text-[11px] text-[#C5C5C5]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/projects/${siteConfig.education.relatedProjectSlug}`}
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5C5C5] hover:text-[#F5F5F5] transition-colors whitespace-nowrap"
              >
                <span>VIEW HARVEST_DRONE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </Card>
        </section>
      </FadeIn>

      {/* 02 · EXPERIENCE */}
      <FadeIn delay={0.06}>
        <section className="space-y-6">
          <SectionHeader
            badge="02 · EXPERIENCE"
            title="Pengalaman kerja."
            description="Kontribusi rekayasa perangkat lunak secara langsung pada instansi pemerintahan."
            className="mb-6"
          />

          <div className="space-y-4">
            {siteConfig.experience.map((exp, idx) => (
              <Card key={idx} className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#919191]">
                      {exp.companyFull}
                    </p>
                    <h3 className="text-xl font-semibold text-[#F5F5F5]">
                      {exp.role} — {exp.company}
                    </h3>
                  </div>

                  <span className="inline-flex items-center px-3 py-1 rounded-sm border border-white/[0.14] bg-[#181818] text-xs font-mono text-[#F5F5F5] self-start">
                    DURASI: {exp.period}
                  </span>
                </div>

                <div className="space-y-3">
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#919191]">
                    PROYEK UTAMA · {exp.project}
                  </p>
                  <p className="text-sm text-[#919191] leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full border border-white/[0.10] bg-[#181818] text-[11px] text-[#C5C5C5]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/projects/${exp.projectSlug}`}
                    className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5C5C5] hover:text-[#F5F5F5] transition-colors whitespace-nowrap"
                  >
                    <span>VIEW LMS PROJECT</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* 03 · CERTIFICATIONS & LICENSES (All 8) */}
      <FadeIn delay={0.08}>
        <section className="space-y-6">
          <SectionHeader
            badge="03 · CERTIFICATIONS"
            title="8 Sertifikasi & lisensi."
            description="Sertifikasi kompetensi resmi dari BNSP, Google for Education, NVIDIA, dan Cisco Networking Academy."
            className="mb-6"
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {siteConfig.certificates.map((cert, idx) => (
              <StaggerItem key={cert.id} className="h-full">
                <Card
                  hoverEffect
                  className="p-5 h-full flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-[#919191]">
                      <span>
                        {String(idx + 1).padStart(2, "0")} · {cert.issuerCategory}
                      </span>
                      <span>{cert.issueDate}</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold text-[#F5F5F5] leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-[#787878] font-mono">
                      {cert.issuer}
                    </p>
                    <p className="text-xs text-[#919191] leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C5C5C5]">
                      {cert.status || cert.issuerCategory}
                    </span>

                    {cert.verificationUrl ? (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#C5C5C5] hover:text-[#F5F5F5] transition-colors"
                      >
                        <span>VERIFY</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[10px] font-mono text-[#787878]">
                        VERIFIED
                      </span>
                    )}
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
      </FadeIn>

      {/* 04 · WORKING PRINCIPLES */}
      <FadeIn delay={0.1}>
        <section className="space-y-6">
          <SectionHeader
            badge="04 · WORKING PRINCIPLES"
            title="Prinsip kerja."
            className="mb-6"
          />

          <div className="rounded-sm border border-white/[0.08] bg-[#121212] p-6 sm:p-8 divide-y divide-white/[0.08]">
            {WORKING_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="py-5 first:pt-0 last:pb-0 grid grid-cols-12 gap-4 items-start"
              >
                <span className="col-span-2 sm:col-span-1 text-xs font-mono text-[#919191] pt-0.5">
                  {item.number}
                </span>
                <div className="col-span-10 sm:col-span-11 space-y-1.5">
                  <h3 className="text-base font-semibold text-[#F5F5F5]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#919191] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Closing CTA */}
      <FadeIn delay={0.12}>
        <section className="pt-10 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h3 className="text-xl font-semibold text-[#F5F5F5]">
              Tertarik berdiskusi lebih lanjut?
            </h3>
            <p className="text-sm text-[#919191]">
              Lihat katalog {VERIFIED_FALLBACK_PROJECTS.length} proyek saya atau kirim pesan langsung melalui halaman kontak.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button href="/projects" variant="primary" size="sm">
              <span>SELECTED WORK</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
            <Button href="/contact" variant="outline" size="sm">
              <span>GET IN TOUCH</span>
            </Button>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
