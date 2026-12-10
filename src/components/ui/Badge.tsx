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
    "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm text-[11px] font-medium tracking-wide transition-colors";

  const variants = {
    default: "bg-[#181818] text-[#C5C5C5] border border-white/[0.08]",
    outline: "bg-transparent text-[#919191] border border-white/[0.12]",
    accent: "bg-white/[0.06] text-[#F5F5F5] border border-white/[0.14]",
    success: "bg-[#181818] text-[#C5C5C5] border border-white/[0.12]",
    sage: "bg-[#181818] text-[#C5C5C5] border border-white/[0.12]",
    warm: "bg-[#181818] text-[#C5C5C5] border border-white/[0.12]",
    muted: "bg-transparent text-[#919191] border border-transparent",
  };

  return (
    <span className={cn(baseClasses, variants[variant], className)} {...props}>
      {dotColor && (
        <span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: dotColor }}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
