import { SkillsGrid } from "@/components/skills/SkillsGrid";
import { constructMetadata } from "@/lib/seo/metadata";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "Keahlian & Teknologi",
  description:
    "Jelajahi keahlian M Taufik Iqbal yang terhubung langsung dengan 10 proyek nyata di GitHub: Enterprise RAG, Text-to-SQL, Rust Axum, PostgreSQL, ROS 2, dan Next.js.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div className="pt-10">
      <SkillsGrid />
    </div>
  );
}
