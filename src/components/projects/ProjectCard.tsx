import { formatDate } from "@/lib/utils/cn";
import { Project, ProjectCategory } from "@/types/project";
import { ArrowUpRight, ExternalLink, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const CATEGORY_MICRO_LABELS: Record<string, string> = {
  "AI & LLMOps": "AI & INTELLIGENCE",
  "High-Performance Systems": "SYSTEMS · RUST",
  "Autonomous Systems & Robotics": "AUTONOMOUS ROBOTICS",
  "Enterprise Web & Healthcare": "ENTERPRISE WEB",
};

function ProjectDiagram({
  category,
}: {
  category: Exclude<ProjectCategory, "All">;
}) {
  if (category === "AI & LLMOps") {
    return (
      <svg
        viewBox="0 0 320 160"
        className="w-full h-full opacity-75 group-hover:opacity-100 transition-opacity duration-300"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M64 112 L132 52 L202 88 L256 44 M132 52 L162 122 L202 88 M64 112 L162 122"
          stroke="rgba(197,197,197,0.28)"
          strokeWidth="1"
        />
        <circle cx="64" cy="112" r="4" fill="#181818" stroke="#C5C5C5" strokeWidth="1.2" />
        <circle cx="132" cy="52" r="5" fill="#C5C5C5" />
        <circle cx="202" cy="88" r="4.5" fill="#181818" stroke="#C5C5C5" strokeWidth="1.2" />
        <circle cx="256" cy="44" r="4" fill="#181818" stroke="#919191" strokeWidth="1.2" />
        <circle cx="162" cy="122" r="4" fill="#181818" stroke="#919191" strokeWidth="1.2" />
        <circle cx="132" cy="52" r="18" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
      </svg>
    );
  }

  if (category === "High-Performance Systems") {
    return (
      <svg
        viewBox="0 0 320 160"
        className="w-full h-full opacity-75 group-hover:opacity-100 transition-opacity duration-300"
        fill="none"
        aria-hidden="true"
      >
        <rect x="60" y="34" width="200" height="92" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <line x1="60" y1="64" x2="260" y2="64" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        <line x1="60" y1="96" x2="260" y2="96" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        <rect x="78" y="44" width="54" height="10" fill="rgba(197,197,197,0.28)" />
        <rect x="78" y="75" width="118" height="10" fill="rgba(197,197,197,0.5)" />
        <rect x="78" y="106" width="84" height="10" fill="rgba(197,197,197,0.2)" />
        <circle cx="238" cy="80" r="4" fill="#C5C5C5" />
      </svg>
    );
  }

  if (category === "Autonomous Systems & Robotics") {
    return (
      <svg
        viewBox="0 0 320 160"
        className="w-full h-full opacity-75 group-hover:opacity-100 transition-opacity duration-300"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="160" cy="80" r="54" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <circle cx="160" cy="80" r="34" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="160" cy="80" r="14" stroke="#C5C5C5" strokeWidth="1.2" />
        <line x1="90" y1="80" x2="230" y2="80" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        <line x1="160" y1="20" x2="160" y2="140" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        <path d="M114 106 L142 62 L184 94 L212 52" stroke="#C5C5C5" strokeWidth="1.2" />
        <circle cx="212" cy="52" r="3.5" fill="#C5C5C5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 160"
      className="w-full h-full opacity-75 group-hover:opacity-100 transition-opacity duration-300"
      fill="none"
      aria-hidden="true"
    >
      <rect x="64" y="34" width="192" height="24" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
      <rect x="64" y="68" width="90" height="58" stroke="rgba(197,197,197,0.3)" strokeWidth="1" />
      <rect x="164" y="68" width="92" height="25" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
      <rect x="164" y="101" width="92" height="25" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
      <circle cx="78" cy="46" r="2.5" fill="#C5C5C5" />
      <line x1="90" y1="46" x2="140" y2="46" stroke="rgba(197,197,197,0.4)" strokeWidth="1.2" />
    </svg>
  );
}

interface ProjectCardProps {
  project: Project;
  index?: number;
  compact?: boolean;
}

export function ProjectCard({ project, index, compact = false }: ProjectCardProps) {
  const categoryKey =
    project.category === "All" ? "AI & LLMOps" : project.category;
  const isLiveVercel = Boolean(project.homepageUrl?.includes("vercel.app"));
  const indexLabel =
    typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <article className="group h-full flex flex-col justify-between rounded-sm border border-white/[0.08] bg-[#121212] hover:border-[#C5C5C5]/35 hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
      <div>
        {/* Top Graphite Visual Area (#181818) */}
        <Link
          href={`/projects/${project.slug}`}
          className="block relative h-48 bg-[#181818] border-b border-white/[0.08] overflow-hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F5F5]"
          aria-label={`Lihat detail ${project.displayName}`}
        >
          {project.previewImage ? (
            <>
              <Image
                src={project.previewImage}
                alt={project.previewImageAlt || `Tangkapan layar proyek ${project.displayName}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300"
              />
              <div
                className="absolute inset-0 bg-gradient-to-b from-[#080808]/65 via-transparent to-[#080808]/45 pointer-events-none"
                aria-hidden="true"
              />
            </>
          ) : (
            <ProjectDiagram category={categoryKey} />
          )}

          {/* Corner Editorial Labels */}
          <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#C5C5C5]">
            <span
              className={
                project.previewImage
                  ? "bg-[#080808]/80 backdrop-blur-sm border border-white/[0.1] px-2 py-0.5 rounded-sm"
                  : "text-[#919191]"
              }
            >
              {indexLabel ? `${indexLabel} / ${project.language}` : project.language}
            </span>
            {isLiveVercel ? (
              <span
                className={
                  project.previewImage
                    ? "inline-flex items-center gap-1.5 text-[#F5F5F5] bg-[#080808]/80 backdrop-blur-sm border border-white/[0.1] px-2 py-0.5 rounded-sm"
                    : "inline-flex items-center gap-1.5 text-[#F5F5F5]"
                }
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#86C5B1]" />
                <span>LIVE</span>
              </span>
            ) : project.slug === "harvest_drone" ? (
              <span
                className={
                  project.previewImage
                    ? "bg-[#080808]/80 backdrop-blur-sm border border-white/[0.1] px-2 py-0.5 rounded-sm"
                    : "text-[#919191]"
                }
              >
                THESIS · UNIKOM
              </span>
            ) : project.slug === "lms" ? (
              <span
                className={
                  project.previewImage
                    ? "bg-[#080808]/80 backdrop-blur-sm border border-white/[0.1] px-2 py-0.5 rounded-sm"
                    : "text-[#919191]"
                }
              >
                KEMENDIKBUD
              </span>
            ) : project.slug === "omnitoken" ? (
              <span className="text-[#C5C5C5]">MCP GATEWAY</span>
            ) : project.slug === "credit-risk-dynamics-explainable-ai" ? (
              <span className="text-[#C5C5C5]">XAI · RESEARCH</span>
            ) : project.slug === "aeghischain" ? (
              <span className="text-[#F5F5F5]">NEW · SECURITY AUDIT</span>
            ) : project.slug === "dronestackbridge-ios" ? (
              <span className="text-[#C5C5C5]">iOS · DJI SDK</span>
            ) : null}
          </div>
        </Link>

        {/* Body Content */}
        <div className="p-6 space-y-3">
          <div className="flex items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#919191]">
            <span>{CATEGORY_MICRO_LABELS[project.category] || project.category}</span>
            <span className="font-mono text-[#787878] tracking-[0.12em]">
              {formatDate(project.updatedAt)}
            </span>
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F5F5] rounded-sm"
          >
            <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#F5F5F5] group-hover:text-[#C5C5C5] transition-colors flex items-start justify-between gap-2">
              <span className="line-clamp-1">{project.displayName}</span>
              <ArrowUpRight className="w-4 h-4 text-[#919191] group-hover:text-[#F5F5F5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 mt-1" />
            </h3>
          </Link>

          <p className="text-sm text-[#919191] leading-relaxed line-clamp-2">
            {project.summary || project.description}
          </p>

          {!compact && project.impact && (
            <p className="text-xs text-[#C5C5C5]/85 leading-relaxed line-clamp-2 pt-1">
              {project.impact}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Tech & Links Strip */}
      <div className="px-6 py-4 border-t border-white/[0.08] flex items-center justify-between gap-3 text-[11px]">
        <span className="font-mono text-[#919191] truncate">
          {project.techStack.slice(0, 3).join(" · ")}
        </span>

        <div className="flex items-center gap-3 flex-shrink-0">
          {!compact && (
            <span className="inline-flex items-center gap-1 font-mono text-[#787878]">
              <Star className="w-3 h-3 text-[#919191]" />
              <span>{project.stars}</span>
            </span>
          )}
          {project.homepageUrl && (
            <a
              href={project.homepageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 uppercase tracking-[0.14em] text-[10px] font-medium text-[#C5C5C5] hover:text-[#F5F5F5] transition-colors"
              aria-label={`Buka Live Demo ${project.displayName}`}
            >
              <span>DEMO</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
          <Link
            href={`/projects/${project.slug}`}
            className="uppercase tracking-[0.14em] text-[10px] font-medium text-[#919191] hover:text-[#F5F5F5] transition-colors"
          >
            DETAIL
          </Link>
        </div>
      </div>
    </article>
  );
}
