import { appConfig } from "./app-config";

export function formatReleaseDate(isoDate: string): string {
  if (isoDate === "—" || !isoDate) return "—";
  try {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

function buildMobileAppSchema(app: (typeof appConfig.apps)[keyof typeof appConfig.apps]) {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: app.name,
    description: app.description,
    operatingSystem: "Android",
    applicationCategory: "BusinessApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    softwareVersion: app.version,
    downloadUrl: `${appConfig.siteUrl}${app.downloadPath}`,
  };
}

export function getStructuredData() {
  const { name, description, siteUrl, contact } = appConfig;
  const { user, agent } = appConfig.apps;

  return {
    organization: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name,
      url: siteUrl,
      logo: `${siteUrl}${appConfig.logoPath}`,
      description,
      contactPoint: {
        "@type": "ContactPoint",
        email: contact.email,
        contactType: "customer support",
      },
      sameAs: [
        contact.facebook,
        contact.linkedin,
        contact.github,
        contact.telegram,
      ],
    },
    mobileApps: [buildMobileAppSchema(user), buildMobileAppSchema(agent)],
    website: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: `${name} — ${appConfig.tagline}`,
      url: siteUrl,
      description,
    },
  };
}

export function getPageMetadata(page?: {
  title?: string;
  description?: string;
  path?: string;
}) {
  const title = page?.title
    ? `${page.title} | ${appConfig.name}`
    : `${appConfig.name} — ${appConfig.tagline}`;

  const description = page?.description ?? appConfig.description;
  const url = `${appConfig.siteUrl}${page?.path ?? ""}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: appConfig.name,
      type: "website",
      locale: "en_US",
      images: [{ url: `${appConfig.siteUrl}/og-image.svg`, width: 1200, height: 630, alt: appConfig.name }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [`${appConfig.siteUrl}/og-image.svg`],
    },
    alternates: {
      canonical: url,
    },
  };
}
