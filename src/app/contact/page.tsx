import type { Metadata } from "next";
import { getPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = getPageMetadata({
  title: "Contact",
  description: "Get in touch with the Pick team. Email, Telegram, and social media support channels.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        description="We're here to help. Reach out through any of the channels below."
      />
      <ContactSection showHeading={false} />
    </>
  );
}
