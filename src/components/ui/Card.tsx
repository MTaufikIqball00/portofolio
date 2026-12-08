import { cn } from "@/lib/utils/cn";
import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  variant?: "default" | "subtle" | "accent" | "sage";
}

export function Card({
  className,
  hoverEffect = false,
  variant = "default",
  children,
  ...props
}: CardProps) {
  const variants = {
    default:
      "bg-[var(--bg-surface)] border-[var(--border-subtle)] shadow-[var(--shadow-soft)]",
    subtle:
      "bg-[var(--bg-surface-subtle)] border-[var(--border-subtle)]",
    accent:
      "bg-gradient-to-br from-[#171A23] via-[#12151C] to-[#0E1015] border-[#E2E7EF]/16 shadow-[var(--shadow-soft)]",
    sage:
      "bg-gradient-to-br from-[#121918] via-[#111518] to-[#0E1015] border-[#86C5B1]/20 shadow-[var(--shadow-soft)]",
  };

  return (
    <div
      className={cn(
        "rounded-2xl sm:rounded-3xl border p-6 transition-all duration-300",
        variants[variant],
        hoverEffect &&
          "hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-hover)] hover:-translate-y-0.5",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
