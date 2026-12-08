import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/Button";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Project } from "@/types/project";
import { ArrowRight } from "lucide-react";
import React from "react";

interface FeaturedProjectsProps {
  projects: Project[];
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  // Prioritize the projects deployed live to Vercel (4 live demos)
  const deployed = projects.filter(
    (p) => p.homepageUrl && p.homepageUrl.includes("vercel.app")
  );
  const nonDeployed = projects.filter(
    (p) => !p.homepageUrl || !p.homepageUrl.includes("vercel.app")
  );
  const featured = [...deployed, ...nonDeployed].slice(0, 4);

  return (
    <section className="py-16 border-t border-[var(--border-subtle)]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
        <SectionHeader
          badge="Bisa Dicoba Langsung"
          title="Proyek Unggulan (Live di Vercel)"
          description="Empat karya utama yang sudah online dan siap dijelajahi langsung—mulai dari asisten riset dokumen GraphRAG, Enterprise RAG berbasis Rust, hingga optimasi energi cerdas."
          className="mb-0"
        />
        <Button
          href="/projects"
          variant="outline"
          size="md"
          className="self-start sm:self-end flex-shrink-0"
        >
          <span>Lihat Semua ({projects.length})</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featured.map((project) => (
          <StaggerItem key={project.slug} className="h-full">
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
