import { Card } from "@/components/ui/Card";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";
import { ExternalLink } from "lucide-react";
import React from "react";

export function CertificationsSection() {
  return (
    <section className="py-20 border-t border-white/[0.08]">
      <SectionHeader
        badge="CERTIFICATIONS"
        title="8 Sertifikasi & lisensi."
        description="Pengakuan resmi dari BNSP, Google for Education, NVIDIA, dan Cisco Networking Academy."
      />

      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {siteConfig.certificates.map((cert, idx) => (
          <StaggerItem key={cert.id} className="h-full">
            <Card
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
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
