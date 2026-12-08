import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";
import {
  ArrowRight,
  Award,
  Brain,
  Briefcase,
  Calendar,
  Cpu,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export function AboutContent() {
  return (
    <div className="max-w-4xl mx-auto space-y-16 pb-20">
      {/* Intro Header */}
      <FadeIn immediate>
        <section className="p-6 sm:p-8 rounded-3xl border border-[var(--border-subtle)] bg-gradient-to-br from-[#FFFDF9] via-[#FDF2EC] to-[#EFF5F2] dark:from-[#261E1A] dark:via-[#211D1A] dark:to-[#1B2420] shadow-[var(--shadow-soft)] space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative w-24 h-24 rounded-3xl overflow-hidden border-2 border-white dark:border-[#2A2420] shadow-md flex-shrink-0">
              <Image
                src={siteConfig.avatarUrl}
                alt={siteConfig.fullName}
                fill
                sizes="96px"
                className="object-cover"
                priority
              />
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  {siteConfig.fullName}
                </h1>
                <Badge variant="accent">AI &amp; Systems Developer</Badge>
              </div>
              <p className="text-sm sm:text-base font-semibold text-[var(--accent-primary)]">
                {siteConfig.positioning}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <Briefcase className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  <span>Kemendikbud Bandung (LMS)</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <GraduationCap className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                  <span>{siteConfig.education.institutionShort} • IPK {siteConfig.education.gpa}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                  <Award className="w-3.5 h-3.5 text-[var(--accent-warm)]" />
                  <span>BNSP, Google, NVIDIA, Cisco</span>
                </span>
              </div>
            </div>
          </div>

          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Halo! Saya Taufik, seorang software engineer yang bersemangat menciptakan sistem AI dan aplikasi web yang tidak hanya canggih di balik layar, tetapi juga aman, jujur pada data, dan nyaman dipakai oleh manusia. Keseharian saya berkutat di persimpangan antara AI terapan (RAG &amp; Text-to-SQL), backend berkinerja tinggi dengan Rust &amp; Python, robotika drone otonom, serta aplikasi web modern.
          </p>
        </section>
      </FadeIn>

      {/* Education Background */}
      <FadeIn delay={0.05}>
        <section className="space-y-6">
          <SectionHeader
            badge="Latar Belakang Akademik"
            title="Pendidikan Terakhir"
            description="Fondasi ilmu komputer sekaligus riset sistem otonom yang saya selesaikan saat kuliah."
            className="mb-6"
          />

          <Card variant="sage" className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-xl font-bold text-[var(--text-primary)]">
                      {siteConfig.education.institution}
                    </h3>
                    <Badge variant="sage">Sarjana</Badge>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] font-mono mt-0.5">
                    {siteConfig.education.institutionShort} — Bandung
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-1.5 rounded-full bg-[var(--accent-secondary-soft)] border border-[#3B6E5C]/25 text-[var(--accent-secondary)] font-mono text-xs sm:text-sm font-bold">
                <Award className="w-4 h-4" />
                <span>IPK: {siteConfig.education.gpa} / {siteConfig.education.maxGpa}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)] flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  Tugas Akhir / Skripsi
                </span>
                <h4 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  &ldquo;{siteConfig.education.thesis}&rdquo;
                </h4>
              </div>

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {siteConfig.education.description}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2 text-xs text-[var(--text-secondary)]">
                  {["ROS 2 Jazzy", "PX4 Autopilot", "LiDAR 2D", "Gazebo Harmonic", "Next.js GCS"].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Button
                  href={`/projects/${siteConfig.education.relatedProjectSlug}`}
                  variant="outline"
                  size="sm"
                  className="whitespace-nowrap"
                >
                  <span>Lihat Proyek Harvest_Drone</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </Card>
        </section>
      </FadeIn>

      {/* Professional Experience */}
      <FadeIn delay={0.08}>
        <section className="space-y-6">
          <SectionHeader
            badge="Pengalaman Kerja"
            title="Perjalanan Profesional"
            description="Pengalaman langsung membangun sistem pembelajaran digital untuk lingkungan pemerintahan."
            className="mb-6"
          />

          <div className="space-y-4">
            {siteConfig.experience.map((exp, idx) => (
              <Card key={idx} variant="accent" className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-xl font-bold text-[var(--text-primary)]">
                          {exp.role}
                        </h3>
                        <Badge variant="accent">{exp.company}</Badge>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                        {exp.companyFull}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 self-start sm:self-auto px-4 py-1.5 rounded-full bg-[var(--accent-primary-soft)] border border-[#C85A32]/25 text-[var(--accent-primary)] font-mono text-xs sm:text-sm font-bold">
                    <Calendar className="w-4 h-4" />
                    <span>Durasi: {exp.period}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      Proyek Utama yang Dikembangkan
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      {exp.project}
                    </h4>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2 text-xs text-[var(--text-secondary)]">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <Button
                      href={`/projects/${exp.projectSlug}`}
                      variant="outline"
                      size="sm"
                      className="whitespace-nowrap"
                    >
                      <span>Lihat Proyek LMS</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Professional Certifications & Credentials */}
      <FadeIn delay={0.1}>
        <section className="space-y-6">
          <SectionHeader
            badge="Sertifikasi"
            title="8 Sertifikasi & Kredensial Profesional"
            description="Lisensi kompetensi terverifikasi dari Badan Nasional Sertifikasi Profesi (BNSP), Google for Education, NVIDIA, dan Cisco Networking Academy."
            className="mb-6"
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {siteConfig.certificates.map((cert) => {
              const isBnsp = cert.issuerCategory === "BNSP";
              const isGoogle = cert.issuerCategory === "Google";
              const isNvidia = cert.issuerCategory === "NVIDIA";

              const IconComponent = isBnsp
                ? Award
                : isGoogle
                ? Sparkles
                : isNvidia
                ? Cpu
                : ShieldCheck;

              const accentColorClass = isBnsp
                ? "bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]"
                : isGoogle
                ? "bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]"
                : isNvidia
                ? "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]"
                : "bg-[var(--bg-surface-subtle)] text-[var(--text-primary)]";

              return (
                <StaggerItem key={cert.id} className="h-full">
                  <Card
                    variant={isBnsp ? "sage" : "default"}
                    hoverEffect
                    className="p-5 h-full flex flex-col justify-between space-y-3.5"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${accentColorClass}`}
                        >
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-bold text-[var(--text-primary)] leading-snug line-clamp-2">
                            {cert.title}
                          </h3>
                          <p className="text-[11px] font-medium text-[var(--text-muted)] mt-0.5 truncate">
                            {cert.issuer}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                        {cert.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)] text-[10px] font-medium">
                        {cert.status || cert.issuerCategory}
                      </span>

                      {cert.verificationUrl ? (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-primary)] hover:underline transition-colors"
                        >
                          <span>Verifikasi</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-[11px] font-mono text-[var(--text-muted)]">
                          {cert.issueDate}
                        </span>
                      )}
                    </div>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </section>
      </FadeIn>

      {/* Engineering Philosophy */}
      <FadeIn delay={0.12}>
        <section className="space-y-6">
          <SectionHeader
            badge="Cara Kerja"
            title="Prinsip Saya Membangun Perangkat Lunak"
            description="Empat pegangan sederhana yang selalu saya jaga dalam setiap baris kode dan keputusan arsitektur."
            className="mb-6"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="space-y-2.5">
              <div className="flex items-center gap-2.5 text-[var(--accent-primary)] font-bold text-sm">
                <Brain className="w-4.5 h-4.5" />
                <h4>AI yang Jujur &amp; Terverifikasi</h4>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                AI tidak boleh asal menjawab. Baik di AutomatedGraph, Enterprise-RAG, maupun OmniMed-Insight, setiap jawaban harus menyertakan bukti sumber atau visualisasi yang bisa diaudit manusia.
              </p>
            </Card>

            <Card className="space-y-2.5">
              <div className="flex items-center gap-2.5 text-[var(--accent-secondary)] font-bold text-sm">
                <ShieldCheck className="w-4.5 h-4.5" />
                <h4>Keamanan Sejak Desain Awal</h4>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Saya mengutamakan keamanan tipe dan memori dengan Rust (Axum, SQLx, sqlparser AST) dan TypeScript strict mode agar risiko bug kritis dan kebocoran data dicegah sebelum dirilis.
              </p>
            </Card>

            <Card className="space-y-2.5">
              <div className="flex items-center gap-2.5 text-[var(--accent-warm)] font-bold text-sm">
                <Terminal className="w-4.5 h-4.5" />
                <h4>Evaluasi Otomatis yang Konsisten</h4>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Perubahan kecil bisa mengubah perilaku model. Melalui harness uji otomatis (Ragas, TruLens, dan test integrasi Rust), setiap rilis selalu melewati gerbang kualitas yang objektif.
              </p>
            </Card>

            <Card className="space-y-2.5">
              <div className="flex items-center gap-2.5 text-[var(--accent-primary)] font-bold text-sm">
                <Layers className="w-4.5 h-4.5" />
                <h4>Ramah Pengguna di Dunia Nyata</h4>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Sistem harus membantu pekerjaan nyata—seperti peta offline saat drone diterbangkan di perkebunan terpencil, Evidence Viewer untuk auditor, dan LMS yang mudah dipahami dosen.
              </p>
            </Card>
          </div>
        </section>
      </FadeIn>

      {/* Active Technical Focus Areas */}
      <FadeIn delay={0.14}>
        <section className="space-y-6">
          <SectionHeader
            badge="Ranah Aktif"
            title="Fokus Teknis Saat Ini"
            description="Bidang-bidang yang aktif saya kembangkan dan dokumentasikan di GitHub."
            className="mb-6"
          />

          <div className="space-y-4">
            <Card className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <h3 className="font-bold text-[var(--text-primary)] text-base">
                  1. Enterprise RAG, GraphRAG &amp; Text-to-SQL Aman
                </h3>
                <Badge variant="accent">AI &amp; Analitik</Badge>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Membangun asisten AI internal perusahaan dengan kontrol akses ketat (RBAC &amp; ACL), graf pengetahuan, validator PostgreSQL AST anti-injeksi, dan suite evaluasi LLMOps.
              </p>
              <div className="mt-3 flex items-center gap-2 flex-wrap text-xs text-[var(--text-muted)]">
                <span>Proyek terkait:</span>
                <Link href="/projects/enterprise-rag" className="text-[var(--accent-primary)] font-medium hover:underline">
                  Enterprise RAG
                </Link>
                <span>•</span>
                <Link href="/projects/automatedgraph" className="text-[var(--accent-primary)] font-medium hover:underline">
                  AutomatedGraph
                </Link>
                <span>•</span>
                <Link href="/projects/autonomous-decision-intelligence-enterprise-text-to-sql-action-engine" className="text-[var(--accent-primary)] font-medium hover:underline">
                  DATA-TO-ACTION
                </Link>
              </div>
            </Card>

            <Card className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <h3 className="font-bold text-[var(--text-primary)] text-base">
                  2. Sistem Rust Kinerja Tinggi, Audit Keuangan &amp; XAI Medis
                </h3>
                <Badge variant="warm">Rust Systems</Badge>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Menggunakan Rust Axum dan PostgreSQL/SQLite untuk mesin rekonsiliasi keuangan presisi desimal (ABIFR) serta gerbang diagnostik citra medis Grad-CAM standar HL7 FHIR R4.
              </p>
              <div className="mt-3 flex items-center gap-2 flex-wrap text-xs text-[var(--text-muted)]">
                <span>Proyek terkait:</span>
                <Link href="/projects/autonomous-billing-integrity-financial-reconciliation-engine" className="text-[var(--accent-primary)] font-medium hover:underline">
                  ABIFR Financial Engine
                </Link>
                <span>•</span>
                <Link href="/projects/omnimed-insight" className="text-[var(--accent-primary)] font-medium hover:underline">
                  OmniMed-Insight
                </Link>
              </div>
            </Card>

            <Card className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <h3 className="font-bold text-[var(--text-primary)] text-base">
                  3. Robotika Otonom &amp; Aplikasi Web Enterprise
                </h3>
                <Badge variant="sage">Robotika &amp; Web</Badge>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Menyatukan navigasi wahana drone otonom ROS 2/PX4 dengan dashboard web Next.js, platform LMS Kemendikbud Bandung, serta manajemen rekam medis terenkripsi.
              </p>
              <div className="mt-3 flex items-center gap-2 flex-wrap text-xs text-[var(--text-muted)]">
                <span>Proyek terkait:</span>
                <Link href="/projects/harvest_drone" className="text-[var(--accent-primary)] font-medium hover:underline">
                  Harvest_Drone
                </Link>
                <span>•</span>
                <Link href="/projects/lms" className="text-[var(--accent-primary)] font-medium hover:underline">
                  LMS Kemendikbud
                </Link>
                <span>•</span>
                <Link href="/projects/medchain" className="text-[var(--accent-primary)] font-medium hover:underline">
                  Medchain
                </Link>
              </div>
            </Card>
          </div>
        </section>
      </FadeIn>

      {/* Call to action */}
      <FadeIn delay={0.16}>
        <section className="p-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-soft)] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              Tertarik berdiskusi atau berkolaborasi?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              Mari lihat 10 proyek yang sudah saya bangun atau sapa saya langsung lewat halaman kontak.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button href="/projects" variant="primary" size="md">
              <span>Jelajahi Proyek</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button href="/contact" variant="outline" size="md">
              <span>Hubungi Saya</span>
            </Button>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
