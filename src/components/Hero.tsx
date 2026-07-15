"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HiArrowDown } from "react-icons/hi";
import { appConfig } from "@/lib/app-config";
import { AnimatedBackground } from "./AnimatedBackground";
import { DownloadButton } from "./DownloadButton";
import { PickLogo } from "./PickLogo";
import { PhoneMockup } from "./PhoneMockup";

export function Hero() {
  const { user, agent } = appConfig.apps;

  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24">
      <AnimatedBackground />

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-3 rounded-2xl glass-green px-4 py-2">
              <PickLogo className="h-8 w-8" />
              <span className="text-sm font-medium text-pick-green-400">
                Two apps. One platform. Android ready.
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient">One Platform.</span>
              <br />
              <span className="text-white">Endless Services.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-pick-gray-300 sm:text-lg">
              {appConfig.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <DownloadButton app={user} size="lg" label="Download Pick" />
              <DownloadButton app={agent} size="lg" label="Download Pick'er" variant="accent" />
              <Link href="/features/" className="btn-secondary">
                Learn More
                <HiArrowDown className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-pick-gray-400">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-pick-green-400" />
                Pick v{user.version}
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-pick-green-500" />
                Pick&apos;er v{agent.version}
              </span>
              <span>Android {appConfig.minAndroidVersion}+</span>
              <span>Free Download</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
