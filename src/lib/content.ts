export type Locale = "en" | "am";

/** Wire real production URLs here when ready for public release */
export const DOWNLOAD_LINKS = {
  androidUrl: "", // e.g., Play Store URL or direct APK link
  webAppUrl: "", // e.g., https://app.example.et
} as const;

export const NAV_LINKS = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#who-its-for", label: "What You Can Report" },
  { href: "#why-pick", label: "Why PICK" },
  { href: "#faq", label: "FAQ" },
] as const;

export const HERO_COPY: Record<
  Locale,
  {
    eyebrow: string;
    headline: string;
    subheadline: string;
    androidCta: string;
    webCta: string;
    microNote: string;
    navDownload: string;
  }
> = {
  en: {
    eyebrow: "Free for Policyholders (ETB 0) · Addis Ababa & Ethiopia",
    headline:
      "Had an accident or shop damage? Send a complete report to your insurer in minutes.",
    subheadline:
      "Skip the paper forms, branch queues, and endless back-and-forth calls. PICK guides you step-by-step to capture verified photos, location, and documents—so your claim arrives ready for review on day one.",
    androidCta: "Download for Android",
    webCta: "Report on Web App",
    microNote: "100% Free for policyholders · Works offline · Amharic & English",
    navDownload: "Download App",
  },
  am: {
    eyebrow: "ለመድን ገቢዎች ነፃ (ETB 0) · አዲስ አበባ እና ኢትዮጵያ",
    headline:
      "አደጋ ወይም የሱቅ ጉዳት ደርሶብዎታል? ሙሉ ሪፖርት በደቂቃዎች ውስጥ ለመድን ድርጅትዎ ይላኩ።",
    subheadline:
      "የወረቀት ቅጾችን፣ የቅርንጫፍ ወረፋዎችንና ተደጋጋሚ ስልኮችን ያስቀሩ። PICK የተረጋገጡ ፎቶዎችን፣ ቦታንና ሰነዶችን ደረጃ በደረጃ እንዲያያይዙ ይመራዎታል—የይገባኛል ጥያቄዎ በመጀመሪያው ቀን ለግምገማ ዝግጁ ሆኖ እንዲደርስ።",
    androidCta: "ለአንድሮይድ ያውርዱ",
    webCta: "በድረ-ገጽ ሪፖርት ያድርጉ",
    microNote: "ለመድን ገቢዎች 100% ነፃ · ያለ ኢንተርኔት ይሰራል · አማርኛ እና እንግሊዝኛ",
    navDownload: "መተግበሪያ ያውርዱ",
  },
};

export const REPORT_TYPES = [
  {
    id: "motor",
    title: "Motor & Vehicle Accidents",
    description:
      "Capture accident scene photos, vehicle damage, exact subcity/woreda location, and traffic police report details right after a collision or theft—before memories fade or evidence is lost.",
    tags: ["Collisions", "Theft", "Traffic police report"],
  },
  {
    id: "msme",
    title: "Small Businesses & Shops (MSMEs)",
    description:
      "Retail shops, cafés, restaurants, workshops, salons, and small warehouses can document property damage, equipment loss, receipts, and ownership papers cleanly so business recovery isn't delayed.",
    tags: ["Shops & cafés", "Workshops", "Equipment & stock"],
  },
] as const;

export const STEPS = [
  {
    number: "01",
    title: "Select Incident & Location",
    description:
      "Pick motor or business cover, mark exact time and Ethiopian location (city, subcity, woreda), and describe what happened.",
  },
  {
    number: "02",
    title: "Capture Verified Evidence",
    description:
      "Snap live in-app photos/videos (automatically compressed for mobile data) and attach your policy, receipts, ownership papers, or police report.",
  },
  {
    number: "03",
    title: "Instant Claim Readiness Check",
    description:
      "Before you submit, PICK automatically checks your file and tells you if anything required is missing—no more weeks of surprise follow-up calls.",
  },
  {
    number: "04",
    title: "Send & Track Status",
    description:
      "Submit your clean, timestamped digital claim file to your insurer and receive transparent status updates through resolution.",
  },
] as const;

export const WHY_PICK = [
  {
    id: "docs",
    title: "No Missing Documents",
    description:
      "Guided checklists tailored to Ethiopian claims rules so you know exactly what to attach on day one.",
  },
  {
    id: "verified",
    title: "Verified, Tamper-Evident Photos",
    description:
      "Live camera capture with GPS and server timestamps protects honest policyholders and speeds up insurer trust.",
  },
  {
    id: "network",
    title: "Built for Ethiopian Networks",
    description:
      "Save drafts offline, compress photos automatically to save mobile data, and switch between English and Amharic anytime.",
  },
  {
    id: "free",
    title: "Always ETB 0 for You",
    description:
      "Reporting an incident through PICK is completely free for policyholders—whether you submit yourself or with branch/broker help.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Is PICK an insurance company?",
    answer:
      "No. PICK is a free digital damage-reporting app. Your licensed insurance company still reviews, approves, and pays your claim.",
  },
  {
    question: "How much does PICK cost for policyholders?",
    answer:
      "ETB 0. Downloading the app and submitting a damage report is completely free.",
  },
  {
    question: "What if my internet drops while reporting?",
    answer:
      "PICK saves your report as an offline draft and compresses your photos so you can finish and upload as soon as your connection returns.",
  },
  {
    question: "What documents should I have ready?",
    answer:
      "Depending on your incident, PICK will guide you to attach photos/video of the damage, your policy details, receipts or invoices, ownership records, and a traffic police report when required.",
  },
] as const;
