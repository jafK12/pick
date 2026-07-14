"use client";

import { motion } from "framer-motion";
import { HiDeviceMobile, HiCalendar, HiChip, HiDownload } from "react-icons/hi";
import { appConfig } from "@/lib/app-config";
import { installationSteps } from "@/lib/content";
import { formatReleaseDate } from "@/lib/seo";
import { SectionHeading } from "./SectionHeading";
import { DownloadButton } from "./DownloadButton";

export function DownloadSection({ showHeading = true }: { showHeading?: boolean }) {
  const metadata = [
    { icon: HiDeviceMobile, label: "Platform", value: "Android APK" },
    { icon: HiChip, label: "Version", value: appConfig.version },
    { icon: HiDownload, label: "File Size", value: appConfig.fileSize },
    { icon: HiCalendar, label: "Release Date", value: formatReleaseDate(appConfig.releaseDate) },
  ];

  return (
    <section id="download" className="section-padding relative">
      <div className="container-custom">
        {showHeading && (
          <SectionHeading
            eyebrow="Download"
            title="Get Pick for Android"
            description="Download the official APK directly from our website. No login, no payment — just tap and install."
          />
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl"
        >
          <div className="rounded-3xl glass-strong p-8 sm:p-10">
            <div className="grid gap-4 sm:grid-cols-2">
              {metadata.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 rounded-2xl bg-white/[0.03] p-4"
                >
                  <div className="rounded-xl bg-pick-green-500/15 p-3 text-pick-green-400">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-pick-gray-500">
                      {item.label}
                    </p>
                    <p className="text-sm font-semibold text-white">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-pick-blue-500/20 bg-pick-blue-500/5 p-4">
              <p className="text-sm text-pick-gray-300">
                <span className="font-semibold text-pick-blue-400">Compatibility: </span>
                Android {appConfig.minAndroidVersion}+ (Oreo and above)
              </p>
            </div>

            <div className="mt-8 flex justify-center">
              <DownloadButton size="lg" label="Download Pick APK" className="w-full sm:w-auto sm:min-w-[280px]" />
            </div>

            <p className="mt-4 text-center text-xs text-pick-gray-500">
              Direct download from{" "}
              <code className="rounded bg-white/5 px-1.5 py-0.5 text-pick-gray-400">
                {appConfig.downloadPath}
              </code>
            </p>
          </div>

          <div className="mt-10">
            <h3 className="mb-6 text-center text-xl font-semibold text-white">
              Installation Guide
            </h3>
            <ol className="space-y-4">
              {installationSteps.map((step, index) => (
                <li
                  key={index}
                  className="flex gap-4 rounded-2xl glass p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pick-green-500/20 text-sm font-bold text-pick-green-400">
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
