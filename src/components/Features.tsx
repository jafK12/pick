"use client";

import { motion } from "framer-motion";
import {
  HiShieldCheck,
  HiCreditCard,
  HiLightningBolt,
  HiBell,
  HiStar,
  HiSupport,
  HiFlag,
  HiShoppingBag,
} from "react-icons/hi";
import { features } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

const iconMap = {
  store: HiShoppingBag,
  shield: HiShieldCheck,
  payment: HiCreditCard,
  matching: HiLightningBolt,
  report: HiFlag,
  notifications: HiBell,
  star: HiStar,
  support: HiSupport,
} as const;

interface FeaturesProps {
  showHeading?: boolean;
  limit?: number;
}

export function Features({ showHeading = true, limit }: FeaturesProps) {
  const displayFeatures = limit ? features.slice(0, limit) : features;

  return (
    <section id="features" className="section-padding relative">
      <div className="container-custom">
        {showHeading && (
          <SectionHeading
            eyebrow="Features"
            title="Everything You Need in One App"
            description="Pick brings together powerful features to make finding and booking services effortless, safe, and enjoyable."
          />
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayFeatures.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];

            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group rounded-2xl glass p-6 transition-all duration-300 hover:border-pick-green-500/30 hover:bg-white/[0.07]"
              >
                <div className="mb-4 inline-flex rounded-xl bg-pick-green-500/15 p-3 text-pick-green-400 transition-colors group-hover:bg-pick-green-500/25">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-pick-gray-400">{feature.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
