"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  Building2,
  Camera,
  Globe,
  Smartphone,
  Wifi,
  Wrench,
} from "lucide-react";
import {
  CONTENT,
  DOWNLOAD_LINKS,
  LANGUAGES_BADGE,
  type Locale,
} from "@/lib/content";
import { Navbar } from "./Navbar";
import {
  HubAndSpokeDiagram,
  MiniBusinessHubDiagram,
  MiniPipelineDiagram,
  MiniTreeDiagram,
  WorkflowNodeGraph,
} from "./NodeDiagrams";
import { InfoModal } from "./InfoModal";

const NETWORK_ICONS = [Smartphone, Building2, Wrench];
const FEATURE_ICONS = [Camera, Activity, Wifi];

export function PickLandingPage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [dark, setDark] = useState(false);
  const [infoMode, setInfoMode] = useState<"privacy" | "insurers" | null>(null);

  const isEthiopic = locale === "am" || locale === "ti";
  const t = CONTENT[locale];

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    try {
      const saved = localStorage.getItem("pick-locale") as Locale | null;
      if (saved && saved in CONTENT) setLocale(saved);
    } catch {
      /* ignore storage restrictions */
    }
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const handleLocaleChange = (next: Locale) => {
    setLocale(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("pick-locale", next);
    } catch {
      /* ignore storage restrictions */
    }
  };

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("pick-theme", next ? "dark" : "light");
    } catch {
      /* ignore storage restrictions */
    }
  };

  return (
    <div id="top" lang={locale} className="min-h-screen flex flex-col">
      {/* 1. FROSTED-GLASS STICKY NAVBAR */}
      <Navbar
        locale={locale}
        dark={dark}
        onLocaleChange={handleLocaleChange}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
        {/* 2. HERO SECTION — Pure Centered Typography */}
        <section
          className="px-6 py-24 sm:py-32 lg:py-36"
          style={{ backgroundColor: "var(--bg-primary)" }}
        >
          <div className="mx-auto max-w-4xl text-center">
            <h1 className={isEthiopic ? "text-hero-am" : "text-hero"}>
              {t.hero.headline}
            </h1>

            <p
              className="mx-auto mt-7 max-w-2xl text-[18px] sm:text-[20px] leading-[1.6]"
              style={{ color: "var(--ink-secondary)" }}
            >
              {t.hero.subtitle}
            </p>

            <div className="mt-10 flex items-center justify-center">
              <a
                id="download-android"
                href={DOWNLOAD_LINKS.androidUrl}
                download="PICK.apk"
                rel="noopener noreferrer"
                className="btn-pill-primary w-full sm:w-auto"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p
              className="mt-7 text-[13px]"
              style={{ color: "var(--ink-muted)" }}
            >
              {t.hero.caption}
            </p>

            {/* 5-Language Availability Pill */}
            <div className="mt-6 flex justify-center">
              <span
                className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[12px] font-medium"
                style={{
                  borderColor: "var(--border-hairline)",
                  backgroundColor: "var(--bg-surface)",
                  color: "var(--ink-secondary)",
                }}
              >
                <Globe
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: "var(--accent)" }}
                  aria-hidden="true"
                />
                <span>{LANGUAGES_BADGE}</span>
              </span>
            </div>
          </div>
        </section>

        {/* 3. ONE CONNECTED CLAIMS NETWORK (3-Part Minimal Strip) */}
        <section
          className="px-6 py-20 sm:py-24 border-y"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          <div className="mx-auto max-w-6xl reveal">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-eyebrow">{t.network.eyebrow}</p>
              <h2 className="text-section-h2 mt-3">{t.network.title}</h2>
            </div>

            <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-10">
              {t.network.items.map((item, idx) => {
                const Icon = NETWORK_ICONS[idx];
                return (
                  <div key={idx} className="flex flex-col items-start text-left">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border"
                        style={{
                          borderColor: "var(--border-hairline)",
                          backgroundColor: "var(--bg-node)",
                          color: "var(--accent)",
                        }}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <span
                        className="text-[12px] font-semibold tabular-nums tracking-[0.08em]"
                        style={{ color: "var(--accent)" }}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <h3
                      className="mt-5 text-[20px] sm:text-[21px] font-semibold tracking-[-0.02em]"
                      style={{ color: "var(--ink-primary)" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-2.5 text-[15.5px] sm:text-[16px] leading-[1.6]"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. HUB-AND-SPOKE EVIDENCE DIAGRAM BAND */}
        <section
          className="px-6 py-24 sm:py-32 lg:py-[132px]"
          style={{ backgroundColor: "var(--bg-primary)" }}
        >
          <div className="mx-auto max-w-5xl text-center reveal">
            <p className="text-eyebrow">{t.hub.eyebrow}</p>
            <h2 className="text-section-h2 mt-4">{t.hub.title}</h2>
            <p
              className="mx-auto mt-5 max-w-2xl text-[18px] sm:text-[19px] leading-[1.6]"
              style={{ color: "var(--ink-secondary)" }}
            >
              {t.hub.subtitle}
            </p>

            <HubAndSpokeDiagram center={t.hub.center} spokes={t.hub.spokes} />
          </div>
        </section>

        {/* 5. EDITORIAL MANIFESTO BAND */}
        <section
          className="px-6 py-24 sm:py-32 lg:py-[132px] border-y"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          <div className="mx-auto max-w-2xl text-left reveal">
            <h2 className="text-section-h2">{t.manifesto.title}</h2>

            <div
              className="mt-9 space-y-6 text-[18px] sm:text-[20px] leading-[1.65]"
              style={{ color: "var(--ink-secondary)" }}
            >
              {t.manifesto.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div
              className="my-10 h-px w-full"
              style={{ backgroundColor: "var(--border-hairline)" }}
              aria-hidden="true"
            />

            <p
              className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-[1.35]"
              style={{ color: "var(--ink-primary)" }}
            >
              {t.manifesto.closerLine1}
              <br />
              {t.manifesto.closerLine2}
            </p>
          </div>
        </section>

        {/* 6. WORKFLOW NODE-GRAPH BAND */}
        <section
          id="how-it-works"
          className="px-6 py-24 sm:py-32 lg:py-[132px] scroll-mt-16"
          style={{ backgroundColor: "var(--bg-primary)" }}
        >
          <div className="mx-auto max-w-6xl text-center reveal">
            <h2 className="text-section-h2">{t.workflow.title}</h2>
            <WorkflowNodeGraph
              start={t.workflow.start}
              pills={t.workflow.pills}
              end={t.workflow.end}
            />
          </div>
        </section>

        {/* 7. BORDERLESS 3-COLUMN FEATURE ROW */}
        <section
          className="px-6 py-24 sm:py-32 lg:py-[128px] border-y"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          <div className="mx-auto max-w-6xl grid gap-12 md:grid-cols-3 md:gap-10 reveal">
            {t.features.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx];
              return (
                <div key={feat.id} className="text-left">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full border"
                    style={{
                      borderColor: "var(--border-hairline)",
                      backgroundColor: "var(--bg-node)",
                      color: "var(--accent)",
                    }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <h3
                    className="mt-6 text-[21px] sm:text-[22px] font-semibold tracking-[-0.02em]"
                    style={{ color: "var(--ink-primary)" }}
                  >
                    {feat.title}
                  </h3>
                  <p
                    className="mt-3 text-[16px] sm:text-[17px] leading-[1.6]"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 8. NUMBERED ZIG-ZAG USE CASES */}
        <section
          className="px-6 py-24 sm:py-32 lg:py-[136px]"
          style={{ backgroundColor: "var(--bg-primary)" }}
        >
          <div className="mx-auto max-w-6xl">
            <h2 className="text-section-h2 max-w-2xl reveal">
              {t.useCases.title}
            </h2>

            <div className="mt-20 space-y-24 sm:space-y-28">
              {/* 01 */}
              <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16 reveal">
                <div>
                  <span
                    className="text-[13px] font-semibold tracking-[0.08em] tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    {t.useCases.items[0].num}
                  </span>
                  <h3
                    className="mt-3 text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em]"
                    style={{ color: "var(--ink-primary)" }}
                  >
                    {t.useCases.items[0].title}
                  </h3>
                  <p
                    className="mt-4 text-[17px] sm:text-[18px] leading-[1.6]"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {t.useCases.items[0].description}
                  </p>
                </div>
                <MiniPipelineDiagram nodes={t.useCases.items[0].nodes} />
              </div>

              {/* 02 */}
              <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16 reveal">
                <div className="order-2 md:order-1">
                  <MiniBusinessHubDiagram
                    center={t.useCases.items[1].center}
                    spokes={t.useCases.items[1].spokes}
                  />
                </div>
                <div className="order-1 md:order-2">
                  <span
                    className="text-[13px] font-semibold tracking-[0.08em] tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    {t.useCases.items[1].num}
                  </span>
                  <h3
                    className="mt-3 text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em]"
                    style={{ color: "var(--ink-primary)" }}
                  >
                    {t.useCases.items[1].title}
                  </h3>
                  <p
                    className="mt-4 text-[17px] sm:text-[18px] leading-[1.6]"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {t.useCases.items[1].description}
                  </p>
                </div>
              </div>

              {/* 03 */}
              <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16 reveal">
                <div>
                  <span
                    className="text-[13px] font-semibold tracking-[0.08em] tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    {t.useCases.items[2].num}
                  </span>
                  <h3
                    className="mt-3 text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em]"
                    style={{ color: "var(--ink-primary)" }}
                  >
                    {t.useCases.items[2].title}
                  </h3>
                  <p
                    className="mt-4 text-[17px] sm:text-[18px] leading-[1.6]"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {t.useCases.items[2].description}
                  </p>
                </div>
                <MiniTreeDiagram
                  sources={t.useCases.items[2].sources}
                  target={t.useCases.items[2].target}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 9. CENTERED AUDIENCE STATEMENT BAND — EXACT 5-LANGUAGE COPY */}
        <section
          className="px-6 py-24 sm:py-32 lg:py-[140px] border-t"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          <div className="mx-auto max-w-3xl text-center reveal">
            <h2 className="text-section-h2">{t.audience.headline}</h2>

            <div
              className="mt-12 space-y-4 text-[18px] sm:text-[20px] leading-[1.65]"
              style={{ color: "var(--ink-secondary)" }}
            >
              {t.audience.lines.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>

            <div
              className="mx-auto my-9 h-px w-12"
              style={{ backgroundColor: "var(--border-strong)" }}
              aria-hidden="true"
            />

            <p
              className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em]"
              style={{ color: "var(--ink-primary)" }}
            >
              {t.audience.closing}
            </p>
          </div>
        </section>

        {/* 10. DARK CLOSING DOWNLOAD CTA BAND (#101114) */}
        <section
          id="download"
          className="relative overflow-hidden bg-[#101114] px-6 py-24 sm:py-32 text-white scroll-mt-16"
        >
          <svg
            viewBox="0 0 1200 600"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <circle cx="600" cy="300" r="240" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            <circle cx="600" cy="300" r="380" stroke="rgba(54,92,245,0.16)" strokeWidth="1" />
            <circle cx="600" cy="300" r="520" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          </svg>

          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="text-[32px] sm:text-[48px] font-semibold tracking-[-0.03em] leading-[1.15] text-white">
              {t.closingCta.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[18px] leading-[1.6] text-[#9ca3af]">
              {t.closingCta.subtitle}
            </p>

            <div className="mt-10 flex items-center justify-center">
              <a
                href={DOWNLOAD_LINKS.androidUrl}
                download="PICK.apk"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-medium text-[#111111] transition-transform hover:-translate-y-0.5 hover:bg-neutral-100 cursor-pointer"
              >
                <span>{t.closingCta.button}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-6 text-[13px] text-[#9ca3af]">
              {t.closingCta.helper}
            </p>

            <div className="mt-16 pt-10 border-t border-white/10">
              <p className="text-[16px] font-bold tracking-[0.08em] uppercase text-white">
                PICK
              </p>
              <p className="mt-2 text-[14px] text-[#9ca3af]">
                {t.closingCta.tagline}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* 11. MINIMALIST FOOTER */}
      <footer
        className="border-t py-14 px-6 sm:px-8"
        style={{
          backgroundColor: "var(--bg-primary)",
          borderColor: "var(--border-hairline)",
        }}
      >
        <div className="mx-auto max-w-6xl flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-md">
            <p
              className="text-[15px] font-bold tracking-[0.06em] uppercase"
              style={{ color: "var(--ink-primary)" }}
            >
              PICK
            </p>
            <p
              className="mt-2 text-[13px] leading-relaxed"
              style={{ color: "var(--ink-secondary)" }}
            >
              {t.footer.description}
            </p>
          </div>

          <div
            className="flex flex-col sm:items-end gap-3 text-[13px]"
            style={{ color: "var(--ink-secondary)" }}
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href="#how-it-works" className="hover:underline underline-offset-4">
                {t.footer.howItWorks}
              </a>
              <a href="#download" className="hover:underline underline-offset-4">
                {t.footer.download}
              </a>
              <button
                type="button"
                onClick={() => setInfoMode("privacy")}
                className="hover:underline underline-offset-4 cursor-pointer"
              >
                {t.footer.privacy}
              </button>
              <button
                type="button"
                onClick={() => setInfoMode("insurers")}
                className="hover:underline underline-offset-4 cursor-pointer"
              >
                {t.footer.forInsurers}
              </button>
            </div>
            <p className="text-[12px]" style={{ color: "var(--ink-muted)" }}>
              {t.footer.copyright}
            </p>
          </div>
        </div>
      </footer>

      <InfoModal
        open={infoMode !== null}
        title={infoMode === "insurers" ? t.modals.insurersTitle : t.modals.privacyTitle}
        body={infoMode === "insurers" ? t.modals.insurersBody : t.modals.privacyBody}
        closeLabel={t.modals.close}
        onClose={() => setInfoMode(null)}
      />
    </div>
  );
}
