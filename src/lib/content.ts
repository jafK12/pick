export type Locale = "en" | "am";
export type InquiryType = "demo" | "mou";

export const NAV_LINKS = [
  { href: "#problem", label: "Problem" },
  { href: "#workflow", label: "Workflow" },
  { href: "#compare", label: "Compare" },
  { href: "#roi", label: "ROI" },
  { href: "#compliance", label: "Compliance" },
] as const;

export const HERO_COPY: Record<
  Locale,
  {
    badge: string;
    headline: string;
    accentLine: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    trust: string;
  }
> = {
  en: {
    badge: "Working MVP · Built for Ethiopian Insurers",
    headline: "Tamper-evident claims,",
    accentLine: "from the first photo.",
    subheadline:
      "8-stage digital FNOL that replaces paper forms and WhatsApp chaos—without touching your core system.",
    primaryCta: "Request MVP Demo",
    secondaryCta: "12-Week Zero-Cash Pilot",
    trust: "ETB 0 for policyholders · Local hosting ready · Non-underwriting IT layer",
  },
  am: {
    badge: "ዝግጁ MVP · ለኢትዮጵያ መድን ድርጅቶች",
    headline: "ማስረጃዊነቱ የተረጋገጠ",
    accentLine: "የይገባኛል ጥያቄ።",
    subheadline:
      "ዋና ስርዓትዎን ሳይቀይሩ ወረቀትና የዋትስአፕ ፎቶዎችን የሚተካ 8-ደረጃ ዲጂታል FNOL መድረክ።",
    primaryCta: "MVP ማሳያ ይጠይቁ",
    secondaryCta: "የ12-ሳምንት ነፃ ሙከራ",
    trust: "ለመድን ገቢዎች ETB 0 · ሀገር ውስጥ ማስተናገጃ ዝግጁ · የአደጋ ስሌት ያልሆነ",
  },
};

export const MARKET_METRICS = [
  { value: "ETB 14.4B", label: "Net incurred claims", sub: "+43% YoY · FY2025/26", tone: "teal" },
  { value: ">50%", label: "Motor share", sub: "~90% loss ratios", tone: "amber" },
  { value: "ETB 0", label: "Policyholder fee", sub: "Insurer-funded SaaS", tone: "slate" },
  { value: "2.42×", label: "Modeled ROI", sub: "~5-mo payback · 0.373% BE", tone: "green" },
] as const;

export interface PipelineStage {
  step: number;
  title: string;
  short: string;
  meta: string;
  moat?: boolean;
  checks: string[];
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: 1,
    title: "Select",
    short: "Amharic/English policy & loss type",
    meta: "Motor · MSME Commercial",
    checks: ["Policy lookup", "Bilingual flow", "Zero misrouting"],
  },
  {
    step: 2,
    title: "Locate",
    short: "GPS, server time & Ethiopian address",
    meta: "City · Subcity · Woreda",
    checks: ["Authoritative timestamp", "GPS pin lock", "Structured address"],
  },
  {
    step: 3,
    title: "Describe",
    short: "Guided narrative with offline auto-save",
    meta: "Resilient on 3G / weak data",
    checks: ["Local draft queue", "Third-party fields", "Zero lost input"],
  },
  {
    step: 4,
    title: "Evidence",
    short: "Live camera, WebP, EXIF & SHA-256 hash",
    meta: "Tamper-Evident Moat",
    moat: true,
    checks: ["Live shutter only", "EXIF metadata lock", "Duplicate hash check"],
  },
  {
    step: 5,
    title: "Readiness",
    short: "Conditional rules block incomplete files",
    meta: "Claim Readiness Gate",
    moat: true,
    checks: ["Police report trigger", "Receipt & ID check", "100% score pre-submit"],
  },
  {
    step: 6,
    title: "Submit",
    short: "Audit-stamped PDF + JSON claim packet",
    meta: "Local Ethiopian residency",
    checks: ["Immutable hash stamp", "PDF / CSV / JSON export", "Sovereign storage"],
  },
  {
    step: 7,
    title: "Triage",
    short: "Officer review beside existing ERP",
    meta: "Human-in-the-loop",
    checks: ["Zero ERP replacement", "Flagged evidence view", "100% insurer control"],
  },
  {
    step: 8,
    title: "Resolve",
    short: "Garage handoff & automated SMS updates",
    meta: "Transparent tracking",
    checks: ["Assessor dispatch", "Milestone SMS alerts", "Fewer status calls"],
  },
];

export const COMPARISON_ROWS = [
  { cap: "Evidence Integrity", wa: "Strips EXIF", form: "Static upload", pick: "Live camera · GPS · EXIF" },
  { cap: "Duplicate Detection", wa: "None", form: "None", pick: "SHA-256 hash check" },
  { cap: "Ethiopian Rules", wa: "Free-text chat", form: "Static fields", pick: "Police trigger · Woreda" },
  { cap: "Low-Bandwidth & Amharic", wa: "Drops heavy media", form: "No offline mode", pick: "Offline queue · WebP · EN/አማ" },
  { cap: "Sovereign Audit Logs", wa: "Offshore servers", form: "Offshore servers", pick: "Local hosting · SIB/56/2022" },
] as const;

export interface PricingTier {
  id: string;
  name: string;
  volume: string;
  price: string;
  unit: string;
  note: string;
  overage: string;
  badge?: string;
  highlight?: boolean;
  inquiryType: InquiryType;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "pilot",
    name: "Evaluation MOU",
    volume: "≤300 claims · 1–2 branches",
    price: "ETB 0",
    unit: "12 weeks",
    note: "Shadow intake + live triage",
    overage: "20% Year-1 partner discount",
    badge: "Zero-Cash",
    inquiryType: "mou",
  },
  {
    id: "starter",
    name: "Starter",
    volume: "<3,500 claims/yr",
    price: "ETB 65K",
    unit: "/mo",
    note: "1,800 claims/yr included",
    overage: "ETB 250 / extra claim",
    inquiryType: "demo",
  },
  {
    id: "standard",
    name: "Standard",
    volume: "5,000–15,000 claims/yr",
    price: "ETB 135K",
    unit: "/mo",
    note: "5,400 claims/yr included",
    overage: "ETB 180 / extra claim",
    badge: "Benchmark",
    highlight: true,
    inquiryType: "demo",
  },
  {
    id: "enterprise",
    name: "Enterprise / SOE",
    volume: ">15,000 claims/yr",
    price: "ETB 250K",
    unit: "/mo",
    note: "12,000 claims/yr + API",
    overage: "ETB 120 / extra + on-prem",
    inquiryType: "demo",
  },
];

export const CONVERSION_GATES = [
  { metric: "−40%", label: "Intake time" },
  { metric: "−25%", label: "Follow-ups" },
  { metric: "≥65%", label: "Digital rate" },
  { metric: "≥80%", label: "Satisfaction" },
] as const;

export const COMPLIANCE_ITEMS = [
  { code: "SIB/56/2022", title: "ICT Security", desc: "INSA-aligned hardening, audit logs & DR" },
  { code: "Proc. 1321/2024", title: "Data Protection", desc: "Local Telecloud / on-prem hosting ready" },
  { code: "Proc. 746/2012", title: "Non-Underwriting", desc: "Insurers keep 100% adjudication control" },
  { code: "FS/01/2026", title: "Sandbox & SOE", desc: "Zero-cash MOU · CapEx + AMC option" },
] as const;

export const ROLE_OPTIONS = [
  "Insurer Executive",
  "Claims Manager",
  "Fleet or MSME",
  "Garage or Broker",
  "Ecosystem Partner",
] as const;
