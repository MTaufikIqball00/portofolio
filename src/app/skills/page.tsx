import { SkillsGrid } from "@/components/skills/SkillsGrid";
import { VERIFIED_FALLBACK_PROJECTS } from "@/lib/github/fallback-data";
import { constructMetadata } from "@/lib/seo/metadata";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "Keahlian & Teknologi",
  description:
    `Jelajahi keahlian M Taufik Iqbal yang terhubung langsung dengan ${VERIFIED_FALLBACK_PROJECTS.length} proyek nyata di GitHub: Enterprise RAG, Text-to-SQL, Rust Axum, PostgreSQL, ROS 2, dan Next.js.`,
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div className="pt-10">
      <SkillsGrid />
    </div>
  );
}
