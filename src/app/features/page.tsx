import type { Metadata } from "next";
import { getPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Features } from "@/components/Features";

export const metadata: Metadata = getPageMetadata({
  title: "Features",
  description:
    "Discover all the powerful features that make Pick the ultimate multi-service marketplace app.",
  path: "/features/",
});

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        title="Powerful Features"
        description="Everything you need to find, book, and manage services — built into one beautiful app."
      />
      <Features showHeading={false} />
    </>
  );
}
