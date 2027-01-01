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
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C5C]"
          aria-label="PICK home"
        >
          <PickMark />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#334155] transition-colors hover:text-[#0F4C5C] whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label="Language toggle"
            className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => onLocaleChange("en")}
              aria-pressed={locale === "en"}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                locale === "en"
                  ? "bg-white text-[#0F4C5C] shadow-xs ring-1 ring-[#E2E8F0]"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange("am")}
              aria-pressed={locale === "am"}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                locale === "am"
                  ? "bg-white text-[#0F4C5C] shadow-xs ring-1 ring-[#E2E8F0]"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              አማ
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal("demo")}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0F4C5C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#16657A] whitespace-nowrap cursor-pointer"
          >
            Request MVP Demo
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#E2E8F0] p-2 text-[#334155] hover:bg-[#F8FAFC]"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#E2E8F0] bg-white lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0F4C5C]"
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
              className="mt-2 inline-flex sm:hidden items-center justify-center rounded-lg bg-[#0F4C5C] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#16657A]"
            >
              Request MVP Demo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
