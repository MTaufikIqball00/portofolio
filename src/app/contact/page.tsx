import { ContactSection } from "@/components/contact/ContactSection";
import { constructMetadata } from "@/lib/seo/metadata";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "Hubungi Saya",
  description:
    "Saluran kontak langsung M Taufik Iqbal via email dan GitHub untuk peluang kerja, kolaborasi riset AI, dan pengembangan perangkat lunak.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="pt-10">
      <ContactSection />
    </div>
  );
}
