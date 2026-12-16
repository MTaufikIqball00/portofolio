"use client";

import { ArrowUp } from "lucide-react";
import React, { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Kembali ke atas halaman"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center justify-center w-10 h-10 rounded-sm border border-white/[0.14] bg-[#121212]/90 backdrop-blur-md text-[#C5C5C5] hover:text-[#F5F5F5] hover:border-[#C5C5C5] transition-colors cursor-pointer print:hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F5F5]"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
