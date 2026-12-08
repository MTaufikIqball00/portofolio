import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Github } from "@/components/ui/GithubIcon";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { siteConfig } from "@/config/site";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  User,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface HeroSectionProps {
  publicReposCount?: number;
}

export function HeroSection({ publicReposCount = 39 }: HeroSectionProps) {
  return (
    <section className="relative pt-8 pb-16 md:pt-12 md:pb-20 overflow-hidden">
      {/* Subtle Obsidian + Platinum ambient glows */}
      <div
        className="absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-[#E2E7EF]/[0.06] blur-[120px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 -left-24 w-[360px] h-[360px] rounded-full bg-[#86C5B1]/[0.05] blur-[110px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column (7 cols): Balanced 2x2 Credential & Highlights Bento + CTAs */}
          <FadeIn
            immediate
            className="lg:col-span-7 flex flex-col justify-between gap-6 text-left"
          >
            {/* Top Status & Focus Strip */}
            <div className="flex flex-wrap items-center gap-2.5">
              {siteConfig.hireable && (
                <Badge variant="sage" className="py-1.5 px-3.5 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
                  <span>Terbuka untuk Kolaborasi &amp; Peluang Baru</span>
                </Badge>
              )}
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                <span>{siteConfig.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)] border border-[#E2E7EF]/15">
                <span>AI &amp; Full-Stack Systems</span>
              </span>
            </div>

            {/* Balanced 2x2 Bento Grid (Rich details, no truncated titles) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              <Link
                href="/projects/lms"
                className="flex flex-col justify-between p-5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#E2E7EF]/30 hover:bg-[#141720] shadow-[var(--shadow-soft)] transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-4.5 h-4.5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-[var(--text-primary)] group-hover:text-white transition-colors">
                      Kemendikbud Bandung
                    </h2>
                    <p className="text-xs font-semibold text-[var(--accent-warm)] mt-0.5">
                      Full Stack Developer • 2 Bulan
                    </p>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Mengembangkan platform Learning Management System (LMS) dengan Next.js 15, PostgreSQL RLS, dan analitik clustering K-Means.
                  </p>
                </div>
              </Link>

              <Link
                href="/projects/harvest_drone"
                className="flex flex-col justify-between p-5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#86C5B1]/35 hover:bg-[#12171A] shadow-[var(--shadow-soft)] transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-4.5 h-4.5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-secondary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-[var(--text-primary)] group-hover:text-white transition-colors">
                      UNIKOM • IPK 3.39 / 4.00
                    </h2>
                    <p className="text-xs font-semibold text-[var(--accent-secondary)] mt-0.5">
                      Tugas Akhir: Drone Otonom
                    </p>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Merancang sistem wahana UAV pemantauan lahan pertanian berbasis ROS 2 Jazzy, PX4 Autopilot, simulasi Gazebo, dan sensor LiDAR 2D.
                  </p>
                </div>
              </Link>

              <Link
                href="/about"
                className="flex flex-col justify-between p-5 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#D4C5A9]/35 hover:bg-[#15161B] shadow-[var(--shadow-soft)] transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--accent-warm-soft)] text-[var(--accent-warm)] flex items-center justify-center flex-shrink-0">
                      <Award className="w-4.5 h-4.5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-warm)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-[var(--text-primary)] group-hover:text-white transition-colors">
                      {siteConfig.certificates.length} Sertifikasi Resmi
                    </h2>
                    <p className="text-xs font-semibold text-[var(--accent-warm)] mt-0.5">
                      BNSP • Google • NVIDIA • Cisco
                    </p>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Ilmuwan Data Madya (BNSP KOMPETEN), Gemini Certified Student, 4× NVIDIA OpenUSD, serta 2× Cisco Networking Academy.
                  </p>
                </div>
              </Link>

              <Link
                href="/projects"
                className="flex flex-col justify-between p-5 rounded-3xl border border-[#E2E7EF]/16 bg-gradient-to-br from-[#171A23] via-[#12151C] to-[#0E1015] hover:border-[#E2E7EF]/35 shadow-[var(--shadow-soft)] transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                      <Layers className="w-4.5 h-4.5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-[var(--text-primary)] group-hover:text-white transition-colors">
                      4 Aplikasi Live di Vercel
                    </h2>
                    <p className="text-xs font-semibold text-[var(--accent-secondary)] mt-0.5">
                      Siap Dicoba Langsung
                    </p>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    AutomatedGraph, Enterprise RAG (Rust), OmniMed-Insight (Grad-CAM), &amp; BESS Arbitrage Optimizer dari total 10 proyek.
                  </p>
                </div>
              </Link>
            </div>

            {/* Action Buttons Row */}
            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <Button href="/projects" variant="primary" size="sm" className="px-4 py-2.5">
                <span>Lihat Proyek</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>

              <Button href="/about" variant="outline" size="sm" className="px-4 py-2.5">
                <User className="w-3.5 h-3.5" />
                <span>Tentang Saya</span>
              </Button>

              <Button href="/contact" variant="outline" size="sm" className="px-4 py-2.5">
                <Mail className="w-3.5 h-3.5" />
                <span>Hubungi Saya</span>
              </Button>

              <Button href={siteConfig.githubUrl} external variant="ghost" size="sm" className="px-3.5 py-2.5">
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </Button>
            </div>
          </FadeIn>

          {/* Right Column (5 cols): Brushed Obsidian + Platinum Profile Card */}
          <FadeIn immediate className="lg:col-span-5 flex w-full">
            <Card variant="accent" className="p-6 sm:p-7 w-full h-full flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                {/* Profile Header */}
                <div className="flex items-center gap-4">
                  <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-[#E2E7EF]/30 shadow-md flex-shrink-0">
                    <Image
                      src={siteConfig.avatarUrl}
                      alt={siteConfig.fullName}
                      fill
                      sizes="80px"
                      className="object-cover"
                      priority
                    />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h1 className="font-extrabold text-xl sm:text-2xl tracking-tight text-[var(--text-primary)] truncate">
                      {siteConfig.fullName}
                    </h1>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--accent-primary)]">
                      Lulusan UNIKOM • Eks Dev Kemendikbud
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      AI Terapan • Sistem Rust • Web Modern
                    </p>
                  </div>
                </div>

                {/* Quote Note */}
                <div className="p-4 rounded-2xl bg-[var(--bg-base)]/70 border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  &ldquo;Teknologi terbaik bukan yang paling rumit, melainkan yang paling bisa dipercaya, aman bagi data pengguna, dan terasa ringan saat dipakai.&rdquo;
                </div>

                {/* 2x2 Bento Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-0.5">
                    <span className="text-2xl font-extrabold text-[var(--accent-primary)]">
                      4
                    </span>
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      Live Demo Vercel
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Siap dicoba langsung
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-0.5">
                    <span className="text-2xl font-extrabold text-[var(--accent-secondary)]">
                      {siteConfig.verifiedPinnedRepos.length}
                    </span>
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      Proyek Pilihan
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Terverifikasi di GitHub
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-0.5">
                    <span className="text-2xl font-extrabold text-[var(--accent-warm)]">
                      {siteConfig.certificates.length}
                    </span>
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      Sertifikat Resmi
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Kompetensi tervalidasi
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-0.5">
                    <span className="text-2xl font-extrabold text-[var(--text-primary)]">
                      {publicReposCount}+
                    </span>
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      Repositori Publik
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      Karya open-source
                    </p>
                  </div>
                </div>
              </div>

              {/* Tech pill strip */}
              <div className="flex flex-wrap gap-1.5 text-[11px] font-mono pt-1">
                <span className="px-2.5 py-1 rounded-full bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                  Rust &amp; Axum
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                  Python AI
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                  Next.js &amp; TypeScript
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                  PostgreSQL
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                  ROS 2
                </span>
              </div>
            </Card>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
