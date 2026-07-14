"use client";

import { motion } from "framer-motion";
import { appConfig } from "@/lib/app-config";

export function PhoneMockup() {
  return (
    <div className="relative">
      <motion.div
        className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-pick-green-500/20 to-pick-blue-500/20 blur-2xl"
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative w-[280px] rounded-[2.5rem] border-[6px] border-pick-gray-700 bg-pick-gray-900 p-2 shadow-2xl shadow-black/50 sm:w-[300px]">
        <div className="absolute left-1/2 top-3 h-6 w-24 -translate-x-1/2 rounded-full bg-pick-gray-800" />

        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-b from-pick-gray-800 to-pick-gray-900">
          <div className="flex items-center justify-between px-6 pb-2 pt-10">
            <div>
              <p className="text-xs text-pick-gray-500">Welcome to</p>
              <p className="text-lg font-bold text-white">{appConfig.name}</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pick-green-500/20">
              <span className="text-sm font-bold text-pick-green-400">P</span>
            </div>
          </div>

          <div className="px-4 pb-6">
            <div className="rounded-2xl glass-green p-4">
              <p className="text-xs font-medium text-pick-green-400">Featured</p>
              <p className="mt-1 text-sm font-semibold text-white">Find services near you</p>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {["Home Repair", "Cleaning", "Beauty", "Delivery"].map((service) => (
                <div
                  key={service}
                  className="rounded-xl glass p-3 text-center text-xs font-medium text-pick-gray-300"
                >
                  {service}
                </div>
              ))}
            </div>

            <div className="mt-3 space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl glass p-3">
                  <div className="h-8 w-8 rounded-lg bg-pick-green-500/20" />
                  <div className="flex-1">
                    <div className="h-2 w-20 rounded bg-pick-gray-600" />
                    <div className="mt-1.5 h-2 w-14 rounded bg-pick-gray-700" />
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <div key={star} className="h-1.5 w-1.5 rounded-full bg-pick-green-500/60" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
