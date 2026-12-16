import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import { getProjectBySlug } from "@/lib/github/client";
import { VERIFIED_FALLBACK_PROJECTS } from "@/lib/github/fallback-data";
import { constructMetadata, generateProjectJsonLd } from "@/lib/seo/metadata";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return VERIFIED_FALLBACK_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return constructMetadata({
      title: "Project Not Found",
      description: "The requested project could not be found.",
    });
  }

  return constructMetadata({
    title: project.displayName,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = VERIFIED_FALLBACK_PROJECTS.findIndex(
    (p) => p.slug.toLowerCase() === project.slug.toLowerCase()
  );
  const prevRaw =
    currentIndex > 0 ? VERIFIED_FALLBACK_PROJECTS[currentIndex - 1] : null;
  const nextRaw =
    currentIndex >= 0 && currentIndex < VERIFIED_FALLBACK_PROJECTS.length - 1
      ? VERIFIED_FALLBACK_PROJECTS[currentIndex + 1]
      : null;

  const projectJsonLd = generateProjectJsonLd(project);

  return (
    <div className="pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <ProjectDetailView
        project={project}
        previousProject={
          prevRaw
            ? {
                slug: prevRaw.slug,
                displayName: prevRaw.displayName,
                language: prevRaw.language,
              }
            : null
        }
        nextProject={
          nextRaw
            ? {
                slug: nextRaw.slug,
                displayName: nextRaw.displayName,
                language: nextRaw.language,
              }
            : null
        }
      />
    </div>
  );
}
