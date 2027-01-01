"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, type InquiryType, type Locale } from "@/lib/content";
import { PickMark } from "./PickMark";

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onOpenModal: (type: InquiryType) => void;
}

export function Navbar({ locale, onLocaleChange, onOpenModal }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="PICK home">
          <PickMark />
          <span className="hidden md:inline-block h-4 w-px bg-slate-200" aria-hidden="true" />
          <span className="hidden md:inline-block text-xs font-medium text-slate-500">
            Digital FNOL · Ethiopia
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium text-slate-600 transition-colors hover:text-[#0F4C5C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-semibold"
          >
            <button
              type="button"
              onClick={() => onLocaleChange("en")}
              aria-pressed={locale === "en"}
              className={`rounded-full px-2.5 py-1 transition-all cursor-pointer ${
                locale === "en"
                  ? "bg-white text-[#0F4C5C] shadow-sm"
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
                  ? "bg-white text-[#0F4C5C] shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              አማ
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal("demo")}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0F4C5C] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#16657A] cursor-pointer"
          >
            Request Demo
          </button>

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
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenModal("demo");
            }}
            className="mt-2 w-full rounded-full bg-[#0F4C5C] py-2.5 text-sm font-semibold text-white"
          >
            Request Demo
          </button>
        </div>
      )}
    </header>
  );
}
