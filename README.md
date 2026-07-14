# Pick — Landing Website

A modern, premium static landing website for the **Pick** mobile application. Built with Next.js, optimized for Vercel deployment, and designed for zero backend maintenance.

## Tech Stack

- **Next.js 15** (App Router, Static Export)
- **React 19** + **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion**
- **React Icons**

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Deploy — no environment variables or backend configuration needed.

The site is fully static (`output: "export"`). Vercel serves it as a static site automatically.

## Updating the App

When you release a new version, you only need to:

### 1. Replace the APK

Place your latest APK at:

```
public/download/tera/Pick.apk
```

The download button links directly to `/download/tera/Pick.apk`.

### 2. Update version info

Edit `src/lib/app-config.ts`:

```typescript
version: "1.1.0",        // New version number
fileSize: "24.5 MB",     // Actual file size
releaseDate: "2026-08-01", // Release date (YYYY-MM-DD)
```

### 3. Add screenshots

Drop images into `public/screenshots/`. Supported formats: PNG, JPG, WebP, GIF, AVIF.

All images in that folder appear automatically in the gallery — no code changes needed.

### 4. Redeploy

Push to GitHub or run `npm run build` locally. Vercel redeploys automatically on push.

## Configuration

All customizable values live in `src/lib/app-config.ts`:

| Field | Description |
|-------|-------------|
| `siteUrl` | Production URL (update before deploy) |
| `version` | Current APK version |
| `fileSize` | Human-readable APK file size |
| `releaseDate` | Release date (ISO format) |
| `contact.*` | Email and social media links |

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, features, how it works, download, screenshots, FAQ, contact |
| `/features/` | Full feature list |
| `/download/` | Download page with installation guide |
| `/faq/` | Frequently asked questions |
| `/contact/` | Contact channels |
| `/privacy/` | Privacy Policy |
| `/terms/` | Terms & Conditions |

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
├── components/           # Reusable UI components
└── lib/
    ├── app-config.ts     # ← Edit this to update version info
    ├── content.ts        # Features, FAQ, navigation content
    ├── screenshots.ts    # Auto-discovers screenshots at build time
    └── seo.ts            # SEO metadata and structured data

public/
├── download/tera/        # ← Place Pick.apk here
├── screenshots/          # ← Add screenshots here
├── robots.txt
└── sitemap.xml
```

## Build

```bash
npm run build    # Outputs static site to /out
npm run start    # Not needed for static export — use `npx serve out` instead
```

## License

Private — All rights reserved.
