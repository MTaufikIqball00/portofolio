import { ProjectList } from "@/components/projects/ProjectList";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getPinnedProjects } from "@/lib/github/client";
import { constructMetadata } from "@/lib/seo/metadata";
import { Metadata } from "next";
import React, { Suspense } from "react";

export const metadata: Metadata = constructMetadata({
  title: "Work — Flagship Projects",
  description:
    "Katalog 14 proyek rekayasa perangkat lunak, AI & keamanan terverifikasi karya M Taufik Iqbal: AEGISCHAIN, OmniToken, Enterprise RAG, Dynamic Credit Risk XAI, OmniMed, Drone Otonom, hingga LMS Kemendikbud.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const { projects, source } = await getPinnedProjects();

  return (
    <div className="pt-14 pb-24 space-y-10">
      <SectionHeader
        badge="PORTFOLIO · WORK"
        title="All selected projects."
        description={`${projects.length} karya terverifikasi di GitHub yang mencakup sistem AI berbasis bukti, backend Rust, keamanan smart contract, robotika otonom, dan aplikasi web enterprise.`}
      />

      <Suspense fallback={null}>
        <ProjectList initialProjects={projects} source={source} />
      </Suspense>
    </div>
  );
}
