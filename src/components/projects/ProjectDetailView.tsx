import { CopyProjectLinkButton } from "@/components/projects/CopyProjectLinkButton";
import { ProjectImageLightbox } from "@/components/projects/ProjectImageLightbox";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Github } from "@/components/ui/GithubIcon";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { formatDate } from "@/lib/utils/cn";
import { Project } from "@/types/project";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import Link from "next/link";
import React from "react";

interface AdjacentProjectLink {
  slug: string;
  displayName: string;
  language: string;
}

interface ProjectDetailViewProps {
  project: Project;
  previousProject?: AdjacentProjectLink | null;
  nextProject?: AdjacentProjectLink | null;
}

export function ProjectDetailView({
  project,
  previousProject,
  nextProject,
}: ProjectDetailViewProps) {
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
              <CopyProjectLinkButton />
            </div>
          </div>
        </header>
      </FadeIn>

      {/* Project Capture Screenshot (interactive lightbox) */}
      {project.previewImage && (
        <FadeIn delay={0.02}>
          <ProjectImageLightbox
            src={project.previewImage}
            alt={project.previewImageAlt || `Tangkapan layar proyek ${project.displayName}`}
            caption={project.previewImageAlt}
          />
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
                  className="p-4 sm:p-5 rounded-sm border border-white/[0.08] bg-[#181818] hover:border-white/[0.2] transition-colors space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#787878]">
                      LAYER {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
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

      {/* Adjacent Project Navigation */}
      {(previousProject || nextProject) && (
        <nav
          aria-label="Navigasi antar proyek"
          className="pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {previousProject ? (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="group p-5 rounded-sm border border-white/[0.08] bg-[#121212] hover:border-white/[0.22] transition-colors space-y-1.5"
            >
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-[#919191] group-hover:text-[#F5F5F5]">
                <ArrowLeft className="w-3 h-3" />
                <span>PREVIOUS · {previousProject.language}</span>
              </span>
              <p className="text-sm font-semibold text-[#F5F5F5] group-hover:text-[#C5C5C5] truncate">
                {previousProject.displayName}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group p-5 rounded-sm border border-white/[0.08] bg-[#121212] hover:border-white/[0.22] transition-colors space-y-1.5 sm:text-right"
            >
              <span className="inline-flex items-center justify-end gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-[#919191] group-hover:text-[#F5F5F5] w-full">
                <span>NEXT · {nextProject.language}</span>
                <ArrowRight className="w-3 h-3" />
              </span>
              <p className="text-sm font-semibold text-[#F5F5F5] group-hover:text-[#C5C5C5] truncate">
                {nextProject.displayName}
              </p>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      )}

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
