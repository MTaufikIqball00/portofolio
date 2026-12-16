"use client";

import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

interface ProjectImageLightboxProps {
  src: string;
  alt: string;
  caption?: string;
}

export function ProjectImageLightbox({ src, alt, caption }: ProjectImageLightboxProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <figure className="rounded-sm border border-white/[0.08] bg-[#121212] overflow-hidden group">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="block relative aspect-[16/9] w-full bg-[#181818] cursor-zoom-in focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F5F5]"
          aria-label={`Perbesar gambar ${alt}`}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
            priority
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#080808]/85 border border-white/[0.14] text-[10px] font-mono uppercase tracking-[0.16em] text-[#C5C5C5] group-hover:text-[#F5F5F5] transition-colors">
            <Maximize2 className="w-3 h-3" />
            <span>INSPECT FULLSCREEN</span>
          </span>
        </button>
        {caption && (
          <figcaption className="px-4 py-2.5 border-t border-white/[0.08] text-[11px] font-mono text-[#919191]">
            {caption}
          </figcaption>
        )}
      </figure>

      {open && (
        <div
          className="fixed inset-0 z-[80] bg-[#080808]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
        >
          <div className="w-full max-w-6xl flex items-center justify-between gap-4 pb-4">
            <p className="text-xs font-mono text-[#C5C5C5] truncate">{caption || alt}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-white/[0.16] bg-[#121212] text-[11px] font-mono uppercase tracking-[0.16em] text-[#F5F5F5] hover:border-[#C5C5C5] cursor-pointer"
              aria-label="Tutup pratinjau layar penuh"
            >
              <X className="w-3.5 h-3.5" />
              <span>CLOSE</span>
            </button>
          </div>
          <div
            className="relative w-full max-w-6xl h-[78vh] rounded-sm border border-white/[0.12] bg-[#121212] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}
