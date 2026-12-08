import { ProjectList } from "@/components/projects/ProjectList";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getPinnedProjects } from "@/lib/github/client";
import { constructMetadata } from "@/lib/seo/metadata";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "Katalog Proyek Pilihan",
  description:
    "Jelajahi 10 proyek rekayasa perangkat lunak & AI nyata karya M Taufik Iqbal: Enterprise RAG, Text-to-SQL, Financial Reconciliation, OmniMed, Drone Otonom, hingga LMS Kemendikbud.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const { projects, source } = await getPinnedProjects();

  return (
    <div className="pt-10 pb-20 space-y-8">
      <SectionHeader
        badge="Karya Terverifikasi"
        title="Proyek & Solusi yang Pernah Saya Bangun"
        description="Setiap kartu merangkum masalah yang ingin diselesaikan, peran saya, teknologi yang dipakai, serta tautan langsung ke demo atau kode sumbernya di GitHub."
      />

      <ProjectList initialProjects={projects} source={source} />
    </div>
  );
}
