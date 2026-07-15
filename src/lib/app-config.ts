/**
 * Pick App Configuration
 *
 * Update these values whenever you release a new APK version.
 * No UI code changes required — just edit this file and redeploy.
 */

export const appConfig = {
  /** App display name */
  name: "Pick",

  /** Marketing tagline shown in hero and meta tags */
  tagline: "One Platform. Endless Services.",

  /** Short description for SEO and hero section */
  description:
    "Pick is a dual-app platform — Pick for customers and Pick'er for service providers. Find verified providers, book securely, pay safely, and manage services from one ecosystem.",

  /** Logo path (relative to public folder) */
  logoPath: "/logo.png",

  /** Promo video path (relative to public folder) */
  videoPath: "/video/ads.mov",

  /** Minimum Android version required */
  minAndroidVersion: "8.0",

  /** Website base URL — update for production deployment */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jafK12.github.io/pick",

  /** Contact information */
  contact: {
    email: "support@pick.app",
    telegram: "https://t.me/pickapp",
    facebook: "https://facebook.com/pickapp",
    linkedin: "https://linkedin.com/company/pickapp",
    github: "https://github.com/jafK12/pick",
  },

  /** User app — for customers */
  apps: {
    user: {
      id: "user" as const,
      name: "Pick",
      subtitle: "For customers",
      description: "Browse services, book providers, pay securely, and rate your experience.",
      downloadPath: "/download/user/pick.apk",
      downloadFilename: "pick.apk",
      version: "1.0.0",
      fileSize: "—",
      releaseDate: "2026-07-14",
    },
    agent: {
      id: "agent" as const,
      name: "Pick'er",
      subtitle: "For service providers",
      description: "Manage bookings, accept jobs, track earnings, and grow your service business.",
      downloadPath: "/download/agent/picker.apk",
      downloadFilename: "picker.apk",
      version: "1.0.0",
      fileSize: "—",
      releaseDate: "2026-07-14",
    },
  },
} as const;

/** @deprecated Use appConfig.apps.user.downloadPath */
export const legacyDownloadPath = appConfig.apps.user.downloadPath;

export type AppConfig = typeof appConfig;
export type AppVariant = (typeof appConfig.apps)[keyof typeof appConfig.apps];
