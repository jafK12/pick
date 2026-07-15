"use client";

import { motion } from "framer-motion";
import { howItWorksSteps } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function HowItWorks() {
  return (
    <section className="section-padding relative bg-pick-gray-900/50">
      <div className="container-custom">
        <SectionHeading
          eyebrow="How It Works"
          title="Get Started in Minutes"
          description="From download to your first booking — Pick and Pick'er make it simple every step of the way."
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-pick-green-500/50 via-pick-green-400/30 to-transparent md:left-1/2 md:block md:-translate-x-px" />

          <div className="space-y-8">
            {howItWorksSteps.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`relative flex flex-col gap-4 md:flex-row md:items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div
                    className={`rounded-2xl glass p-6 ${
                      index % 2 === 0 ? "md:ml-auto md:max-w-sm" : "md:mr-auto md:max-w-sm"
                    }`}
                  >
                    <span className="text-xs font-semibold uppercase tracking-widest text-pick-green-400">
                      Step {item.step}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-pick-gray-400">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex shrink-0 items-center justify-center md:w-12">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pick-green-600 to-pick-green-400 text-lg font-bold text-white shadow-lg shadow-pick-green-600/30">
                    {item.step}
                  </div>
                </div>

                <div className="hidden flex-1 md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
