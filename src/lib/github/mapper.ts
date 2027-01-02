import { GitHubGraphQLRepoNode, GitHubRestRepo } from "@/types/github";
import { Project, ProjectCategory } from "@/types/project";
import { VERIFIED_FALLBACK_PROJECTS } from "./fallback-data";

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Rust: "#dea584",
  Swift: "#F05138",
  Go: "#00ADD8",
  Solidity: "#363636",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

export function getLanguageColor(language: string | null): string {
  if (!language) return "#64748b";
  return LANGUAGE_COLORS[language] || "#64748b";
}

export function inferCategory(name: string, language: string | null, topics: string[]): ProjectCategory {
  const lowerName = name.toLowerCase();
  const allTerms = [lowerName, language?.toLowerCase() || "", ...topics.map((t) => t.toLowerCase())].join(" ");

  if (
    allTerms.includes("drone") ||
    allTerms.includes("dronestack") ||
    allTerms.includes("dji") ||
    allTerms.includes("rosbridge") ||
    allTerms.includes("ros") ||
    allTerms.includes("gazebo") ||
    allTerms.includes("px4")
  ) {
    return "Autonomous Systems & Robotics";
  }
  if (
    allTerms.includes("graphrag") ||
    allTerms.includes("enterprise-rag") ||
    allTerms.includes("text-to-sql") ||
    allTerms.includes("credit-risk") ||
    allTerms.includes("explainable-ai") ||
    allTerms.includes("shap") ||
    allTerms.includes("rag") ||
    allTerms.includes("llm") ||
    allTerms.includes("evaluasi") ||
    allTerms.includes("trulens") ||
    allTerms.includes("machine-learning")
  ) {
    return "AI & LLMOps";
  }
  if (
    allTerms.includes("aeghis") ||
    allTerms.includes("aegis") ||
    allTerms.includes("smart-contract") ||
    allTerms.includes("sarif") ||
    allTerms.includes("omnitoken") ||
    allTerms.includes("token-optimization") ||
    allTerms.includes("reconciliation") ||
    allTerms.includes("billing") ||
    allTerms.includes("rust") ||
    allTerms.includes("axum") ||
    allTerms.includes("high-performance")
  ) {
    return "High-Performance Systems";
  }
  if (
    allTerms.includes("medchain") ||
    allTerms.includes("blockchain") ||
    allTerms.includes("lms") ||
    allTerms.includes("health") ||
    allTerms.includes("ehr")
  ) {
    return "Enterprise Web & Healthcare";
  }

  return "AI & LLMOps";
}

export function mapGraphQLNodeToProject(node: GitHubGraphQLRepoNode): Project | null {
  if (node.isPrivate) return null;

  const fallback = VERIFIED_FALLBACK_PROJECTS.find(
    (p) => p.name.toLowerCase() === node.name.toLowerCase()
  );

  const topics =
    node.repositoryTopics?.nodes.length && node.repositoryTopics.nodes.length > 0
      ? node.repositoryTopics.nodes.map((n) => n.topic.name)
      : fallback?.topics || [];
  const language = node.primaryLanguage?.name || fallback?.language || "TypeScript";
  const languageColor = node.primaryLanguage?.color || getLanguageColor(language);

  return {
    slug: node.name.toLowerCase(),
    name: node.name,
    displayName: fallback?.displayName || node.name,
    tagline: fallback?.tagline || node.description || "Proyek rekayasa perangkat lunak open-source",
    summary:
      fallback?.summary ||
      fallback?.description ||
      node.description ||
      "Sistem perangkat lunak yang dirancang untuk memecahkan tantangan nyata secara andal.",
    description:
      fallback?.description ||
      node.description ||
      "Proyek perangkat lunak terverifikasi di repositori GitHub.",
    role:
      fallback?.role ||
      "Full-Stack & Systems Engineer — merancang arsitektur, implementasi inti, dan pengujian.",
    impact:
      fallback?.impact ||
      "Tersedia secara terbuka di GitHub dengan struktur kode modular dan dokumentasi teknis lengkap.",
    htmlUrl: node.url,
    homepageUrl:
      (node.homepageUrl && node.homepageUrl.trim().length > 0
        ? node.homepageUrl
        : fallback?.homepageUrl) || null,
    previewImage: fallback?.previewImage ?? null,
    previewImageAlt: fallback?.previewImageAlt,
    language,
    languageColor,
    stars: node.stargazerCount ?? fallback?.stars ?? 0,
    forks: node.forkCount ?? fallback?.forks ?? 0,
    updatedAt: node.pushedAt || node.updatedAt,
    createdAt: node.createdAt || fallback?.createdAt || new Date().toISOString(),
    topics,
    isArchived: node.isArchived ?? false,
    isPinned: true,
    category: fallback?.category || inferCategory(node.name, language, topics),
    problemStatement:
      fallback?.problemStatement ||
      "Dirancang untuk menyelesaikan kebutuhan sistem nyata secara andal dan mudah dipelihara.",
    solution:
      fallback?.solution ||
      "Implementasi arsitektur modular yang berfokus pada ketelitian data, keamanan, dan kemudahan penggunaan.",
    keyFeatures: fallback?.keyFeatures || [
      "Arsitektur siap produksi",
      "Dokumentasi teknis & kode terstruktur",
    ],
    architecture: fallback?.architecture || {
      overview: "Arsitektur sistem modular dengan pemisahan tanggung jawab yang jelas.",
      components: [
        { title: "Inti Sistem", description: "Logika utama aplikasi dan pemrosesan data tervalidasi." },
      ],
    },
    techStack: fallback?.techStack || [language],
    highlights: fallback?.highlights || ["Repositori publik terverifikasi di GitHub"],
  };
}

