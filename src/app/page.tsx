import { CompetencyOverview } from "@/components/home/CompetencyOverview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeAboutSection } from "@/components/home/HomeAboutSection";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { siteConfig } from "@/config/site";
import { getGitHubUserProfile, getPinnedProjects } from "@/lib/github/client";
import { constructMetadata } from "@/lib/seo/metadata";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata();

export default async function HomePage() {
  const [{ projects }, userProfile] = await Promise.all([
    getPinnedProjects(),
    getGitHubUserProfile(),
  ]);

  const publicReposCount = userProfile?.public_repos || siteConfig.publicReposFallback;

  return (
    <div>
      <HeroSection publicReposCount={publicReposCount} />
      <HomeAboutSection publicReposCount={publicReposCount} />
      <FeaturedProjects projects={projects} />
      <CompetencyOverview />

      {/* 04 · START A CONVERSATION */}
      <section className="py-20 sm:py-28 border-t border-white/[0.08]">
        <FadeIn className="max-w-3xl space-y-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#919191]">
            04 · START A CONVERSATION
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F5F5F5] leading-[1.08]">
            Have a meaningful problem to solve?
          </h2>
          <p className="text-sm sm:text-base text-[#919191] leading-relaxed max-w-xl">
            Saya terbuka untuk diskusi kolaborasi rekayasa AI, pengembangan sistem web maupun backend Rust, serta peluang kerja penuh waktu. Mari mulai percakapan.
          </p>
          <div className="pt-2">
            <Button href="/contact" variant="primary" size="lg">
              <span>GET IN TOUCH</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
