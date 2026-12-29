"use client";

import { siteConfig } from "@/config/site";
import { VERIFIED_FALLBACK_PROJECTS } from "@/lib/github/fallback-data";
import { ArrowUpRight, CornerDownLeft, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

interface PaletteItem {
  id: string;
  group: "PAGES" | "PROJECTS" | "CONNECT";
  label: string;
  subtitle: string;
  href: string;
  external?: boolean;
}

const STATIC_ITEMS: PaletteItem[] = [
  { id: "page-home", group: "PAGES", label: "Home", subtitle: "Halaman utama portofolio", href: "/" },
  { id: "page-about", group: "PAGES", label: "About & Certifications", subtitle: "Profil, UNIKOM (IPK 3.39), Kemendikbud & 8 sertifikat", href: "/about" },
  { id: "page-projects", group: "PAGES", label: "All Projects", subtitle: `Eksplorasi ${VERIFIED_FALLBACK_PROJECTS.length} sistem terverifikasi di GitHub`, href: "/projects" },
  { id: "page-skills", group: "PAGES", label: "Expertise & Skills", subtitle: "Matriks kompetensi AI, Rust, Web & Robotika", href: "/skills" },
  { id: "page-contact", group: "PAGES", label: "Contact", subtitle: "Kirim pesan langsung atau kolaborasi", href: "/contact" },
  { id: "ext-github", group: "CONNECT", label: "GitHub Profile", subtitle: `github.com/${siteConfig.githubUsername}`, href: siteConfig.githubUrl, external: true },
  { id: "ext-linkedin", group: "CONNECT", label: "LinkedIn Profile", subtitle: "linkedin.com/in/taufik-iqballl", href: siteConfig.linkedinUrl, external: true },
  { id: "ext-email", group: "CONNECT", label: "Send Email", subtitle: siteConfig.email, href: `mailto:${siteConfig.email}`, external: true },
];

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo<PaletteItem[]>(() => {
    const projectItems: PaletteItem[] = VERIFIED_FALLBACK_PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: "PROJECTS",
      label: p.displayName,
      subtitle: `${p.language} · ${p.tagline}`,
      href: `/projects/${p.slug}`,
    }));
    return [...STATIC_ITEMS.slice(0, 5), ...projectItems, ...STATIC_ITEMS.slice(5)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const handleSelect = useCallback(
    (item: PaletteItem) => {
      closePalette();
      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(item.href);
      }
    },
    [closePalette, router]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        closePalette();
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, [open, closePalette]);

  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  if (!open) return null;

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center pt-[12vh] px-4 bg-[#080808]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Navigasi cepat portofolio"
      onClick={closePalette}
    >
      <div
        className="w-full max-w-xl rounded-sm border border-white/[0.14] bg-[#121212] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
          <Search className="w-4 h-4 text-[#919191] flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIndex((prev) =>
                  filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
                );
              } else if (e.key === "Enter" && filtered[safeIndex]) {
                e.preventDefault();
                handleSelect(filtered[safeIndex]);
              }
            }}
            placeholder="Cari halaman, proyek, atau tautan..."
            className="w-full bg-transparent text-sm text-[#F5F5F5] placeholder-[#787878] focus:outline-none"
            aria-label="Cari halaman atau proyek"
          />
          <button
            type="button"
            onClick={closePalette}
            className="text-[#919191] hover:text-[#F5F5F5] p-1 cursor-pointer"
            aria-label="Tutup pencarian cepat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto divide-y divide-white/[0.05]">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs font-mono text-[#787878]">
              Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(item)}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isActive ? "bg-[#181818] text-[#F5F5F5]" : "text-[#C5C5C5] hover:bg-[#181818]/60"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-mono uppercase tracking-[0.18em] text-[#787878]">
                        {item.group}
                      </span>
                      <span className="text-sm font-medium truncate">{item.label}</span>
                    </div>
                    <p className="text-xs text-[#919191] truncate mt-0.5">{item.subtitle}</p>
                  </div>
                  {item.external ? (
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#919191] flex-shrink-0" />
                  ) : (
                    <CornerDownLeft className="w-3.5 h-3.5 text-[#787878] flex-shrink-0" />
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 border-t border-white/[0.08] bg-[#080808] flex items-center justify-between text-[10px] font-mono text-[#787878]">
          <span>↑↓ NAVIGASI · ENTER BUKA</span>
          <span>ESC TUTUP</span>
        </div>
      </div>
    </div>
  );
}
