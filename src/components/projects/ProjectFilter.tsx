"use client";

import { cn } from "@/lib/utils/cn";
import { ProjectCategory } from "@/types/project";
import { Filter, Search, X } from "lucide-react";
import React from "react";

interface ProjectFilterProps {
  categories: ProjectCategory[];
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  languages: string[];
  activeLanguage: string | null;
  onSelectLanguage: (language: string | null) => void;
}

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  All: "Semua Proyek",
  "AI & LLMOps": "AI & Analitik",
  "Autonomous Systems & Robotics": "Robotika Otonom",
  "High-Performance Systems": "Sistem Berkinerja Tinggi",
  "Enterprise Web & Healthcare": "Web & Kesehatan",
};

export function ProjectFilter({
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  languages,
  activeLanguage,
  onSelectLanguage,
}: ProjectFilterProps) {
  return (
    <div className="space-y-4 mb-8 p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-soft)]">
      {/* Search Bar */}
      <div className="relative w-full max-w-md">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--text-muted)]">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari nama proyek, manfaat, atau teknologi..."
          className="w-full pl-11 pr-10 py-2.5 text-sm rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-colors"
          aria-label="Cari proyek"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            aria-label="Hapus kata kunci pencarian"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const isSelected = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]",
                isSelected
                  ? "bg-[var(--accent-primary)] text-white dark:text-[#171412] shadow-xs"
                  : "bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]"
              )}
            >
              {CATEGORY_LABELS[cat] || cat}
            </button>
          );
        })}
      </div>

      {/* Language Quick Filters */}
      {languages.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap text-xs text-[var(--text-muted)] pt-1">
          <span className="flex items-center gap-1.5 font-medium">
            <Filter className="w-3.5 h-3.5" /> Bahasa utama:
          </span>
          <button
            type="button"
            onClick={() => onSelectLanguage(null)}
            className={cn(
              "px-3 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer",
              activeLanguage === null
                ? "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold"
                : "hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]"
            )}
          >
            Semua
          </button>
          {languages.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => onSelectLanguage(activeLanguage === lang ? null : lang)}
              className={cn(
                "px-3 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer",
                activeLanguage === lang
                  ? "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-semibold"
                  : "hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]"
              )}
            >
              {lang}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
