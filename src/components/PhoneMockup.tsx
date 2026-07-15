"use client";

import { motion } from "framer-motion";
import { appConfig } from "@/lib/app-config";

export function PhoneMockup() {
  return (
    <div className="relative">
      <motion.div
        className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-pick-green-600/25 to-pick-green-400/15 blur-2xl"
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative w-[280px] rounded-[2.5rem] border-[6px] border-pick-gray-700 bg-pick-gray-900 p-2 shadow-2xl shadow-black/50 sm:w-[320px]">
        <div className="absolute left-1/2 top-3 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-pick-gray-800" />

        <div className="overflow-hidden rounded-[2rem] bg-pick-gray-950">
          <video
            className="aspect-[9/19] w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label={`${appConfig.name} app preview`}
          >
            <source src={appConfig.videoPath} type="video/quicktime" />
            <source src={appConfig.videoPath} type="video/mp4" />
          </video>
        </div>
      </div>
    </div>
  );
}
