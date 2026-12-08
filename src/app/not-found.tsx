import { Button } from "@/components/ui/Button";
import { ArrowLeft, Home } from "lucide-react";
import React from "react";

export default function NotFound() {
  return (
    <div className="py-24 text-center space-y-6 max-w-md mx-auto">
      <div className="w-20 h-20 rounded-3xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] font-extrabold text-3xl flex items-center justify-center mx-auto border border-[#E2E7EF]/20">
        404
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          Maaf, halaman atau proyek yang Anda tuju sepertinya sudah berpindah atau tidak tersedia.
        </p>
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <Button href="/" variant="primary" size="md">
          <Home className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </Button>
        <Button href="/projects" variant="outline" size="md">
          <ArrowLeft className="w-4 h-4" />
          <span>Lihat Semua Proyek</span>
        </Button>
      </div>
    </div>
  );
}
