"use client";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFilter } from "@/components/projects/ProjectFilter";
import { Button } from "@/components/ui/Button";
import { Project, ProjectCategory } from "@/types/project";
import { SearchX } from "lucide-react";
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
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeLanguage, setActiveLanguage] = useState<string | null>(null);

  // Extract unique languages
  const languages = useMemo(() => {
    const set = new Set<string>();
    initialProjects.forEach((p) => {
      if (p.language) set.add(p.language);
    });
    return Array.from(set);
  }, [initialProjects]);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return initialProjects.filter((project) => {
      if (activeCategory !== "All" && project.category !== activeCategory) {
        return false;
      }

      if (activeLanguage && project.language !== activeLanguage) {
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
  }, [initialProjects, activeCategory, activeLanguage, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Verification status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)] pb-2 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
          <span>
            {source === "graphql" && "Tersinkron langsung dari GitHub (GraphQL)"}
            {source === "rest" && "Tersinkron langsung dari GitHub (REST)"}
            {source === "verified-fallback" && "Katalog Terkurasi Terverifikasi dari GitHub"}
          </span>
        </div>
        <span className="font-medium text-[var(--text-secondary)]">
          Menampilkan {filteredProjects.length} dari {initialProjects.length} proyek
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
      />

      {/* Project Cards Grid or Friendly Empty State */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] flex items-center justify-center mx-auto">
            <SearchX className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[var(--text-primary)]">
            Belum ada proyek yang cocok dengan pencarian Anda
          </h3>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            Coba gunakan kata kunci yang lebih umum atau kembalikan filter ke semua kategori.
          </p>
          <Button
            size="sm"
            variant="primary"
            onClick={() => {
              setActiveCategory("All");
              setActiveLanguage(null);
              setSearchQuery("");
            }}
          >
            Tampilkan Semua Proyek
          </Button>
        </div>
      )}
    </div>
  );
}
