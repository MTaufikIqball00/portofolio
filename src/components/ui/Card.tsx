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
      "bg-gradient-to-br from-[#FFFDF9] to-[#FDF2EC] dark:from-[#261E1A] dark:to-[#211B18] border-[#C85A32]/20 dark:border-[#E8835E]/25 shadow-[var(--shadow-soft)]",
    sage:
      "bg-gradient-to-br from-[#FFFDF9] to-[#EFF5F2] dark:from-[#1B2420] dark:to-[#1F1D1A] border-[#3B6E5C]/20 dark:border-[#74B39B]/25 shadow-[var(--shadow-soft)]",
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
