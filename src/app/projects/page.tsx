import { ProjectList } from "@/components/projects/ProjectList";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getPinnedProjects } from "@/lib/github/client";
import { constructMetadata } from "@/lib/seo/metadata";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "Work — 10 Selected Projects",
  description:
    "Katalog 10 proyek rekayasa perangkat lunak & AI nyata karya M Taufik Iqbal: Enterprise RAG, Text-to-SQL, Financial Reconciliation, OmniMed, Drone Otonom, hingga LMS Kemendikbud.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const { projects, source } = await getPinnedProjects();

  return (
    <div className="pt-14 pb-24 space-y-10">
      <SectionHeader
        badge="PORTFOLIO · WORK"
        title="All selected projects."
        description="Sepuluh karya terverifikasi di GitHub yang mencakup sistem AI berbasis bukti, backend Rust, robotika otonom, dan aplikasi web enterprise."
      />

      <ProjectList initialProjects={projects} source={source} />
    </div>
  );
}
