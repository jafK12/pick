import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { DownloadSection } from "@/components/DownloadSection";
import { Screenshots } from "@/components/Screenshots";
import { FAQSection } from "@/components/FAQSection";
import { ContactSection } from "@/components/ContactSection";
import { getScreenshots } from "@/lib/screenshots";

export default function HomePage() {
  const screenshots = getScreenshots();

  return (
    <>
      <Hero />
      <Features limit={4} />
      <HowItWorks />
      <DownloadSection />
      <Screenshots screenshots={screenshots} />
      <FAQSection />
      <ContactSection />
    </>
  );
}
