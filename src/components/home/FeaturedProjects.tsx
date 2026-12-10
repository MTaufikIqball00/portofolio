import { ProjectCard } from "@/components/projects/ProjectCard";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Project } from "@/types/project";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

interface FeaturedProjectsProps {
  projects: Project[];
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  // Top 3 deployed Vercel projects (prioritizing ones with real README capture screenshots)
  const deployedWithImage = projects.filter(
    (p) => p.homepageUrl && p.homepageUrl.includes("vercel.app") && Boolean(p.previewImage)
  );
  const deployedWithoutImage = projects.filter(
    (p) => p.homepageUrl && p.homepageUrl.includes("vercel.app") && !p.previewImage
  );
  const nonDeployed = projects.filter(
    (p) => !p.homepageUrl || !p.homepageUrl.includes("vercel.app")
  );
  const featured = [...deployedWithImage, ...deployedWithoutImage, ...nonDeployed].slice(0, 3);

  return (
    <section className="py-20 sm:py-24 border-t border-white/[0.08]">
      <SectionHeader
        badge="02 · SELECTED WORK"
        title="Selected work."
        description="Tiga sistem utama yang telah live di Vercel lengkap dengan tangkapan layar aplikasi aslinya."
      />

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featured.map((project, index) => (
          <StaggerItem key={project.slug} className="h-full">
            <ProjectCard project={project} index={index} compact />
          </StaggerItem>
        ))}
      </StaggerContainer>

      <div className="mt-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#C5C5C5] hover:text-[#F5F5F5] transition-colors group"
        >
          <span>VIEW ALL PROJECTS ({projects.length})</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
