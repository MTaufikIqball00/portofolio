import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Github } from "@/components/ui/GithubIcon";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { formatDate } from "@/lib/utils/cn";
import { Project } from "@/types/project";
import {
  ArrowLeft,
  ArrowUpRight,
  Boxes,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  GitFork,
  GraduationCap,
  Layers,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  Star,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import React from "react";

const CATEGORY_LABELS: Record<string, string> = {
  All: "Semua Proyek",
  "AI & LLMOps": "AI & Analitik",
  "Autonomous Systems & Robotics": "Robotika Otonom",
  "High-Performance Systems": "Sistem Berkinerja Tinggi",
  "Enterprise Web & Healthcare": "Web & Kesehatan",
};

interface ProjectDetailViewProps {
  project: Project;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  return (
    <article className="max-w-4xl mx-auto space-y-10 pb-20">
      {/* Back navigation */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors px-3 py-1.5 rounded-full bg-[var(--bg-surface-subtle)] border border-[var(--border-subtle)]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Daftar Proyek</span>
        </Link>
      </div>

      {/* 1. Header: Judul, Tagline & Ringkasan */}
      <FadeIn immediate>
        <header className="p-6 sm:p-8 rounded-3xl border border-[var(--border-subtle)] bg-gradient-to-br from-[#FFFDF9] via-[#FDF6EE] to-[#F8EDE4] dark:from-[#241E1A] dark:via-[#211D1A] dark:to-[#1B211E] shadow-[var(--shadow-soft)] space-y-5">
          <div className="flex items-center gap-2.5 flex-wrap">
            <Badge variant="accent">
              {CATEGORY_LABELS[project.category] || project.category}
            </Badge>
            <Badge dotColor={project.languageColor} variant="default" className="font-mono">
              {project.language}
            </Badge>
            {project.homepageUrl?.includes("vercel.app") && (
              <Badge variant="sage" className="font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
                <span>Live Demo di Vercel</span>
              </Badge>
            )}
            {project.slug === "harvest_drone" && (
              <Badge variant="warm">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Tugas Akhir — UNIKOM (IPK 3.39)</span>
              </Badge>
            )}
            {project.slug === "lms" && (
              <Badge variant="accent">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Kemendikbud Bandung (2 Bulan)</span>
              </Badge>
            )}
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              {project.displayName}
            </h1>
            <p className="text-base sm:text-lg font-medium text-[var(--accent-primary)] leading-relaxed">
              {project.tagline}
            </p>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
              {project.description}
            </p>
          </div>

          {/* Stats & Primary Actions */}
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-muted)] flex-wrap">
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-4 h-4 text-[var(--accent-warm)]" />
                <strong className="text-[var(--text-primary)]">{project.stars}</strong> bintang
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GitFork className="w-4 h-4" />
                <strong className="text-[var(--text-primary)]">{project.forks}</strong> fork
              </span>
              <span>Diperbarui {formatDate(project.updatedAt)}</span>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap w-full sm:w-auto">
              {project.homepageUrl && (
                <Button href={project.homepageUrl} external variant="primary" size="sm" className="w-full sm:w-auto">
                  <ExternalLink className="w-4 h-4" />
                  <span>Buka Live Demo</span>
                </Button>
              )}
              <Button
                href={project.htmlUrl}
                external
                variant={project.homepageUrl ? "outline" : "primary"}
                size="sm"
                className="w-full sm:w-auto"
              >
                <Github className="w-4 h-4" />
                <span>Lihat Kode di GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
              </Button>
            </div>
          </div>
        </header>
      </FadeIn>

      {/* 2. Masalah & Peran Saya + Solusi */}
      <FadeIn delay={0.05}>
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="space-y-4 border-[#B8751E]/20 bg-gradient-to-br from-[#FFFDF9] to-[#F9F2E7] dark:from-[#262018] dark:to-[#211D1A]">
            <div className="flex items-center gap-2.5 text-[var(--accent-warm)] font-bold text-sm">
              <div className="w-8 h-8 rounded-xl bg-[var(--accent-warm-soft)] flex items-center justify-center">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <h2>Masalah yang Diselesaikan</h2>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {project.problemStatement}
            </p>
            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)]">
                <UserCheck className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                <span>Peran Saya</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.role}
              </p>
            </div>
          </Card>

          <Card variant="accent" className="space-y-4">
            <div className="flex items-center gap-2.5 text-[var(--accent-primary)] font-bold text-sm">
              <div className="w-8 h-8 rounded-xl bg-[var(--accent-primary-soft)] flex items-center justify-center">
                <Lightbulb className="w-4 h-4" />
              </div>
              <h2>Solusi yang Dibangun</h2>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {project.solution}
            </p>
          </Card>
        </section>
      </FadeIn>

      {/* 3. Dampak & Hasil Nyata */}
      <FadeIn delay={0.08}>
        <section className="space-y-4">
          <Card variant="sage" className="space-y-4">
            <div className="flex items-center gap-2.5 text-[var(--accent-secondary)] font-bold text-base">
              <div className="w-9 h-9 rounded-xl bg-[var(--accent-secondary-soft)] flex items-center justify-center">
                <TrendingUp className="w-4.5 h-4.5" />
              </div>
              <h2>Dampak &amp; Hasil Nyata</h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-primary)] font-medium leading-relaxed">
              {project.impact}
            </p>
            {project.highlights && project.highlights.length > 0 && (
              <ul className="pt-2 space-y-2 text-xs sm:text-sm border-t border-[var(--border-subtle)]">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[var(--text-secondary)]">
                    <Sparkles className="w-4 h-4 text-[var(--accent-secondary)] flex-shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </section>
      </FadeIn>

      {/* 4. Arsitektur & Fitur Utama */}
      <FadeIn delay={0.1}>
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-[var(--accent-primary)]" />
            <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
              Arsitektur Sistem
            </h2>
          </div>
          <Card className="space-y-5">
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {project.architecture.overview}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.architecture.components.map((comp, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/55 space-y-1.5"
                >
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    {comp.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {comp.description}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </FadeIn>

      {/* Key Features */}
      <FadeIn delay={0.12}>
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Boxes className="w-5 h-5 text-[var(--accent-secondary)]" />
            <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
              Fitur Utama
            </h2>
          </div>
          <Card>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
              {project.keyFeatures.map((feature, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[var(--text-secondary)]">
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-secondary)] flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      </FadeIn>

      {/* Technology Stack */}
      <FadeIn delay={0.14}>
        <section className="space-y-4">
          <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
            Teknologi Utama yang Digunakan
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="default" className="text-xs py-1.5 px-3.5">
                {tech}
              </Badge>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Bottom Action Footer */}
      <div className="pt-8 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/projects"
          className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Lihat Semua Proyek</span>
        </Link>
        <div className="flex items-center gap-2.5">
          {project.homepageUrl && (
            <Button href={project.homepageUrl} external variant="primary" size="sm">
              <ExternalLink className="w-4 h-4" />
              <span>Buka Live Demo</span>
            </Button>
          )}
          <Button href={project.htmlUrl} external variant="outline" size="sm">
            <Github className="w-4 h-4" />
            <span>Buka Repositori GitHub</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
