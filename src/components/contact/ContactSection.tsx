"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import React, { useState } from "react";

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setFormSubmitted(true);
    }, 400);
  };

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    formData.subject || "Halo Taufik — Diskusi Portofolio"
  )}&body=${encodeURIComponent(
    `Halo Taufik,\n\nNama: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-24">
      <FadeIn immediate>
        <SectionHeader
          badge="PORTFOLIO · CONTACT"
          title="Start a conversation."
          description="Terbuka untuk kesempatan kerja penuh waktu, kolaborasi pengembangan AI/web, maupun diskusi teknis. Hubungi saya langsung melalui kanal di bawah ini."
        />
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Column: Direct Channels */}
        <FadeIn delay={0.05} className="md:col-span-5 space-y-4">
          <Card className="p-6 space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#919191]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#86C5B1]" />
              <span>AVAILABLE FOR SELECT PROJECTS</span>
            </div>
            <p className="text-sm text-[#919191] leading-relaxed">
              Siap bergabung untuk peran AI Engineer, Full-Stack Developer, atau membangun sistem perangkat lunak berdampak.
            </p>
          </Card>

          <Card className="p-6 divide-y divide-white/[0.08]">
            {/* Email */}
            <div className="pb-5 space-y-2">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#787878]">
                01 · EMAIL
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm font-medium text-[#F5F5F5] hover:text-[#C5C5C5] transition-colors inline-flex items-center gap-1.5 break-all"
              >
                <span>{siteConfig.email}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#919191] flex-shrink-0" />
              </a>
              <div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#919191] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-[#86C5B1]" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="py-5 space-y-2">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#787878]">
                02 · LINKEDIN
              </p>
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#F5F5F5] hover:text-[#C5C5C5] transition-colors inline-flex items-center gap-1.5"
              >
                <span>linkedin.com/in/taufik-iqballl</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#919191] flex-shrink-0" />
              </a>
            </div>

            {/* GitHub */}
            <div className="pt-5 space-y-2">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#787878]">
                03 · GITHUB
              </p>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#F5F5F5] hover:text-[#C5C5C5] transition-colors inline-flex items-center gap-1.5"
              >
                <span>github.com/{siteConfig.githubUsername}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#919191] flex-shrink-0" />
              </a>
            </div>
          </Card>
        </FadeIn>

        {/* Right Column: Minimalist Message Form */}
        <FadeIn delay={0.08} className="md:col-span-7">
          <Card className="p-6 sm:p-8 h-full">
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#919191] mb-2">
              DIRECT MESSAGE
            </p>
            <h2 className="text-xl font-semibold text-[#F5F5F5] mb-2">
              Kirim pesan langsung.
            </h2>
            <p className="text-sm text-[#919191] mb-6 leading-relaxed">
              Ceritakan singkat kebutuhan tim, proyek, atau jadwal obrolan Anda di bawah ini.
            </p>

            {formSubmitted ? (
              <div className="py-10 px-6 rounded-sm border border-white/[0.12] bg-[#181818] text-center space-y-4">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#86C5B1]">
                  MESSAGE READY
                </p>
                <h3 className="text-base font-semibold text-[#F5F5F5]">
                  Terima kasih, {formData.name || "rekan"}! Pesan Anda siap dikirim.
                </h3>
                <p className="text-xs sm:text-sm text-[#919191] max-w-md mx-auto leading-relaxed">
                  Lanjutkan pengiriman melalui aplikasi email Anda ke{" "}
                  <strong className="text-[#F5F5F5]">{siteConfig.email}</strong>.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Button href={mailtoHref} external variant="primary" size="sm">
                    <Mail className="w-3.5 h-3.5" />
                    <span>OPEN EMAIL APP</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                  >
                    NEW MESSAGE
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#919191]"
                    >
                      Nama Lengkap *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="mis. Andi Pratama"
                      className="w-full px-3.5 py-2.5 text-sm rounded-sm border border-white/[0.10] bg-[#080808] text-[#F5F5F5] placeholder-[#787878] focus:outline-none focus:border-[#C5C5C5] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#919191]"
                    >
                      Alamat Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="nama@perusahaan.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-sm border border-white/[0.10] bg-[#080808] text-[#F5F5F5] placeholder-[#787878] focus:outline-none focus:border-[#C5C5C5] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#919191]"
                  >
                    Topik Diskusi *
                  </label>
                  <div className="flex flex-wrap gap-1.5 pb-1">
                    {[
                      "Peluang Kerja Full-Time",
                      "Kolaborasi AI / RAG",
                      "Backend Rust & Systems",
                      "Pengembangan Web Next.js",
                    ].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setFormData({ ...formData, subject: preset })}
                        className="px-2.5 py-1 rounded-sm border border-white/[0.08] bg-[#181818] text-[10px] font-mono text-[#919191] hover:text-[#F5F5F5] hover:border-white/[0.22] transition-colors cursor-pointer"
                      >
                        + {preset}
                      </button>
                    ))}
                  </div>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="mis. Kolaborasi AI Engineer / Pembuatan Sistem Web"
                    className="w-full px-3.5 py-2.5 text-sm rounded-sm border border-white/[0.10] bg-[#080808] text-[#F5F5F5] placeholder-[#787878] focus:outline-none focus:border-[#C5C5C5] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#919191]"
                  >
                    Pesan *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Ceritakan singkat kebutuhan atau hal yang ingin kita diskusikan..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-sm border border-white/[0.10] bg-[#080808] text-[#F5F5F5] placeholder-[#787878] focus:outline-none focus:border-[#C5C5C5] resize-y transition-colors"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{loading ? "PREPARING..." : "PREPARE MESSAGE"}</span>
                </Button>
              </form>
            )}
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
