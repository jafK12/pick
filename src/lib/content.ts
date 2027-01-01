export type Locale = "en" | "am";

export type InquiryType = "demo" | "mou";

export const NAV_LINKS = [
  { href: "#problem", label: "Problem" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#anti-fraud", label: "Anti-Fraud Moat" },
  { href: "#roi-pricing", label: "ROI & Pricing" },
  { href: "#compliance", label: "Compliance" },
  { href: "#pilot", label: "Pilot" },
] as const;

export const HERO_COPY: Record<
  Locale,
  {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    microTrust: string;
  }
> = {
  en: {
    eyebrow: "Working Mobile & Web MVP · Built for Ethiopian Insurers",
    headline:
      "Turn the first moments after an insured loss into a tamper-evident, complete claim file.",
    subheadline:
      "PICK replaces walk-in paper forms, phone calls, and unstructured WhatsApp photos with an 8-stage guided digital FNOL workflow—cutting settlement delays and claims leakage without replacing your core insurance system.",
    primaryCta: "Request Live MVP Demo",
    secondaryCta: "View 12-Week Zero-Cash Pilot",
    microTrust:
      "ETB 0 for policyholders · Local Ethiopian hosting ready · Strict non-underwriting boundary",
  },
  am: {
    eyebrow: "ዝግጁ የሞባይልና ድረ-ገጽ MVP · ለኢትዮጵያ የመድን ድርጅቶች የተገነባ",
    headline:
      "ከመድን አደጋ በኋላ ያሉትን የመጀመሪያ ጊዜያት ወደ ማስረጃዊነቱ የተረጋገጠና ሙሉ የይገባኛል ጥያቄ ፋይል ይቀይሩ።",
    subheadline:
      "PICK በአካል የሚሞሉ የወረቀት ቅጾችን፣ የስልክ ጥሪዎችንና ያልተደራጁ የዋትስአፕ ፎቶዎችን በ8-ደረጃ የሚመራ ዲጂታል FNOL አሰራር ይተካል—ዋና የመድን ስርዓትዎን ሳይቀይሩ የክፍያ መዘግየቶችንና የይገባኛል ጥያቄ ብክነትን ይቀንሳል።",
    primaryCta: "የቀጥታ MVP ማሳያ ይጠይቁ",
    secondaryCta: "የ12-ሳምንት ነፃ የሙከራ ፕሮግራም ይመልከቱ",
    microTrust:
      "ለመድን ገቢዎች ETB 0 · የኢትዮጵያ ውስጥ ማስተናገጃ ዝግጁ · ጥብቅ የአደጋ ስሌት ያልሆነ ሶፍትዌር",
  },
};

export interface MarketMetric {
  value: string;
  label: string;
  detail: string;
  tone: "teal" | "amber" | "slate" | "green";
}

export const MARKET_METRICS: MarketMetric[] = [
  {
    value: "ETB 14.4B",
    label: "Net incurred claims (FY2025/26)",
    detail: "+43% YoY across 18–19 insurers; ETB 50–54.8B GWP",
    tone: "teal",
  },
  {
    value: ">50% Motor",
    label: "Portfolio concentration",
    detail: "Motor loss ratios approaching 90% amid repair & parts inflation",
    tone: "amber",
  },
  {
    value: "ETB 0",
    label: "Cost to policyholders",
    detail: "Free reporting for MSMEs and motorists (insurer-funded B2B2C SaaS)",
    tone: "slate",
  },
  {
    value: "2.42× ROI",
    label: "Modeled 5-month payback",
    detail: "Just 0.373% leakage reduction breaks even on Standard tier",
    tone: "green",
  },
];

export interface PipelineStage {
  step: number;
  title: string;
  summary: string;
  detail: string;
  isMoat?: boolean;
  tag?: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: 1,
    title: "Incident Selection",
    summary: "Amharic/English policy & loss type (motor, MSME commercial)",
    detail:
      "Guides policyholders or branch clerks to choose the right coverage class and accident category in plain Amharic or English—eliminating misrouted forms.",
  },
  {
    step: 2,
    title: "Where & When",
    summary: "GPS, server timestamp, and Ethiopian city / subcity / woreda fields",
    detail:
      "Combines device GPS coordinates and an authoritative server timestamp with structured Ethiopian administrative location fields for consistent reporting.",
  },
  {
    step: 3,
    title: "What Happened",
    summary: "Guided loss narrative with offline draft auto-save",
    detail:
      "Structured prompts capture third-party details, injuries, and incident sequence while auto-saving locally so weak mobile connectivity never loses progress.",
  },
  {
    step: 4,
    title: "Verified Evidence",
    summary:
      "In-app live camera, client-side WebP compression, EXIF & SHA-256 duplicate-hash check",
    detail:
      "Live camera capture preserves metadata, compresses photos client-side for Ethiopian mobile data, and checks SHA-256 image hashes against prior submissions.",
    isMoat: true,
    tag: "Tamper-Evident",
  },
  {
    step: 5,
    title: "Claim Readiness",
    summary:
      "Conditional Ethiopian rules engine flags missing items (e.g., police report, receipts, ownership) pre-submit",
    detail:
      "Calculates a pre-submission completeness score based on loss type so incomplete files are fixed before they ever enter the insurer's triage queue.",
    isMoat: true,
    tag: "Claim Readiness",
  },
  {
    step: 6,
    title: "Review & Submit",
    summary:
      "Audit-stamped PDF & CSV/JSON claim packet stored with local Ethiopian residency",
    detail:
      "Assembles a standardized, immutable intake packet ready for archival, audit review, and downstream surveyor or garage assignment.",
  },
  {
    step: 7,
    title: "Insurer Triage",
    summary:
      "Human-in-the-loop officer review alongside existing core systems (zero ERP replacement)",
    detail:
      "Claims officers review evidence flags, completeness status, and packet exports side-by-side with existing core insurance workflows—retaining 100% authority.",
  },
  {
    step: 8,
    title: "Resolution & SMS",
    summary: "Garage/assessor coordination and automated SMS status updates",
    detail:
      "Keeps policyholders, brokers, and repair partners informed through clear milestone updates, reducing repetitive inbound status calls to branches.",
  },
];

