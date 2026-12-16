import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";
import React from "react";

export default function NotFound() {
  return (
    <div className="py-28 text-center space-y-6 max-w-md mx-auto">
      <p className="text-xs font-mono uppercase tracking-[0.24em] text-[#919191]">
        ERROR · 404
      </p>

      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-[#F5F5F5]">
          Page not found.
        </h1>
        <p className="text-sm text-[#919191] leading-relaxed">
          Maaf, halaman atau proyek yang Anda tuju tidak ditemukan atau telah dipindahkan.
        </p>
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <Button href="/" variant="primary" size="sm">
          <span>BACK TO HOME</span>
        </Button>
        <Button href="/projects" variant="outline" size="sm">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>VIEW WORK</span>
        </Button>
      </div>

      <p className="text-[11px] font-mono text-[#787878] pt-2">
        Atau tekan <kbd className="px-1.5 py-0.5 rounded-sm border border-white/[0.12] bg-[#121212] text-[#C5C5C5] text-[10px]">Ctrl K</kbd> untuk mencari halaman atau proyek.
      </p>
    </div>
  );
}
