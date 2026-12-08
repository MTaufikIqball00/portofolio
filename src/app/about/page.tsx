import { AboutContent } from "@/components/about/AboutContent";
import { constructMetadata } from "@/lib/seo/metadata";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "Tentang Saya & Sertifikasi",
  description:
    "Kenal lebih dekat dengan M Taufik Iqbal: lulusan UNIKOM (IPK 3.39), eks Full Stack Developer Kemendikbud Bandung, serta pemilik 8 sertifikat resmi BNSP, Google, NVIDIA, dan Cisco.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="pt-10">
      <AboutContent />
    </div>
  );
}