export interface ComparisonRow {
  capability: string;
  whatsapp: string;
  googleForm: string;
  pick: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    capability: "Evidentiary Integrity",
    whatsapp: "Strips EXIF; easy to send old gallery photos",
    googleForm: "Static uploads; zero time/location check",
    pick: "Live camera + server timestamp + GPS + EXIF verification",
  },
  {
    capability: "Duplicate / Fraud Flagging",
    whatsapp: "None",
    googleForm: "None",
    pick: "SHA-256 hashing flags recycled damage photos & receipts",
  },
  {
    capability: "Local Ethiopian Rules",
    whatsapp: "Unstructured chat threads",
    googleForm: "Static fields only",
    pick: "Conditional rules (police report triggers, city/subcity/woreda)",
  },
  {
    capability: "Low-Bandwidth & Inclusion",
    whatsapp: "Heavy media fails on weak data",
    googleForm: "Drops progress offline",
    pick: "Offline queue, WebP compression, Amharic/English, branch-assisted mode",
  },
  {
    capability: "Regulatory & Hosting",
    whatsapp: "Offshore servers; no audit trail",
    googleForm: "Offshore servers",
    pick: "Local Ethiopian hosting (Proc. 1321/2024) + NBE SIB/56/2022 audit logs",
  },
];

export interface PricingTier {
  id: string;
  name: string;
  volume: string;
  price: string;
  unit: string;
  included: string;
  overage: string;
  highlight?: boolean;
  ctaLabel: string;
  inquiryType: InquiryType;
  badge?: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "pilot",
    name: "12-Week Evaluation MOU",
    volume: "≤300 pilot claims · 1–2 Addis branches",
    price: "ETB 0",
    unit: "upfront cash",
    included: "Shadow intake + operational triage pilot",
    overage: "20% Year-1 Founding Partner discount on conversion",
    ctaLabel: "Explore Evaluation MOU",
    inquiryType: "mou",
    badge: "Zero-Cash Entry",
  },
  {
    id: "starter",
    name: "Starter",
    volume: "<3,500 claims/yr",
    price: "ETB 65,000",
    unit: "/mo",
    included: "1,800 claims/yr included",
    overage: "+ ETB 250 per additional claim",
    ctaLabel: "Request Demo",
    inquiryType: "demo",
  },
  {
    id: "standard",
    name: "Standard",
    volume: "5,000–15,000 claims/yr",
    price: "ETB 135,000",
    unit: "/mo",
    included: "5,400 claims/yr included",
    overage: "+ ETB 180 per additional claim",
    highlight: true,
    ctaLabel: "Request Demo",
    inquiryType: "demo",
    badge: "ROI Benchmark",
  },
  {
    id: "enterprise",
    name: "Enterprise / National SOE",
    volume: ">15,000 claims/yr",
    price: "ETB 250,000",
    unit: "/mo",
    included: "12,000 claims/yr included",
    overage: "+ ETB 120 overage + API/on-prem setup",
    ctaLabel: "Request Demo",
    inquiryType: "demo",
  },
];

export const CONVERSION_GATES = [
  { metric: "−40%", label: "intake-to-complete time" },
  { metric: "−25%", label: "missing-info follow-ups" },
  { metric: "≥65%", label: "digital completion rate" },
  { metric: "≥80%", label: "satisfaction score" },
] as const;

export const COMPLIANCE_ITEMS = [
  {
    code: "NBE Directive No. SIB/56/2022",
    title: "ICT Security & Audit Readiness",
    description:
      "INSA-aligned security hardening, immutable audit logs, automated backups, and detached disaster-recovery readiness.",
  },
  {
    code: "Proclamation No. 1321/2024",
    title: "Personal Data Protection",
    description:
      "Local Ethiopian hosting option (Ethio Telecom Telecloud / insurer on-prem) and strict human-in-the-loop review.",
  },
  {
    code: "Proclamation No. 746/2012",
    title: "Strict Non-Underwriting Boundary",
    description:
      "Software intake layer only—licensed insurers and surveyors retain 100% underwriting, liability, and adjudication control.",
  },
  {
    code: "Proc. 1333/2024 & NBE FS/01/2026",
    title: "SOE Procurement & Sandbox Ready",
    description:
      "Zero-cash pilot MOU plus CapEx/AMC licensing option and eligibility for joint regulatory sandbox testing.",
  },
] as const;

export const ROLE_OPTIONS = [
  "Insurer Executive",
  "Claims Manager",
  "Fleet or MSME",
  "Garage or Broker",
  "Ecosystem Partner",
] as const;
