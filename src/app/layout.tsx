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
  title: "PICK — One verified flow from incident to approved repair.",
  description:
    "Ethiopia's end-to-end digital claims platform connecting policyholders, insurance companies, and approved repair partners in 5 Ethiopian languages.",
  keywords: [
    "PICK app Ethiopia",
    "digital claims platform Ethiopia",
    "auto claims Addis Ababa",
    "insurer approved garage network",
    "verified claim record",
    "Amharic Afaan Oromoo Tigrigna Af-Soomaali",
  ],
  openGraph: {
    title: "PICK — One verified flow from incident to approved repair.",
    description:
      "Connecting policyholders, Ethiopian insurers, and approved repair partners on one tamper-evident claim record.",
    url: siteUrl,
    siteName: "PICK",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "PICK — One verified flow from incident to approved repair.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PICK — One verified flow from incident to approved repair.",
    description:
      "End-to-end digital claims platform for Ethiopia. Available in 5 languages.",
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
