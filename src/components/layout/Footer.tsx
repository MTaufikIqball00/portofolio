import { Github } from "@/components/ui/GithubIcon";
import { siteConfig } from "@/config/site";
import { Heart, Mail } from "lucide-react";
import Link from "next/link";
import React from "react";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/55 py-12 sm:py-14 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Identity column */}
          <div className="sm:col-span-2 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[var(--accent-primary)] text-white dark:text-[#171412] flex items-center justify-center font-bold text-[11px]">
                MT
              </span>
              <span className="font-bold text-[var(--text-primary)] text-base">
                {siteConfig.fullName}
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] max-w-md leading-relaxed">
              Terima kasih sudah berkunjung! Saya terbuka untuk berdiskusi seputar kolaborasi pengembangan AI, aplikasi web modern, maupun peluang kerja baru.
            </p>

            {/* Social & Contact Icons (Icon-only for Gmail & GitHub) */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="w-10 h-10 rounded-full border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] flex items-center justify-center shadow-xs transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                title={`Kirim Email (${siteConfig.email})`}
                aria-label={`Kirim Email ke ${siteConfig.email}`}
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] flex items-center justify-center shadow-xs transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                title={`Profil GitHub (@${siteConfig.githubUsername})`}
                aria-label={`Profil GitHub @${siteConfig.githubUsername}`}
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Shortcuts */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3.5">
              Jelajahi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas of Craft */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3.5">
              Fokus Karya
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>Enterprise RAG &amp; Text-to-SQL</li>
              <li>Sistem Backend Rust</li>
              <li>Aplikasi Web &amp; LMS</li>
              <li>Robotika Drone Otonom</li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--text-muted)] gap-3 text-center sm:text-left">
          <p>© {currentYear} {siteConfig.fullName}. Dibuat dengan hangat di Bandung.</p>
          <p className="inline-flex items-center gap-1.5 font-medium">
            <span>Dirancang ramah manusia</span>
            <Heart className="w-3.5 h-3.5 text-[var(--accent-primary)] fill-[var(--accent-primary)]" aria-hidden="true" />
            <span>Next.js &amp; Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
