import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Github } from "@/components/ui/GithubIcon";
import { formatDate } from "@/lib/utils/cn";
import { Project, ProjectCategory } from "@/types/project";
import {
  Bot,
  ChevronRight,
  Cpu,
  ExternalLink,
  GitFork,
  Globe,
  Navigation,
  Star,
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

const CATEGORY_VISUALS: Record<
  Exclude<ProjectCategory, "All">,
  {
    gradient: string;
    iconBg: string;
    Icon: typeof Bot;
    accentColor: string;
  }
> = {
  "AI & LLMOps": {
    gradient:
      "from-[#171A24] via-[#12151D] to-[#0D0F14]",
    iconBg: "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]",
    Icon: Bot,
    accentColor: "#E2E7EF",
  },
  "High-Performance Systems": {
    gradient:
      "from-[#1A1916] via-[#141416] to-[#0D0E12]",
    iconBg: "bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]",
    Icon: Cpu,
    accentColor: "#D4C5A9",
  },
  "Autonomous Systems & Robotics": {
    gradient:
      "from-[#111918] via-[#101516] to-[#0C0F12]",
    iconBg: "bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]",
    Icon: Navigation,
    accentColor: "#86C5B1",
  },
  "Enterprise Web & Healthcare": {
    gradient:
      "from-[#161922] via-[#12141B] to-[#0E1015]",
    iconBg: "bg-[var(--bg-surface)] text-[var(--accent-primary)]",
    Icon: Globe,
    accentColor: "#94A3B8",
  },
};

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const categoryKey =
    project.category === "All" ? "AI & LLMOps" : project.category;
  const visual = CATEGORY_VISUALS[categoryKey] || CATEGORY_VISUALS["AI & LLMOps"];
  const CategoryIcon = visual.Icon;
  const isLiveVercel = Boolean(project.homepageUrl?.includes("vercel.app"));

  return (
    <Card
      hoverEffect
      className="flex flex-col justify-between h-full group p-5 sm:p-6"
    >
      <div className="space-y-4">
        {/* Visual Header Banner */}
        <Link
          href={`/projects/${project.slug}`}
          className={`block relative overflow-hidden rounded-2xl bg-gradient-to-br ${visual.gradient} border border-[var(--border-subtle)] p-4 transition-transform duration-300 group-hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]`}
        >
          {/* Decorative geometric pattern */}
          <svg
            className="absolute right-0 bottom-0 w-28 h-24 opacity-20 pointer-events-none"
            viewBox="0 0 120 100"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="90" cy="70" r="46" stroke={visual.accentColor} strokeWidth="1.5" />
            <circle cx="90" cy="70" r="28" stroke={visual.accentColor} strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="46" cy="24" r="10" fill={visual.accentColor} fillOpacity="0.25" />
          </svg>

          <div className="relative flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-xs ${visual.iconBg}`}
              >
                <CategoryIcon className="w-4 h-4" />
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="default" className="bg-[var(--bg-surface)]/85 text-[11px] font-semibold">
                  {CATEGORY_LABELS[project.category] || project.category}
                </Badge>
                {isLiveVercel && (
                  <Badge variant="sage" className="text-[11px] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
                    <span>Live Demo</span>
                  </Badge>
                )}
                {project.slug === "harvest_drone" && (
                  <Badge variant="warm" className="text-[11px] font-semibold">
                    Tugas Akhir UNIKOM
                  </Badge>
                )}
                {project.slug === "lms" && (
                  <Badge variant="accent" className="text-[11px] font-semibold">
                    Kemendikbud Bandung
                  </Badge>
                )}
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-surface)]/80 border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)]">
              <span
                className="w-2 h-2 rounded-full inline-block"
                style={{ backgroundColor: project.languageColor }}
                aria-hidden="true"
              />
              <span>{project.language}</span>
            </div>
          </div>
        </Link>

        {/* Title & Friendly Summary */}
        <div className="space-y-2">
          <Link
            href={`/projects/${project.slug}`}
            className="block group-hover:text-[var(--accent-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-lg"
          >
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors flex items-center justify-between gap-2">
              <span className="line-clamp-1">{project.displayName}</span>
              <ChevronRight className="w-4 h-4 text-[var(--text-muted)] group-hover:translate-x-1 group-hover:text-[var(--accent-primary)] transition-all flex-shrink-0" />
            </h3>
          </Link>

          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
            {project.summary || project.description}
          </p>
        </div>

        {/* Role & Impact Mini Highlight */}
        <div className="p-3 rounded-2xl bg-[var(--bg-surface-subtle)]/70 border border-[var(--border-subtle)] space-y-1 text-xs">
          <p className="text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
            <span className="font-semibold text-[var(--text-primary)]">Hasil: </span>
            {project.impact}
          </p>
        </div>

        {/* Clean Tech Stack Pills */}
        {project.techStack && project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="text-[11px] font-medium px-2 py-0.5 text-[var(--text-muted)]">
                +{project.techStack.length - 4} lainnya
              </span>
            )}
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="pt-4 mt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3 text-[var(--text-muted)] font-mono">
          <span className="inline-flex items-center gap-1" title="Bintang GitHub">
            <Star className="w-3.5 h-3.5 text-[var(--accent-warm)]" />
            <span>{project.stars}</span>
          </span>
          <span className="inline-flex items-center gap-1" title="Forks">
            <GitFork className="w-3.5 h-3.5" />
            <span>{project.forks}</span>
          </span>
          <span className="hidden sm:inline text-[11px]">
            {formatDate(project.updatedAt)}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {project.homepageUrl && (
            <Button
              href={project.homepageUrl}
              external
              size="sm"
              variant="outline"
              className="h-8 px-3 text-xs"
              title="Buka Demo Langsung"
              aria-label={`Buka Demo Langsung untuk ${project.displayName}`}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Demo</span>
            </Button>
          )}

          <Button
            href={project.htmlUrl}
            external
            size="sm"
            variant="ghost"
            className="h-8 px-3 text-xs border border-[var(--border-subtle)]"
            title="Lihat Repositori GitHub"
            aria-label={`Lihat Repositori GitHub untuk ${project.displayName}`}
          >
            <Github className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Kode</span>
          </Button>

          <Button
            href={`/projects/${project.slug}`}
            size="sm"
            variant="primary"
            className="h-8 px-3.5 text-xs"
          >
            <span>Detail</span>
          </Button>
        </div>
      </div>
    </Card>
  );
}
