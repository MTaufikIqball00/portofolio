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
    default: "bg-[#121212] border-white/[0.08]",
    subtle: "bg-[#181818] border-white/[0.08]",
    accent: "bg-[#121212] border-white/[0.12]",
    sage: "bg-[#121212] border-white/[0.12]",
  };

  return (
    <div
      className={cn(
        "rounded-sm border p-6 transition-colors duration-200",
        variants[variant],
        hoverEffect && "hover:border-white/[0.22] hover:bg-[#151515]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
