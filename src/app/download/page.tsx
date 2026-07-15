import type { Metadata } from "next";
import { getPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { DownloadSection } from "@/components/DownloadSection";

export const metadata: Metadata = getPageMetadata({
  title: "Download",
  description:
    "Download the official Pick and Pick'er APKs for Android. Free, direct download — no login or payment required.",
  path: "/download/",
});

export default function DownloadPage() {
  return (
    <>
      <PageHero
        title="Download Pick & Pick'er"
        description="Get the latest versions of Pick (for customers) and Pick'er (for service providers). Direct APK download from our official website."
      />
      <DownloadSection showHeading={false} />
    </>
  );
}
