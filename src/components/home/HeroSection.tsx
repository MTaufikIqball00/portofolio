import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Github } from "@/components/ui/GithubIcon";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { siteConfig } from "@/config/site";
import {
  ArrowRight,
  Award,
  Briefcase,
  GraduationCap,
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
    <section className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden">
      {/* Warm ambient soft glows */}
      <div
        className="absolute -top-20 -right-24 w-[420px] h-[420px] rounded-full bg-[#C85A32]/[0.08] dark:bg-[#E8835E]/[0.08] blur-[110px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 -left-24 w-[360px] h-[360px] rounded-full bg-[#3B6E5C]/[0.08] dark:bg-[#74B39B]/[0.07] blur-[100px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column (7 cols): Status, highlights & clear CTAs */}
          <FadeIn immediate className="lg:col-span-7 space-y-5 text-left">
            {/* Friendly Status & Location Pills */}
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
            </div>

            {/* Friendly Highlight Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <Link
                href="/projects/lms"
                className="flex items-center gap-3 p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)]/40 shadow-xs transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors truncate">
                    Kemendikbud Bandung
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] truncate">
                    Full Stack Developer
                  </p>
                </div>
              </Link>

              <Link
                href="/projects/harvest_drone"
                className="flex items-center gap-3 p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-secondary)]/40 shadow-xs transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors truncate">
                    UNIKOM • IPK 3.39
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] truncate">
                    TA: Drone Otonom
                  </p>
                </div>
              </Link>

              <Link
                href="/about"
                className="flex items-center gap-3 p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-warm)]/40 shadow-xs transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-[var(--accent-warm-soft)] text-[var(--accent-warm)] flex items-center justify-center flex-shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-warm)] transition-colors truncate">
                    {siteConfig.certificates.length} Sertifikat Resmi
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] truncate">
                    BNSP, Google, NVIDIA, Cisco
                  </p>
                </div>
              </Link>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Button href="/projects" variant="primary" size="md">
                <span>Lihat Proyek Pilihan</span>
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button href="/about" variant="outline" size="md">
                <User className="w-4 h-4" />
                <span>Kenal Lebih Dekat</span>
              </Button>

              <Button href={siteConfig.githubUrl} external variant="ghost" size="md">
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </Button>
            </div>
          </FadeIn>

          {/* Right Column (5 cols): Warm Personal Snapshot Card */}
          <FadeIn immediate className="lg:col-span-5 w-full">
            <Card variant="accent" className="p-6 sm:p-7 space-y-6">
              {/* Friendly Profile Header */}
              <div className="flex items-center gap-4">
                <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-white dark:border-[#2A2420] shadow-md flex-shrink-0">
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
                  <p className="text-xs sm:text-sm font-medium text-[var(--accent-primary)]">
                    Lulusan UNIKOM • Eks Dev Kemendikbud
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    AI Terapan • Sistem Rust • Web Modern
                  </p>
                </div>
              </div>

              {/* Warm Note */}
              <div className="p-4 rounded-2xl bg-[var(--bg-surface)]/85 border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                &ldquo;Teknologi terbaik bukan yang paling rumit, melainkan yang paling bisa dipercaya, aman bagi data pengguna, dan terasa ringan saat dipakai.&rdquo;
              </div>

              {/* 2x2 Friendly Bento Stats */}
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

              {/* Tech pill strip */}
              <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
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
