import { cn } from "@/lib/utils/cn";
import Link from "next/link";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  href,
  external,
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium tracking-[0.08em] uppercase rounded-sm transition-all duration-200 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F5F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] disabled:opacity-50 disabled:pointer-events-none select-none";

  const sizeClasses = {
    sm: "text-[11px] px-4 py-2 gap-2",
    md: "text-xs px-5 py-3 gap-2.5",
    lg: "text-xs px-6 py-3.5 gap-2.5",
  };

  const variantClasses = {
    primary:
      "bg-[#C5C5C5] text-[#080808] hover:bg-[#F5F5F5] border border-[#C5C5C5] hover:border-[#F5F5F5]",
    secondary:
      "bg-[#181818] text-[#F5F5F5] hover:bg-[#222222] border border-white/[0.10]",
    outline:
      "bg-transparent text-[#F5F5F5] hover:bg-[#121212] border border-white/[0.16] hover:border-white/[0.35]",
    ghost:
      "bg-transparent text-[#919191] hover:text-[#F5F5F5] hover:bg-white/[0.04]",
  };

  const combinedClass = cn(
    baseClasses,
    sizeClasses[size],
    variantClasses[variant],
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClass}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClass}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClass} {...props}>
      {children}
    </button>
  );
}
