import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pick-picker-three.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "PICK — Damage reported, ready on day one.",
  description:
    "Skip paper forms, branch queues, and endless follow-up calls. Capture verified photos, exact location, and documents in minutes—free for every policyholder in Ethiopia (ETB 0).",
  keywords: [
    "PICK app Ethiopia",
    "damage reporting app",
    "insurance claim report Addis Ababa",
    "motor accident report Ethiopia",
    "small business damage report",
    "free reporting app ETB 0",
  ],
  openGraph: {
    title: "PICK — Damage reported, ready on day one.",
    description:
      "Free digital damage-reporting app for policyholders in Ethiopia (ETB 0). Works offline in Amharic and English.",
    url: siteUrl,
    siteName: "PICK",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "PICK — Damage reported, ready on day one.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PICK — Damage reported, ready on day one.",
    description:
      "Capture verified photos, location, and documents in minutes—free for every policyholder in Ethiopia.",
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
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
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
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('pick-theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
