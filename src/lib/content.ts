import { appConfig } from "./app-config";

export const features = [
  {
    id: "marketplace",
    title: "Multi-Service Marketplace",
    description:
      "Access dozens of services — from home repairs to personal care — all in one unified platform.",
    icon: "store",
  },
  {
    id: "verified",
    title: "Verified Service Providers",
    description:
      "Every provider is identity-verified and background-checked for your peace of mind.",
    icon: "shield",
  },
  {
    id: "payments",
    title: "Secure Payments",
    description:
      "Pay with confidence using encrypted, PCI-compliant payment processing built into the app.",
    icon: "payment",
  },
  {
    id: "matching",
    title: "Smart Matching",
    description:
      "Our intelligent algorithm connects you with the best nearby providers for your needs.",
    icon: "matching",
  },
  {
    id: "reporting",
    title: "Community Reporting",
    description:
      "Report issues and help keep the Pick community safe, transparent, and trustworthy.",
    icon: "report",
  },
  {
    id: "notifications",
    title: "Real-Time Notifications",
    description:
      "Stay updated with instant alerts on bookings, messages, and service status changes.",
    icon: "notifications",
  },
  {
    id: "ratings",
    title: "Ratings & Reviews",
    description:
      "Make informed decisions with honest ratings and detailed reviews from real users.",
    icon: "star",
  },
  {
    id: "support",
    title: "Fast Customer Support",
    description:
      "Get help when you need it with our responsive in-app support team available 24/7.",
    icon: "support",
  },
] as const;

export const howItWorksSteps = [
  {
    step: 1,
    title: "Download Pick",
    description: "Get the latest APK directly from this website — no app store required.",
  },
  {
    step: 2,
    title: "Install the APK",
    description: "Follow our simple installation guide to set up Pick on your Android device.",
  },
  {
    step: 3,
    title: "Create an Account",
    description: "Sign up in seconds with your phone number or email address.",
  },
  {
    step: 4,
    title: "Find Services",
    description: "Browse categories or search for the exact service you need nearby.",
  },
  {
    step: 5,
    title: "Book & Pay Securely",
    description: "Schedule your service and pay safely through the app.",
  },
  {
    step: 6,
    title: "Rate Completed Services",
    description: "Share your experience to help others and improve the community.",
  },
] as const;

export const installationSteps = [
  "Download the APK using the button above.",
  "Open the downloaded file from your notification bar or Downloads folder.",
  'If prompted, allow installation from unknown sources (or "Install unknown apps" depending on your Android version).',
  "Tap Install, then open Pick and sign in to get started.",
] as const;

export const faqItems = [
  {
    question: "What is Pick?",
    answer:
      "Pick is a multi-service marketplace app that connects you with verified service providers in your area. From home services to personal care, everything you need is in one app.",
  },
  {
    question: "Is Pick free to download?",
    answer:
      "Yes! Pick is completely free to download and install. You only pay for the services you book through the app.",
  },
  {
    question: "Why do I need to download an APK instead of using the Play Store?",
    answer:
      "Pick is currently distributed as a direct APK download. This allows us to deliver updates faster and reach users in regions where the Play Store may not be available.",
  },
  {
    question: "Is it safe to install an APK from this website?",
    answer:
      "Absolutely. This is the official Pick website. The APK is signed and verified. Always download from this official site to ensure you get the authentic, untampered version.",
  },
  {
    question: "How do I update to a new version?",
    answer:
      "Simply download the latest APK from this page and install it over your existing installation. Your account and data will be preserved.",
  },
  {
    question: "What Android version do I need?",
    answer: `Pick requires Android ${appConfig.minAndroidVersion} (Oreo) or later. Most devices from 2017 onwards are compatible.`,
  },
  {
    question: "How are service providers verified?",
    answer:
      "All providers go through identity verification, background checks, and skill assessments before they can offer services on Pick.",
  },
  {
    question: "How do I contact support?",
    answer:
      "You can reach our support team via email, Telegram, or through the in-app help center. Visit our Contact page for all support channels.",
  },
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/features/", label: "Features" },
  { href: "/download/", label: "Download" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
] as const;

export const footerLinks = {
  quick: [
    { href: "/features/", label: "Features" },
    { href: "/download/", label: "Download" },
    { href: "/faq/", label: "FAQ" },
    { href: "/contact/", label: "Contact" },
  ],
  legal: [
    { href: "/privacy/", label: "Privacy Policy" },
    { href: "/terms/", label: "Terms & Conditions" },
  ],
} as const;
