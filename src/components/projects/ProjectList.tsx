"use client";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFilter, ProjectSortOption } from "@/components/projects/ProjectFilter";
import { Button } from "@/components/ui/Button";
import { Project, ProjectCategory } from "@/types/project";
import { useSearchParams } from "next/navigation";
import React, { useMemo, useState } from "react";

interface ProjectListProps {
  initialProjects: Project[];
  source: "graphql" | "rest" | "verified-fallback";
}

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & LLMOps",
  "High-Performance Systems",
  "Autonomous Systems & Robotics",
  "Enterprise Web & Healthcare",
];

export function ProjectList({ initialProjects, source }: ProjectListProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeLanguage, setActiveLanguage] = useState<string | null>(null);
  const [liveOnly, setLiveOnly] = useState(false);
  const [sortBy, setSortBy] = useState<ProjectSortOption>("featured");

  const languages = useMemo(() => {
    const set = new Set<string>();
    initialProjects.forEach((p) => {
      if (p.language) set.add(p.language);
    });
    return Array.from(set);
  }, [initialProjects]);

  const filteredProjects = useMemo(() => {
    const base = initialProjects.filter((project) => {
      if (activeCategory !== "All" && project.category !== activeCategory) {
        return false;
      }

      if (activeLanguage && project.language !== activeLanguage) {
        return false;
      }

      if (liveOnly && !project.homepageUrl) {
        return false;
      }

      if (searchQuery.trim().length > 0) {
        const query = searchQuery.toLowerCase();
        const matchesName = project.name.toLowerCase().includes(query);
        const matchesDisplay = project.displayName.toLowerCase().includes(query);
        const matchesSummary = (project.summary || "").toLowerCase().includes(query);
        const matchesDesc = project.description.toLowerCase().includes(query);
        const matchesTopics = project.topics.some((t) => t.toLowerCase().includes(query));
        const matchesTech = project.techStack.some((tech) => tech.toLowerCase().includes(query));

        if (!matchesName && !matchesDisplay && !matchesSummary && !matchesDesc && !matchesTopics && !matchesTech) {
          return false;
        }
      }

      return true;
    });

    if (sortBy === "updated") {
      return [...base].sort(
        (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
    }

    if (sortBy === "stars") {
      return [...base].sort((a, b) => b.stars - a.stars);
    }

    return base;
  }, [initialProjects, activeCategory, activeLanguage, liveOnly, searchQuery, sortBy]);

  return (
    <div className="space-y-8">
      {/* Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#919191]">
        <span>
          {source === "graphql" && "SOURCE · GITHUB GRAPHQL"}
          {source === "rest" && "SOURCE · GITHUB REST"}
          {source === "verified-fallback" && "SOURCE · VERIFIED GITHUB ARCHIVE"}
        </span>
        <span>
          SHOWING {filteredProjects.length} OF {initialProjects.length} PROJECTS
        </span>
      </div>

      {/* Filter and Search Controls */}
      <ProjectFilter
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        languages={languages}
        activeLanguage={activeLanguage}
        onSelectLanguage={setActiveLanguage}
        liveOnly={liveOnly}
        onToggleLiveOnly={() => setLiveOnly((prev) => !prev)}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* Project Cards Grid or Empty State */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center rounded-sm border border-white/[0.08] bg-[#121212] p-8 space-y-4">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#919191]">
            NO RESULTS
          </p>
          <h3 className="text-base font-semibold text-[#F5F5F5]">
            Tidak ada proyek yang sesuai dengan filter Anda.
          </h3>
          <p className="text-sm text-[#919191] max-w-md mx-auto">
            Coba kata kunci lain atau kembalikan ke semua kategori.
          </p>
          <Button
            size="sm"
            variant="primary"
            onClick={() => {
              setActiveCategory("All");
              setActiveLanguage(null);
              setLiveOnly(false);
              setSortBy("featured");
              setSearchQuery("");
            }}
          >
            RESET FILTER
          </Button>
        </div>
      )}
    </div>
  );
}
