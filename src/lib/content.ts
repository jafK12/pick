export type Locale = "en" | "am";

/** Live download URLs */
export const DOWNLOAD_LINKS = {
  androidUrl: "https://github.com/jafK12/pick/releases/download/pick/base.apk",
  webAppUrl: "",
} as const;

export const HERO_COPY: Record<
  Locale,
  {
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    caption: string;
    navCta: string;
  }
> = {
  en: {
    headline: "Damage reported, ready on day one.",
    subtitle:
      "Skip paper forms, branch queues, and endless follow-up calls. Capture verified photos, exact location, and documents in minutes—free for every policyholder in Ethiopia.",
    primaryCta: "Download for Android",
    secondaryCta: "Open Web App",
    caption: "ETB 0 for policyholders · Works offline · Amharic & English",
    navCta: "Download App",
  },
  am: {
    headline: "የጉዳት ሪፖርት፣ ከመጀመሪያው ቀን ዝግጁ።",
    subtitle:
      "የወረቀት ቅጾችን፣ የቅርንጫፍ ወረፋዎችንና ተደጋጋሚ ስልኮችን ያስቀሩ። የተረጋገጡ ፎቶዎችን፣ ትክክለኛ ቦታንና ሰነዶችን በደቂቃዎች ያያይዙ—ለሁሉም የኢትዮጵያ መድን ገቢዎች ነፃ።",
    primaryCta: "ለአንድሮይድ ያውርዱ",
    secondaryCta: "የድረ-ገጽ መተግበሪያ ክፈት",
    caption: "ለመድን ገቢዎች ETB 0 · ያለ ኢንተርኔት ይሰራል · አማርኛ እና እንግሊዝኛ",
    navCta: "መተግበሪያ ያውርዱ",
  },
};

export const WORKFLOW_PILLS = [
  "Incident & Subcity/Woreda",
  "Live Verified Photos",
  "Attach Policy & Police Report",
  "Claim Readiness Check",
  "Submit & Track SMS",
] as const;

export const HUB_NODES = [
  { label: "Live Camera", x: 50, y: 12 },
  { label: "GPS & Woreda", x: 86, y: 36 },
  { label: "EXIF & Timestamp", x: 76, y: 82 },
  { label: "Documents", x: 24, y: 82 },
  { label: "Readiness Check", x: 14, y: 36 },
] as const;

export const FEATURES = [
  {
    id: "readiness",
    title: "Instant Claim Readiness",
    description:
      "Know what's missing before you hit send. Guided Ethiopian checklists catch missing receipts, policy details, or police reports up front.",
  },
  {
    id: "tamper",
    title: "Tamper-Evident Capture",
    description:
      "Live in-app camera photos with GPS, server timestamps, and duplicate checks protect honest policyholders and speed up insurer trust.",
  },
  {
    id: "local",
    title: "Built for Local Networks",
    description:
      "Works in Amharic and English, saves drafts offline when signal drops, and compresses photos automatically to save mobile data.",
  },
] as const;

export const AUDIENCE_LINES = [
  "For the driver standing by the roadside in Addis Ababa.",
  "For the shop owner trying to reopen tomorrow morning.",
  "For the fleet manager tracking five vehicles at once.",
  "For the family who just wants a fair, clear update.",
  "For anyone tired of paper forms and missing files.",
] as const;
