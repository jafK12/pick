"use client";

import { motion } from "framer-motion";
import { HiDeviceMobile, HiCalendar, HiChip, HiDownload } from "react-icons/hi";
import { appConfig } from "@/lib/app-config";
import type { AppVariant } from "@/lib/app-config";
import { installationSteps } from "@/lib/content";
import { formatReleaseDate } from "@/lib/seo";
import { SectionHeading } from "./SectionHeading";
import { DownloadButton } from "./DownloadButton";

function AppDownloadCard({ app }: { app: AppVariant }) {
  const metadata = [
    { icon: HiDeviceMobile, label: "Platform", value: "Android APK" },
    { icon: HiChip, label: "Version", value: app.version },
    { icon: HiDownload, label: "File Size", value: app.fileSize },
    { icon: HiCalendar, label: "Release Date", value: formatReleaseDate(app.releaseDate) },
  ];

  return (
    <div className="rounded-3xl glass-strong p-6 sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-pick-green-400">
          {app.subtitle}
        </p>
        <h3 className="mt-1 text-2xl font-bold text-white">{app.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-pick-gray-300">{app.description}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {metadata.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3 rounded-2xl bg-white/[0.03] p-3"
          >
            <div className="rounded-xl bg-pick-green-600/15 p-2.5 text-pick-green-400">
              <item.icon className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-pick-gray-400">
                {item.label}
              </p>
              <p className="text-sm font-semibold text-white">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <DownloadButton
          app={app}
          size="lg"
          label={`Download ${app.name}`}
          variant={app.id === "agent" ? "accent" : "primary"}
          className="w-full sm:w-auto sm:min-w-[240px]"
        />
      </div>

      <p className="mt-3 text-center text-xs text-pick-gray-400">
        Direct download from{" "}
        <code className="rounded bg-white/5 px-1.5 py-0.5 text-pick-gray-300">
          {app.downloadPath}
        </code>
      </p>
    </div>
  );
}

export function DownloadSection({ showHeading = true }: { showHeading?: boolean }) {
  const { user, agent } = appConfig.apps;

  return (
    <section id="download" className="section-padding relative">
      <div className="container-custom">
        {showHeading && (
          <SectionHeading
            eyebrow="Download"
            title="Get Pick & Pick'er for Android"
            description="Download the official APKs directly from our website. No login, no payment — just tap and install."
          />
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-5xl"
        >
          <div className="mb-6 rounded-2xl border border-pick-green-500/20 bg-pick-green-600/5 p-4">
            <p className="text-sm text-pick-gray-200">
              <span className="font-semibold text-pick-green-400">Compatibility: </span>
              Android {appConfig.minAndroidVersion}+ (Oreo and above) for both apps
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <AppDownloadCard app={user} />
            <AppDownloadCard app={agent} />
          </div>

          <div className="mt-10">
            <h3 className="mb-6 text-center text-xl font-semibold text-white">
              Installation Guide
            </h3>
            <ol className="space-y-4">
              {installationSteps.map((step, index) => (
                <li key={index} className="flex gap-4 rounded-2xl glass p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pick-green-600/20 text-sm font-bold text-pick-green-400">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-pick-gray-300">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
