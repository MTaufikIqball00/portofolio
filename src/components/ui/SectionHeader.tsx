import { cn } from "@/lib/utils/cn";
import React from "react";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-10",
        align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-3xl",
        className
      )}
    >
      {badge && (
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#919191] mb-3">
          {badge}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#F5F5F5] leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm sm:text-base text-[#919191] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
