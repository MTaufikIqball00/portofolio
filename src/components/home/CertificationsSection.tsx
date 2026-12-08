import { Card } from "@/components/ui/Card";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";
import { Award, Cpu, ExternalLink, ShieldCheck, Sparkles } from "lucide-react";
import React from "react";

export function CertificationsSection() {
  return (
    <section className="py-16 border-t border-[var(--border-subtle)]">
      <SectionHeader
        badge="Sertifikasi Resmi"
        title="8 Kredensial & Lisensi Kompetensi"
        description="Pengakuan resmi dari Badan Nasional Sertifikasi Profesi (BNSP), Google for Education, NVIDIA, dan Cisco Networking Academy."
      />

      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {siteConfig.certificates.map((cert) => {
          const isBnsp = cert.issuerCategory === "BNSP";
          const isGoogle = cert.issuerCategory === "Google";
          const isNvidia = cert.issuerCategory === "NVIDIA";

          const IconComponent = isBnsp
            ? Award
            : isGoogle
            ? Sparkles
            : isNvidia
            ? Cpu
            : ShieldCheck;

          const accentColorClass = isBnsp
            ? "bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]"
            : isGoogle
            ? "bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]"
            : isNvidia
            ? "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]"
            : "bg-[var(--bg-surface-subtle)] text-[var(--text-primary)]";

          return (
            <StaggerItem key={cert.id} className="h-full">
              <Card
                variant={isBnsp ? "sage" : "default"}
                hoverEffect
                className="p-5 h-full flex flex-col justify-between space-y-3.5"
              >
                <div className="space-y-3">
                  {/* Header row: Icon + Title */}
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${accentColorClass}`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-[var(--text-primary)] leading-snug line-clamp-2">
                        {cert.title}
                      </h3>
                      <p className="text-[11px] font-medium text-[var(--text-muted)] mt-0.5 truncate">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                    {cert.description}
                  </p>
                </div>

                {/* Bottom Footer Row */}
                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)] text-[10px] font-medium">
                    {cert.status || cert.issuerCategory}
                  </span>

                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-primary)] hover:underline transition-colors"
                    >
                      <span>Verifikasi</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-[var(--text-muted)]">
                      {cert.issueDate}
                    </span>
                  )}
                </div>
              </Card>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </section>
  );
}
