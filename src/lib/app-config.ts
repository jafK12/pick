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
    "Pick is your all-in-one multi-service marketplace. Find verified providers, book securely, pay safely, and rate your experience — all from one app.",

  /** APK download path (relative to public folder) */
  downloadPath: "/download/tera/Pick.apk",

  /** Current APK version — update manually on each release */
  version: "1.0.0",

  /** Human-readable file size — update manually on each release */
  fileSize: "—",

  /** Release date in ISO format (YYYY-MM-DD) — update manually on each release */
  releaseDate: "2026-07-14",

  /** Minimum Android version required */
  minAndroidVersion: "8.0",

  /** Website base URL — update for production deployment */
  siteUrl: "https://pick.app",

  /** Contact information */
  contact: {
    email: "support@pick.app",
    telegram: "https://t.me/pickapp",
    facebook: "https://facebook.com/pickapp",
    linkedin: "https://linkedin.com/company/pickapp",
    github: "https://github.com/pickapp",
  },
} as const;

export type AppConfig = typeof appConfig;
