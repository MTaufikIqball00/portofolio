import { cn } from "@/lib/utils/cn";
import React from "react";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-sm bg-[#181818]", className)}
      {...props}
    />
  );
}

export function ProjectCardSkeleton() {
  return (
    <div className="rounded-sm border border-white/[0.08] bg-[#121212] overflow-hidden flex flex-col justify-between h-full">
      <Skeleton className="h-44 w-full rounded-none" />
      <div className="p-6 space-y-3">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    </div>
  );
}
