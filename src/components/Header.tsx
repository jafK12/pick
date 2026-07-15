"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import { appConfig } from "@/lib/app-config";
import { navLinks } from "@/lib/content";
import { PickLogo } from "./PickLogo";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <nav
          className="mt-4 flex items-center justify-between rounded-2xl glass-strong px-4 py-3 sm:px-6"
          aria-label="Main navigation"
        >
          <Link href="/" className="flex items-center gap-2.5" aria-label={`${appConfig.name} home`}>
            <PickLogo className="h-9 w-9" />
            <span className="text-lg font-bold tracking-tight text-white">{appConfig.name}</span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "bg-pick-green-600/15 text-pick-green-400"
                      : "text-pick-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Link href="/download/" className="btn-primary px-4 py-2 text-xs rounded-xl">
              Download Apps
            </Link>
          </div>

          <button
            type="button"
            className="rounded-xl p-2 text-pick-gray-300 transition-colors hover:bg-white/5 hover:text-white md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <HiX className="h-6 w-6" /> : <HiMenu className="h-6 w-6" />}
          </button>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-2xl glass-strong p-4 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive(link.href)
                          ? "bg-pick-green-600/15 text-pick-green-400"
                          : "text-pick-gray-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-white/10 pt-4">
                <Link href="/download/" className="btn-primary w-full" onClick={() => setMobileOpen(false)}>
                  Download Apps
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
