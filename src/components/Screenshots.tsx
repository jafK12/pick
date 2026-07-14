"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

interface ScreenshotsProps {
  screenshots: string[];
}

export function Screenshots({ screenshots }: ScreenshotsProps) {
  if (screenshots.length === 0) {
    return (
      <section className="section-padding relative bg-pick-gray-900/50">
        <div className="container-custom">
          <SectionHeading
            eyebrow="Screenshots"
            title="See Pick in Action"
            description="Add screenshots to the public/screenshots/ folder and they will appear here automatically."
          />
          <div className="mx-auto max-w-md rounded-2xl glass p-8 text-center">
            <p className="text-sm text-pick-gray-400">
              No screenshots found. Place PNG, JPG, or WebP images in{" "}
              <code className="rounded bg-white/5 px-1.5 py-0.5 text-pick-green-400">
                public/screenshots/
              </code>
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding relative bg-pick-gray-900/50">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Screenshots"
          title="See Pick in Action"
          description="Explore the clean, intuitive interface designed for seamless service discovery and booking."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {screenshots.map((src, index) => (
            <motion.figure
              key={src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group overflow-hidden rounded-2xl glass transition-all duration-300 hover:border-pick-green-500/30"
            >
              <div className="relative aspect-[9/19] overflow-hidden">
                <Image
                  src={src}
                  alt={`Pick app screenshot ${index + 1}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
