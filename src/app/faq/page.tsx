import type { Metadata } from "next";
import { getPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { FAQSection } from "@/components/FAQSection";

export const metadata: Metadata = getPageMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about Pick — downloading, installing, and using the app.",
  path: "/faq/",
});

export default function FAQPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        description="Everything you need to know about downloading, installing, and using Pick."
      />
      <FAQSection showHeading={false} />
    </>
  );
}
