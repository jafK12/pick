"use client";

import { Moon, Sun } from "lucide-react";
import { CONTENT, LOCALE_OPTIONS, type Locale } from "@/lib/content";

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
  const copy = CONTENT[locale];

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl"
      style={{
        backgroundColor: "var(--bg-nav)",
        borderColor: "var(--border-hairline)",
        boxShadow: "var(--nav-shadow)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
        <a
          href="#top"
          className="text-[16px] sm:text-[17px] font-bold tracking-[0.06em] uppercase shrink-0"
          style={{ color: "var(--ink-primary)" }}
        >
          PICK
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
          {/* 5-Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border p-0.5 text-[11px] font-semibold overflow-x-auto max-w-[232px] sm:max-w-none"
            style={{
              borderColor: "var(--border-hairline)",
              backgroundColor: "var(--bg-surface)",
            }}
          >
            {LOCALE_OPTIONS.map((opt) => {
              const active = locale === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLocaleChange(opt.code)}
                  aria-pressed={active}
                  title={opt.name}
                  className="rounded-full px-2 sm:px-2.5 py-1 transition-all cursor-pointer whitespace-nowrap shrink-0"
                  style={
                    active
                      ? {
                          backgroundColor: "var(--bg-node)",
                          color: "var(--ink-primary)",
                          boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
                        }
                      : { color: "var(--ink-secondary)" }
                  }
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Circular Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer"
            style={{
              borderColor: "var(--border-hairline)",
              backgroundColor: "var(--bg-node)",
              color: "var(--ink-primary)",
            }}
          >
            {dark ? <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
          </button>

          {/* Outlined Download App pill */}
          <a
            href="#download"
            className="hidden md:inline-flex items-center justify-center rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0"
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
