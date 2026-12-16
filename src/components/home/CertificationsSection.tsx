"use client";

import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils/cn";
import { Check, Copy, ExternalLink } from "lucide-react";
import React, { useMemo, useState } from "react";

const ISSUER_FILTERS = ["ALL", "BNSP", "Google", "NVIDIA", "Cisco"] as const;
type IssuerFilter = (typeof ISSUER_FILTERS)[number];

export function CertificationsSection() {
  const [activeIssuer, setActiveIssuer] = useState<IssuerFilter>("ALL");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredCerts = useMemo(() => {
    if (activeIssuer === "ALL") return siteConfig.certificates;
    return siteConfig.certificates.filter((c) => c.issuerCategory === activeIssuer);
  }, [activeIssuer]);

  const handleCopyCredential = (credentialId: string) => {
    navigator.clipboard.writeText(credentialId);
    setCopiedId(credentialId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="py-20 border-t border-white/[0.08]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionHeader
          badge="CERTIFICATIONS"
          title="8 Sertifikasi & lisensi."
          description="Pengakuan resmi dari BNSP, Google for Education, NVIDIA, dan Cisco Networking Academy."
          className="mb-0"
        />

        {/* Issuer Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter penerbit sertifikat">
          {ISSUER_FILTERS.map((issuer) => {
            const isActive = activeIssuer === issuer;
            return (
              <button
                key={issuer}
                type="button"
                onClick={() => setActiveIssuer(issuer)}
                className={cn(
                  "px-3 py-1.5 rounded-sm text-[10px] font-mono uppercase tracking-[0.16em] transition-colors cursor-pointer border",
                  isActive
                    ? "bg-[#C5C5C5] text-[#080808] border-[#C5C5C5]"
                    : "bg-[#121212] text-[#919191] border-white/[0.08] hover:text-[#F5F5F5] hover:border-white/[0.2]"
                )}
              >
                {issuer}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredCerts.map((cert, idx) => (
          <Card
            key={cert.id}
            hoverEffect
            className="p-5 h-full flex flex-col justify-between space-y-3.5"
          >
            <div className="space-y-2">
              <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#919191]">
                {String(idx + 1).padStart(2, "0")} · {cert.issuerCategory}
              </p>
              <h3 className="text-sm font-semibold text-[#F5F5F5] leading-snug line-clamp-2">
                {cert.title}
              </h3>
              <p className="text-xs text-[#919191] leading-relaxed line-clamp-3">
                {cert.description}
              </p>
              {cert.credentialId && (
                <button
                  type="button"
                  onClick={() => handleCopyCredential(cert.credentialId!)}
                  className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#787878] hover:text-[#C5C5C5] transition-colors cursor-pointer pt-1"
                  title="Salin ID Kredensial"
                >
                  {copiedId === cert.credentialId ? (
                    <>
                      <Check className="w-3 h-3 text-[#86C5B1]" />
                      <span className="text-[#86C5B1]">ID COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span className="truncate max-w-[160px]">ID: {cert.credentialId}</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-[10px] font-mono gap-2">
              <span className="uppercase tracking-[0.14em] text-[#C5C5C5]">
                {cert.status || cert.issuerCategory}
              </span>
              {cert.verificationUrl ? (
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 uppercase tracking-[0.14em] text-[#919191] hover:text-[#F5F5F5] transition-colors"
                >
                  <span>VERIFY</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span className="text-[#787878]">{cert.issueDate}</span>
              )}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
