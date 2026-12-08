import { CertificationsSection } from "@/components/home/CertificationsSection";
import { CompetencyOverview } from "@/components/home/CompetencyOverview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { HeroSection } from "@/components/home/HeroSection";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { getGitHubUserProfile, getPinnedProjects } from "@/lib/github/client";
import { constructMetadata } from "@/lib/seo/metadata";
import { ArrowRight, Mail } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata();

export default async function HomePage() {
  const [{ projects }, userProfile] = await Promise.all([
    getPinnedProjects(),
    getGitHubUserProfile(),
  ]);

  return (
    <div className="space-y-2 pb-16">
      <HeroSection publicReposCount={userProfile?.public_repos || 39} />
      <FeaturedProjects projects={projects} />
      <CompetencyOverview />
      <CertificationsSection />

      {/* Warm Closing CTA */}
      <FadeIn className="pt-8">
        <section className="p-8 sm:p-10 rounded-3xl border border-[var(--border-subtle)] bg-gradient-to-br from-[#FFFDF9] via-[#FDF2EC] to-[#EFF5F2] dark:from-[#261E1A] dark:via-[#211D1A] dark:to-[#1B2420] shadow-[var(--shadow-soft)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Mari Berkolaborasi
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Punya ide menarik atau sedang mencari rekan engineer?
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Saya senang bertukar pikiran tentang pengembangan produk AI, sistem web yang rapi, atau peluang kerja penuh waktu dan kolaborasi teknis.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <Button href="/contact" variant="primary" size="md">
              <Mail className="w-4 h-4" />
              <span>Hubungi Saya</span>
            </Button>
            <Button href="/projects" variant="outline" size="md">
              <span>Lihat {projects.length} Proyek</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
