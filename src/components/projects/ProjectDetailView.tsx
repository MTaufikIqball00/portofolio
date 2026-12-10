import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Github } from "@/components/ui/GithubIcon";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { formatDate } from "@/lib/utils/cn";
import { Project } from "@/types/project";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface ProjectDetailViewProps {
  project: Project;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  return (
    <article className="max-w-4xl mx-auto space-y-12 pb-24">
      {/* Back Navigation */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#919191] hover:text-[#F5F5F5] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>BACK TO WORK</span>
        </Link>
      </div>

      {/* 01 · Project Header */}
      <FadeIn immediate>
        <header className="pb-10 border-b border-white/[0.08] space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-[#919191]">
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.language}</span>
            {project.homepageUrl?.includes("vercel.app") && (
              <>
                <span>·</span>
                <span className="inline-flex items-center gap-1.5 text-[#F5F5F5]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#86C5B1]" />
                  <span>LIVE ON VERCEL</span>
                </span>
              </>
            )}
            {project.slug === "harvest_drone" && (
              <>
                <span>·</span>
                <span className="text-[#C5C5C5]">THESIS · UNIKOM (IPK 3.39)</span>
              </>
            )}
            {project.slug === "lms" && (
              <>
                <span>·</span>
                <span className="text-[#C5C5C5]">KEMENDIKBUD BANDUNG (2 BULAN)</span>
              </>
            )}
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F5F5F5] leading-[1.08]">
              {project.displayName}
            </h1>
            <p className="text-base sm:text-lg text-[#C5C5C5] leading-relaxed">
              {project.tagline}
            </p>
            <p className="text-sm sm:text-base text-[#919191] leading-relaxed max-w-3xl">
              {project.description}
            </p>
          </div>

          {/* Metadata & Links */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#919191]">
              <span>STARS: {project.stars}</span>
              <span>·</span>
              <span>FORKS: {project.forks}</span>
              <span>·</span>
              <span>UPDATED: {formatDate(project.updatedAt)}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.homepageUrl && (
                <Button href={project.homepageUrl} external variant="primary" size="sm">
                  <span>LIVE DEMO</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Button>
              )}
              <Button
                href={project.htmlUrl}
                external
                variant={project.homepageUrl ? "outline" : "primary"}
                size="sm"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GITHUB REPO</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </header>
      </FadeIn>

      {/* Project Capture Screenshot (from GitHub README) */}
      {project.previewImage && (
        <FadeIn delay={0.02}>
          <figure className="rounded-sm border border-white/[0.08] bg-[#121212] overflow-hidden">
            <div className="relative aspect-[16/9] w-full bg-[#181818]">
              <Image
                src={project.previewImage}
                alt={project.previewImageAlt || `Tangkapan layar proyek ${project.displayName}`}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover object-top"
                priority
              />
            </div>
            {project.previewImageAlt && (
              <figcaption className="px-4 py-2.5 border-t border-white/[0.08] text-[11px] font-mono text-[#919191]">
                {project.previewImageAlt}
              </figcaption>
            )}
          </figure>
        </FadeIn>
      )}

      {/* 01 · PROBLEM, ROLE & SOLUTION */}
      <FadeIn delay={0.04}>
        <section className="space-y-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#919191]">
            01 · CONTEXT &amp; SOLUTION
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="space-y-4">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#919191]">
                MASALAH &amp; PERAN SAYA
              </p>
              <p className="text-sm text-[#C5C5C5] leading-relaxed">
                {project.problemStatement}
              </p>
              <div className="pt-4 border-t border-white/[0.08] space-y-1.5">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#919191]">
                  ROLE
                </p>
                <p className="text-xs sm:text-sm text-[#919191] leading-relaxed">
                  {project.role}
                </p>
              </div>
            </Card>

            <Card className="space-y-4">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#919191]">
                SOLUSI YANG DIBANGUN
              </p>
              <p className="text-sm text-[#C5C5C5] leading-relaxed">
                {project.solution}
              </p>
            </Card>
          </div>
        </section>
      </FadeIn>

      {/* 02 · IMPACT & OUTCOMES */}
      <FadeIn delay={0.06}>
        <section className="space-y-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#919191]">
            02 · IMPACT &amp; OUTCOMES
          </p>

          <Card className="space-y-5">
            <p className="text-base text-[#F5F5F5] font-medium leading-relaxed">
              {project.impact}
            </p>
            {project.highlights && project.highlights.length > 0 && (
              <ul className="pt-4 border-t border-white/[0.08] space-y-2.5 text-sm text-[#919191]">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#787878] pt-0.5">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </section>
      </FadeIn>

      {/* 03 · SYSTEM ARCHITECTURE */}
      <FadeIn delay={0.08}>
        <section className="space-y-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#919191]">
            03 · SYSTEM ARCHITECTURE
          </p>

          <Card className="space-y-6">
            <p className="text-sm text-[#919191] leading-relaxed">
              {project.architecture.overview}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.architecture.components.map((comp, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-sm border border-white/[0.08] bg-[#181818] space-y-1.5"
                >
                  <h3 className="text-sm font-semibold text-[#F5F5F5]">
                    {comp.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#919191] leading-relaxed">
                    {comp.description}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </FadeIn>

      {/* 04 · KEY FEATURES & STACK */}
      <FadeIn delay={0.1}>
        <section className="space-y-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#919191]">
            04 · KEY FEATURES &amp; TECHNOLOGIES
          </p>

          <Card className="space-y-6">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-[#C5C5C5]">
              {project.keyFeatures.map((feature, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#919191] flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="pt-5 border-t border-white/[0.08] flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full border border-white/[0.10] bg-[#181818] text-xs font-medium text-[#C5C5C5]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        </section>
      </FadeIn>

      {/* Bottom Footer Nav */}
      <div className="pt-8 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#919191] hover:text-[#F5F5F5] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>ALL PROJECTS</span>
        </Link>
        <div className="flex items-center gap-3">
          {project.homepageUrl && (
            <Button href={project.homepageUrl} external variant="primary" size="sm">
              <span>LIVE DEMO</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Button>
          )}
          <Button href={project.htmlUrl} external variant="outline" size="sm">
            <Github className="w-3.5 h-3.5" />
            <span>GITHUB REPO</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
