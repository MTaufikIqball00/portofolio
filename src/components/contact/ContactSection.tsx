"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Github } from "@/components/ui/GithubIcon";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import React, { useState } from "react";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyGitHub = () => {
    navigator.clipboard.writeText(siteConfig.githubUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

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
    }, 500);
  };

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    formData.subject || "Halo Taufik — Diskusi Portofolio"
  )}&body=${encodeURIComponent(
    `Halo Taufik,\n\nNama: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      <FadeIn immediate>
        <SectionHeader
          badge="Mari Terhubung"
          title="Sapa Saya atau Diskusikan Proyek Anda"
          description="Terbuka untuk kesempatan kerja penuh waktu, kolaborasi pengembangan AI/web, maupun obrolan santai seputar teknologi. Jangan ragu untuk menghubungi saya!"
        />
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {/* Left Column: Friendly Contact Channels */}
        <FadeIn delay={0.05} className="space-y-5 md:col-span-1">
          <Card variant="sage" className="space-y-3 p-5">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
              <h3 className="font-bold text-[var(--text-primary)] text-sm">
                Status Saat Ini
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              Siap bergabung untuk peran AI Engineer, Full-Stack Developer, maupun kolaborasi membangun produk digital berdampak.
            </p>
          </Card>

          {/* Direct Email Card */}
          <Card variant="accent" className="space-y-4 p-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-[var(--text-primary)]">
                  Email Langsung
                </h4>
                <p className="text-xs text-[var(--text-muted)] font-mono truncate">
                  {siteConfig.email}
                </p>
              </div>
            </div>

            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Cara tercepat untuk mengirim undangan wawancara atau proposal kerja sama:
            </p>

            <div className="space-y-2">
              <Button
                href={`mailto:${siteConfig.email}`}
                external
                variant="primary"
                size="sm"
                className="w-full text-xs"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Kirim Email Sekarang</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
              </Button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full py-2 px-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                    <span>Email Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Alamat Email</span>
                  </>
                )}
              </button>
            </div>
          </Card>

          {/* Primary GitHub Card */}
          <Card className="space-y-4 p-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[var(--bg-surface-subtle)] text-[var(--text-primary)] flex items-center justify-center flex-shrink-0">
                <Github className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-[var(--text-primary)]">
                  Profil GitHub
                </h4>
                <p className="text-xs text-[var(--text-muted)] font-mono truncate">
                  @{siteConfig.githubUsername}
                </p>
              </div>
            </div>

            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Lihat repositori publik, dokumentasi kode, dan proyek terbaru saya:
            </p>

            <div className="space-y-2">
              <Button
                href={siteConfig.githubUrl}
                external
                variant="outline"
                size="sm"
                className="w-full text-xs"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Buka GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
              </Button>

              <button
                type="button"
                onClick={handleCopyGitHub}
                className="w-full py-2 px-3 rounded-full border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                    <span>Tautan Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Tautan GitHub</span>
                  </>
                )}
              </button>
            </div>
          </Card>
        </FadeIn>

        {/* Right Column: Friendly Inquiry Form */}
        <FadeIn delay={0.1} className="md:col-span-2">
          <Card className="p-6 sm:p-8 h-full">
            <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] flex items-center justify-center">
                <MessageSquare className="w-4 h-4" />
              </div>
              <span>Kirim Pesan Langsung</span>
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mb-6 leading-relaxed">
              Ceritakan singkat kebutuhan tim, proyek yang ingin dibuat, atau jadwal obrolan Anda di bawah ini.
            </p>

            {formSubmitted ? (
              <div className="py-10 text-center space-y-4 rounded-3xl border border-[#3B6E5C]/25 bg-[var(--accent-secondary-soft)]/50 p-6">
                <CheckCircle2 className="w-11 h-11 text-[var(--accent-secondary)] mx-auto" />
                <h4 className="text-base font-bold text-[var(--text-primary)]">
                  Terima kasih, {formData.name || "rekan"}! Pesan Anda siap dikirim
                </h4>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
                  Klik tombol di bawah untuk langsung meneruskan draf pesan ini melalui aplikasi email Anda ke{" "}
                  <strong className="text-[var(--text-primary)]">{siteConfig.email}</strong>.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Button href={mailtoHref} external variant="primary" size="sm">
                    <Mail className="w-3.5 h-3.5" />
                    <span>Buka di Aplikasi Email</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                  >
                    Tulis Pesan Lain
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[var(--text-primary)]"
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
                      className="w-full px-4 py-2.5 text-sm rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[var(--text-primary)]"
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
                      className="w-full px-4 py-2.5 text-sm rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[var(--text-primary)]"
                  >
                    Topik Diskusi *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="mis. Kolaborasi AI Engineer / Pembuatan Sistem Web"
                    className="w-full px-4 py-2.5 text-sm rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[var(--text-primary)]"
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
                    className="w-full px-4 py-3 text-sm rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] resize-y transition-colors"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? "Menyiapkan..." : "Siapkan Pesan"}</span>
                </Button>
              </form>
            )}
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
