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
  title: "PICK — Free Damage Reporting App for Ethiopian Policyholders",
  description:
    "Send a complete, verified damage report to your insurance company in minutes. Free (ETB 0) for drivers and small businesses in Ethiopia. Works offline in Amharic and English.",
  keywords: [
    "PICK app Ethiopia",
    "damage reporting app Ethiopia",
    "car accident report Ethiopia",
    "insurance claim app Addis Ababa",
    "MSME shop damage report",
    "free claims reporting app",
  ],
  openGraph: {
    title: "PICK — Free Damage Reporting App for Ethiopia",
    description:
      "Had an accident or shop damage? Capture verified photos, location, and documents—so your claim arrives ready for review on day one.",
    url: siteUrl,
    siteName: "PICK",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "PICK — Free Damage Reporting App for Ethiopia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PICK — Free Damage Reporting App for Ethiopia",
    description:
      "Send a complete, verified damage report to your insurer in minutes. Free for policyholders (ETB 0).",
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
