"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { HERO_COPY, NAV_LINKS, type Locale } from "@/lib/content";
import { PickMark } from "./PickMark";

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function Navbar({ locale, onLocaleChange }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const copy = HERO_COPY[locale];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5 shrink-0" aria-label="PICK home">
          <PickMark />
          <span className="hidden sm:inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
            Claims Reporting App
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0F4C5C] whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Language toggle"
            className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-semibold"
          >
            <button
              type="button"
              onClick={() => onLocaleChange("en")}
              aria-pressed={locale === "en"}
              className={`rounded-full px-2.5 py-1 transition-all cursor-pointer ${
                locale === "en"
                  ? "bg-white text-[#0F4C5C] shadow-xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange("am")}
              aria-pressed={locale === "am"}
              className={`rounded-full px-2.5 py-1 transition-all cursor-pointer ${
                locale === "am"
                  ? "bg-white text-[#0F4C5C] shadow-xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              አማ
            </button>
          </div>

          <a
            href="#download"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0F4C5C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#16657A] whitespace-nowrap"
          >
            {copy.navDownload}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-full border border-slate-200 p-2 text-slate-700"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden px-5 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#download"
            onClick={() => setMenuOpen(false)}
            className="mt-2 block w-full rounded-full bg-[#0F4C5C] py-2.5 text-center text-sm font-semibold text-white"
          >
            {copy.navDownload}
          </a>
        </div>
      )}
    </header>
  );
}
