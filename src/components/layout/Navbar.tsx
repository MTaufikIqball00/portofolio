"use client";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils/cn";
import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);

  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMobileMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-[#080808]/92 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Left: Monogram TI. + brief sub-label */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F5F5] rounded-sm py-1"
        >
          <span className="text-lg font-bold tracking-[-0.04em] text-[#F5F5F5] group-hover:text-[#C5C5C5] transition-colors">
            {siteConfig.monogram}
          </span>
          <span className="h-3.5 w-px bg-white/[0.14]" aria-hidden="true" />
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#919191] whitespace-nowrap">
            {siteConfig.positioning}
          </span>
        </Link>

        {/* Right: Uppercase Nav Links + Status Indicator */}
        <div className="hidden md:flex items-center gap-7">
          <nav
            className="flex items-center gap-6"
            aria-label="Main Navigation"
          >
            {siteConfig.nav.map((item) => {
              const isActive = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative text-[11px] font-medium uppercase tracking-[0.18em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F5F5] rounded-sm py-1",
                    isActive
                      ? "text-[#F5F5F5] after:content-[''] after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-px after:bg-[#C5C5C5]"
                      : "text-[#919191] hover:text-[#F5F5F5]"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-sm border border-white/[0.10] bg-[#121212] text-[10px] font-mono uppercase tracking-[0.14em] text-[#919191] hover:text-[#F5F5F5] hover:border-white/[0.25] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F5F5]"
            aria-label="Buka pencarian cepat (Ctrl+K)"
            title="Cari cepat (Ctrl+K)"
          >
            <Search className="w-3 h-3" />
            <span className="hidden xl:inline">SEARCH</span>
            <kbd className="text-[9px] text-[#787878] border border-white/[0.10] px-1 py-0.2 rounded-sm">
              ⌘K
            </kbd>
          </button>

          {siteConfig.hireable && (
            <>
              <span
                className="hidden lg:inline-block h-3.5 w-px bg-white/[0.12]"
                aria-hidden="true"
              />
              <span className="hidden lg:inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#919191]">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#86C5B1]"
                  aria-hidden="true"
                />
                <span>AVAILABLE FOR SELECT PROJECTS</span>
              </span>
            </>
          )}
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-white/[0.12] bg-[#121212] text-[#F5F5F5] hover:border-white/[0.25] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F5F5]"
          aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="w-4 h-4" />
          ) : (
            <Menu className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/[0.08] bg-[#080808] px-5 pt-4 pb-6 space-y-5">
          <nav className="flex flex-col divide-y divide-white/[0.06]" aria-label="Mobile Navigation">
            {siteConfig.nav.map((item) => {
              const isActive = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "py-3.5 text-xs font-medium uppercase tracking-[0.2em] transition-colors",
                    isActive
                      ? "text-[#F5F5F5]"
                      : "text-[#919191] hover:text-[#F5F5F5]"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              window.dispatchEvent(new Event("open-command-palette"));
            }}
            className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-sm border border-white/[0.10] bg-[#121212] text-[11px] font-mono uppercase tracking-[0.14em] text-[#C5C5C5] hover:text-[#F5F5F5] hover:border-white/[0.25] transition-colors cursor-pointer"
            aria-label="Buka pencarian cepat"
          >
            <span className="inline-flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-[#919191]" />
              <span>QUICK SEARCH</span>
            </span>
            <kbd className="text-[10px] text-[#787878]">⌘K</kbd>
          </button>

          {siteConfig.hireable && (
            <div className="pt-3 border-t border-white/[0.08] flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#919191]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#86C5B1]" aria-hidden="true" />
              <span>AVAILABLE FOR SELECT PROJECTS</span>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
