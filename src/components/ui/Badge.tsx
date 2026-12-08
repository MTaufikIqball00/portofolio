import { cn } from "@/lib/utils/cn";
import React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "accent" | "success" | "sage" | "warm" | "muted";
  dotColor?: string;
}

export function Badge({
  className,
  variant = "default",
  dotColor,
  children,
  ...props
}: BadgeProps) {
  const baseClasses =
    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium tracking-tight transition-colors";

  const variants = {
    default:
      "bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]",
    outline:
      "bg-transparent text-[var(--text-secondary)] border border-[var(--border-strong)]",
    accent:
      "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] border border-[#C85A32]/20 dark:border-[#E8835E]/25",
    success:
      "bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] border border-[#3B6E5C]/20 dark:border-[#74B39B]/25",
    sage:
      "bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] border border-[#3B6E5C]/20 dark:border-[#74B39B]/25",
    warm:
      "bg-[var(--accent-warm-soft)] text-[var(--accent-warm)] border border-[#B8751E]/20 dark:border-[#E5A952]/25",
    muted:
      "bg-[var(--bg-surface-subtle)]/70 text-[var(--text-muted)] border border-transparent",
  };

  return (
    <span className={cn(baseClasses, variants[variant], className)} {...props}>
      {dotColor && (
        <span
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{ backgroundColor: dotColor }}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