export function mapRestRepoToProject(repo: GitHubRestRepo): Project | null {
  if (repo.private || repo.visibility === "private") return null;

  const fallback = VERIFIED_FALLBACK_PROJECTS.find(
    (p) => p.name.toLowerCase() === repo.name.toLowerCase()
  );

  const topics =
    repo.topics && repo.topics.length > 0 ? repo.topics : fallback?.topics || [];
  const language = repo.language || fallback?.language || "TypeScript";
  const languageColor = getLanguageColor(language);

  return {
    slug: repo.name.toLowerCase(),
    name: repo.name,
    displayName: fallback?.displayName || repo.name,
    tagline: fallback?.tagline || repo.description || "Proyek rekayasa perangkat lunak open-source",
    summary:
      fallback?.summary ||
      fallback?.description ||
      repo.description ||
      "Sistem perangkat lunak yang dirancang untuk memecahkan tantangan nyata secara andal.",
    description:
      fallback?.description ||
      repo.description ||
      "Proyek perangkat lunak terverifikasi di repositori GitHub.",
    role:
      fallback?.role ||
      "Full-Stack & Systems Engineer — merancang arsitektur, implementasi inti, dan pengujian.",
    impact:
      fallback?.impact ||
      "Tersedia secara terbuka di GitHub dengan struktur kode modular dan dokumentasi teknis lengkap.",
    htmlUrl: repo.html_url,
    homepageUrl:
      (repo.homepage && repo.homepage.trim().length > 0
        ? repo.homepage
        : fallback?.homepageUrl) || null,
    previewImage: fallback?.previewImage ?? null,
    previewImageAlt: fallback?.previewImageAlt,
    language,
    languageColor,
    stars: repo.stargazers_count ?? fallback?.stars ?? 0,
    forks: repo.forks_count ?? fallback?.forks ?? 0,
    updatedAt: repo.pushed_at || repo.updated_at,
    createdAt: repo.created_at || fallback?.createdAt || new Date().toISOString(),
    topics,
    isArchived: repo.archived ?? false,
    isPinned: true,
    category: fallback?.category || inferCategory(repo.name, language, topics),
    problemStatement:
      fallback?.problemStatement ||
      "Dirancang untuk menyelesaikan kebutuhan sistem nyata secara andal dan mudah dipelihara.",
    solution:
      fallback?.solution ||
      "Implementasi arsitektur modular yang berfokus pada ketelitian data, keamanan, dan kemudahan penggunaan.",
    keyFeatures: fallback?.keyFeatures || [
      "Arsitektur siap produksi",
      "Dokumentasi teknis & kode terstruktur",
    ],
    architecture: fallback?.architecture || {
      overview: "Arsitektur sistem modular dengan pemisahan tanggung jawab yang jelas.",
      components: [
        { title: "Inti Sistem", description: "Logika utama aplikasi dan pemrosesan data tervalidasi." },
      ],
    },
    techStack: fallback?.techStack || [language],
    highlights: fallback?.highlights || ["Repositori publik terverifikasi di GitHub"],
  };
}
