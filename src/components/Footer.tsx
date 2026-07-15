import Link from "next/link";
import { appConfig } from "@/lib/app-config";
import { footerLinks } from "@/lib/content";
import { PickLogo } from "./PickLogo";
import { DownloadButton } from "./DownloadButton";

export function Footer() {
  const year = new Date().getFullYear();
  const { user, agent } = appConfig.apps;

  return (
    <footer className="border-t border-white/10 bg-pick-gray-950/80">
      <div className="container-custom section-padding !py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <PickLogo className="h-9 w-9" />
              <span className="text-lg font-bold text-white">{appConfig.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-pick-gray-300">
              {appConfig.description}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-pick-gray-200">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {footerLinks.quick.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-pick-gray-300 transition-colors hover:text-pick-green-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-pick-gray-200">
              Download
            </h3>
            <p className="mb-4 text-sm text-pick-gray-300">
              Get the latest Android APKs directly from our official website.
            </p>
            <div className="flex flex-col gap-2">
              <DownloadButton app={user} size="sm" label="Download Pick" />
              <DownloadButton app={agent} size="sm" label="Download Pick'er" variant="accent" />
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-pick-gray-200">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-pick-gray-300 transition-colors hover:text-pick-green-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact/"
                  className="text-sm text-pick-gray-300 transition-colors hover:text-pick-green-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-pick-gray-400">
            &copy; {year} {appConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-pick-gray-400">
            Pick v{user.version} &middot; Pick&apos;er v{agent.version} &middot; Android{" "}
            {appConfig.minAndroidVersion}+
          </p>
        </div>
      </div>
    </footer>
  );
}
