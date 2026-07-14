import type { Metadata } from "next";
import { getPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { DownloadSection } from "@/components/DownloadSection";
import { Screenshots } from "@/components/Screenshots";
import { getScreenshots } from "@/lib/screenshots";

export const metadata: Metadata = getPageMetadata({
  title: "Download",
  description:
    "Download the official Pick APK for Android. Free, direct download — no login or payment required.",
  path: "/download/",
});

export default function DownloadPage() {
  const screenshots = getScreenshots();

  return (
    <>
      <PageHero
        title="Download Pick"
        description="Get the latest version of Pick for Android. Direct APK download from our official website."
      />
      <DownloadSection showHeading={false} />
      <Screenshots screenshots={screenshots} />
    </>
  );
}
