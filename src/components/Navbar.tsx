"use client";

import { Moon, Sun } from "lucide-react";
import { HERO_COPY, type Locale } from "@/lib/content";

interface NavbarProps {
  locale: Locale;
  dark: boolean;
  onLocaleChange: (locale: Locale) => void;
  onToggleTheme: () => void;
}

export function Navbar({
  locale,
  dark,
  onLocaleChange,
  onToggleTheme,
}: NavbarProps) {
  const copy = HERO_COPY[locale];

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl"
      style={{
        backgroundColor: "var(--bg-nav)",
        borderColor: "var(--border-hairline)",
        boxShadow: "var(--nav-shadow)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="text-[17px] font-bold tracking-[0.06em] uppercase"
          style={{ color: "var(--ink-primary)" }}
        >
          PICK
        </a>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language toggle */}
          <div
            role="group"
            aria-label="Language toggle"
            className="inline-flex items-center rounded-full border p-0.5 text-[11px] font-semibold"
            style={{
              borderColor: "var(--border-hairline)",
              backgroundColor: "var(--bg-surface)",
            }}
          >
            <button
              type="button"
              onClick={() => onLocaleChange("en")}
              aria-pressed={locale === "en"}
              className="rounded-full px-2.5 py-1 transition-all cursor-pointer"
              style={
                locale === "en"
                  ? {
                      backgroundColor: "var(--bg-node)",
                      color: "var(--ink-primary)",
                      boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
                    }
                  : { color: "var(--ink-secondary)" }
              }
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange("am")}
              aria-pressed={locale === "am"}
              className="rounded-full px-2.5 py-1 transition-all cursor-pointer"
              style={
                locale === "am"
                  ? {
                      backgroundColor: "var(--bg-node)",
                      color: "var(--ink-primary)",
                      boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
                    }
                  : { color: "var(--ink-secondary)" }
              }
            >
              አማ
            </button>
          </div>

          {/* Circular Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer"
            style={{
              borderColor: "var(--border-hairline)",
              backgroundColor: "var(--bg-node)",
              color: "var(--ink-primary)",
            }}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Outlined Download App pill */}
          <a
            href="#download"
            className="hidden sm:inline-flex items-center justify-center rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--btn-outline-bg)",
              color: "var(--ink-primary)",
            }}
          >
            {copy.navCta}
          </a>
        </div>
      </div>
    </header>
  );
}
