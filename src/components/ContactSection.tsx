"use client";

import { motion } from "framer-motion";
import {
  HiMail,
  HiOutlineExternalLink,
} from "react-icons/hi";
import {
  FaTelegram,
  FaFacebook,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import { appConfig } from "@/lib/app-config";
import { SectionHeading } from "./SectionHeading";

const contactChannels = [
  {
    name: "Email",
    value: appConfig.contact.email,
    href: `mailto:${appConfig.contact.email}`,
    icon: HiMail,
    color: "text-pick-green-400",
    bg: "bg-pick-green-500/15",
  },
  {
    name: "Telegram",
    value: "@pickapp",
    href: appConfig.contact.telegram,
    icon: FaTelegram,
    color: "text-pick-blue-400",
    bg: "bg-pick-blue-500/15",
    external: true,
  },
  {
    name: "Facebook",
    value: "Pick App",
    href: appConfig.contact.facebook,
    icon: FaFacebook,
    color: "text-pick-blue-400",
    bg: "bg-pick-blue-500/15",
    external: true,
  },
  {
    name: "LinkedIn",
    value: "Pick App",
    href: appConfig.contact.linkedin,
    icon: FaLinkedin,
    color: "text-pick-blue-400",
    bg: "bg-pick-blue-500/15",
    external: true,
  },
  {
    name: "GitHub",
    value: "pickapp",
    href: appConfig.contact.github,
    icon: FaGithub,
    color: "text-pick-gray-300",
    bg: "bg-white/10",
    external: true,
  },
];

interface ContactSectionProps {
  showHeading?: boolean;
}

export function ContactSection({ showHeading = true }: ContactSectionProps) {
  return (
    <section id="contact" className="section-padding relative">
      <div className="container-custom">
        {showHeading && (
          <SectionHeading
            eyebrow="Contact"
            title="Get in Touch"
            description="Have questions, feedback, or need support? We'd love to hear from you."
          />
        )}

        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contactChannels.map((channel, index) => (
            <motion.a
              key={channel.name}
              href={channel.href}
              target={channel.external ? "_blank" : undefined}
              rel={channel.external ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group flex items-center gap-4 rounded-2xl glass p-5 transition-all duration-300 hover:border-pick-green-500/30 hover:bg-white/[0.07]"
            >
              <div className={`rounded-xl ${channel.bg} p-3 ${channel.color}`}>
                <channel.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium uppercase tracking-wider text-pick-gray-500">
                  {channel.name}
                </p>
                <p className="truncate text-sm font-semibold text-white group-hover:text-pick-green-400">
                  {channel.value}
                </p>
              </div>
              {channel.external && (
                <HiOutlineExternalLink
                  className="h-4 w-4 shrink-0 text-pick-gray-600 transition-colors group-hover:text-pick-gray-400"
                  aria-hidden="true"
                />
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
