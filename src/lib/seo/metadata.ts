import { siteConfig } from "@/config/site";
import { Project } from "@/types/project";
import { Metadata } from "next";

interface GenerateMetadataProps {
  title?: string;
  description?: string;
  path?: string;
}

export function constructMetadata({
  title,
  description,
  path = "",
}: GenerateMetadataProps = {}): Metadata {
  const pageTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} — ${siteConfig.positioning}`;

  const pageDescription =
    description ||
    `${siteConfig.heroSubtext} Portofolio rekayasa perangkat lunak berbasis repositori GitHub nyata.`;

  const canonicalUrl = `${siteConfig.url}${path}`;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      siteName: `${siteConfig.fullName} Portfolio`,
      images: [
        {
          url: siteConfig.avatarUrl,
          width: 400,
          height: 400,
          alt: `${siteConfig.fullName} GitHub Profile`,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary",
      title: pageTitle,
      description: pageDescription,
      images: [siteConfig.avatarUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function generatePersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.fullName,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    image: siteConfig.avatarUrl,
    sameAs: [siteConfig.githubUrl, siteConfig.linkedinUrl],
    jobTitle: siteConfig.positioning,
    description: siteConfig.heroSubtext,
    email: siteConfig.email,
    knowsAbout: [
      "Artificial Intelligence",
      "Enterprise RAG",
      "GraphRAG",
      "Model Context Protocol (MCP)",
      "Explainable AI (Grad-CAM & TreeSHAP)",
      "Rust (Axum, Tokio, SQLx)",
      "Smart Contract Security Auditing (Solidity & Anchor)",
      "Next.js & TypeScript",
      "Autonomous Robotics (ROS 2 & PX4)",
      "iOS & DJI Mobile SDK Telemetry",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: siteConfig.education.institution,
      alternateName: siteConfig.education.institutionShort,
    },
    worksFor: {
      "@type": "Organization",
      name: siteConfig.experience[0].company,
      alternateName: siteConfig.experience[0].companyFull,
    },
    hasCredential: siteConfig.certificates.map((cert) => ({
      "@type": "EducationalOccupationalCredential",
      name: cert.title,
      credentialCategory: cert.status,
      recognizedBy: {
        "@type": "Organization",
        name: cert.issuer,
      },
    })),
  };
}

export function generateProjectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.displayName,
    description: project.description,
    codeRepository: project.htmlUrl,
    programmingLanguage: project.language,
    url: `${siteConfig.url}/projects/${project.slug}`,
    ...(project.homepageUrl ? { sameAs: project.homepageUrl } : {}),
    author: {
      "@type": "Person",
      name: siteConfig.fullName,
      url: siteConfig.url,
    },
    keywords: project.topics.join(", "),
    dateModified: project.updatedAt,
  };
}
