"use client";

import { cn } from "@/lib/utils/cn";
import { ProjectCategory } from "@/types/project";
import { Search, X } from "lucide-react";
import React from "react";

export type ProjectSortOption = "featured" | "updated" | "stars";

interface ProjectFilterProps {
  categories: ProjectCategory[];
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  languages: string[];
  activeLanguage: string | null;
  onSelectLanguage: (language: string | null) => void;
  liveOnly: boolean;
  onToggleLiveOnly: () => void;
  sortBy: ProjectSortOption;
  onSortChange: (sort: ProjectSortOption) => void;
}

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  All: "ALL WORK",
  "AI & LLMOps": "AI & ML",
  "High-Performance Systems": "RUST & SYSTEMS",
  "Autonomous Systems & Robotics": "ROBOTICS",
  "Enterprise Web & Healthcare": "ENTERPRISE WEB",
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
  liveOnly,
  onToggleLiveOnly,
  sortBy,
  onSortChange,
}: ProjectFilterProps) {
  return (
    <div className="space-y-5 pb-6 border-b border-white/[0.08]">
      {/* Top Row: Search + Category Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative w-full lg:max-w-sm">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#787878]">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari proyek atau teknologi..."
            className="w-full pl-10 pr-9 py-2.5 text-sm rounded-sm border border-white/[0.10] bg-[#121212] text-[#F5F5F5] placeholder-[#787878] focus:outline-none focus:border-[#C5C5C5] transition-colors"
            aria-label="Cari proyek"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#919191] hover:text-[#F5F5F5]"
              aria-label="Hapus kata kunci pencarian"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={cn(
                  "px-3.5 py-2 rounded-sm text-[11px] font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F5F5]",
                  isSelected
                    ? "bg-[#C5C5C5] text-[#080808]"
                    : "bg-[#121212] text-[#919191] hover:text-[#F5F5F5] border border-white/[0.08] hover:border-white/[0.2]"
                )}
              >
                {CATEGORY_LABELS[cat] || cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Language Micro-filter, Live Toggle & Sort */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px]">
        {languages.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="uppercase tracking-[0.18em] text-[#787878] mr-1">
              LANGUAGE:
            </span>
            <button
              type="button"
              onClick={() => onSelectLanguage(null)}
              className={cn(
                "px-2.5 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer border",
                activeLanguage === null
                  ? "border-[#C5C5C5] text-[#F5F5F5] bg-[#181818]"
                  : "border-white/[0.08] text-[#919191] hover:text-[#F5F5F5]"
              )}
            >
              All
            </button>
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onSelectLanguage(activeLanguage === lang ? null : lang)}
                className={cn(
                  "px-2.5 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer border",
                  activeLanguage === lang
                    ? "border-[#C5C5C5] text-[#F5F5F5] bg-[#181818]"
                    : "border-white/[0.08] text-[#919191] hover:text-[#F5F5F5]"
                )}
              >
                {lang}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={onToggleLiveOnly}
            aria-pressed={liveOnly}
            className={cn(
              "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm font-mono uppercase tracking-[0.14em] text-[10px] border transition-colors cursor-pointer",
              liveOnly
                ? "border-[#86C5B1] bg-[#181818] text-[#F5F5F5]"
                : "border-white/[0.08] bg-[#121212] text-[#919191] hover:text-[#F5F5F5]"
            )}
          >
            <span
              className={cn(
                "w-1.5 h-1.5 rounded-full",
                liveOnly ? "bg-[#86C5B1]" : "bg-[#787878]"
              )}
              aria-hidden="true"
            />
            <span>LIVE DEMO ONLY</span>
          </button>

          <label className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#787878]">
            <span>SORT:</span>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as ProjectSortOption)}
              aria-label="Urutkan proyek"
              className="bg-[#121212] border border-white/[0.10] rounded-sm px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.12em] text-[#F5F5F5] focus:outline-none focus:border-[#C5C5C5] cursor-pointer"
            >
              <option value="featured">FEATURED</option>
              <option value="updated">LATEST UPDATED</option>
              <option value="stars">MOST STARS</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}
