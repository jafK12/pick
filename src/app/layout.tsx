import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pick-picker-three.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "PICK — Digital FNOL & Evidentiary-Integrity Platform for Ethiopian Insurers",
  description:
    "PICK replaces walk-in paper forms, phone calls, and unstructured messaging photos with an 8-stage guided digital First Notice of Loss (FNOL) workflow built for Ethiopian insurers. Non-underwriting IT & claims-evidence intake software.",
  keywords: [
    "Digital FNOL",
    "Ethiopia Insurtech",
    "First Notice of Loss",
    "Claims Intake Software",
    "Evidentiary Integrity",
    "Motor Insurance Claims Ethiopia",
    "MSME Insurance Claims",
    "NBE SIB/56/2022",
    "Claims Readiness",
  ],
  openGraph: {
    title: "PICK — Digital FNOL & Evidentiary Integrity for Ethiopian Insurers",
    description:
      "Turn the first moments after an insured loss into a tamper-evident, complete claim file without replacing your core insurance system.",
    url: siteUrl,
    siteName: "PICK",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "PICK Digital FNOL platform for Ethiopian insurers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PICK — Digital FNOL & Evidentiary Integrity for Ethiopian Insurers",
    description:
      "8-stage guided digital FNOL workflow cutting settlement delays and claims leakage for Ethiopian insurers.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }],
    shortcut: ["/logo.svg"],
    apple: ["/logo.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0F4C5C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#334155]">
        {children}
      </body>
    </html>
  );
}
