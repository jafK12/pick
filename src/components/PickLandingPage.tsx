"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Camera, CheckCircle2, Wifi } from "lucide-react";
import {
  AUDIENCE_LINES,
  DOWNLOAD_LINKS,
  FEATURES,
  HERO_COPY,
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
import { InsurerPilotModal } from "./InsurerPilotModal";

const FEATURE_ICONS = [CheckCircle2, Camera, Wifi];

export function PickLandingPage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [dark, setDark] = useState(false);
  const [infoModal, setInfoModal] = useState<"android" | "web" | "privacy" | null>(null);
  const [insurerModal, setInsurerModal] = useState(false);

  const hero = HERO_COPY[locale];

  // Sync theme state from DOM on mount
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  // Scroll-reveal observer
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
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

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

  const handleDownload = (channel: "android" | "web") => {
    const url = channel === "android" ? DOWNLOAD_LINKS.androidUrl : DOWNLOAD_LINKS.webAppUrl;
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    setInfoModal(channel);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col">
      {/* 1. FROSTED-GLASS STICKY NAVBAR */}
      <Navbar
        locale={locale}
        dark={dark}
        onLocaleChange={setLocale}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
        {/* 2. HERO SECTION — Pure Centered Typography */}
        <section
          className="px-6 py-24 sm:py-32 lg:py-40"
          style={{ backgroundColor: "var(--bg-primary)" }}
        >
          <div className="mx-auto max-w-4xl text-center">
            <h1
              lang={locale}
              className={locale === "am" ? "text-hero-am" : "text-hero"}
            >
              {hero.headline}
            </h1>

            <p
              lang={locale}
              className="mx-auto mt-7 max-w-2xl text-[18px] sm:text-[20px] leading-[1.6]"
              style={{ color: "var(--ink-secondary)" }}
            >
              {hero.subtitle}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                id="download-android"
                href={DOWNLOAD_LINKS.androidUrl}
                download="PICK.apk"
                rel="noopener noreferrer"
                className="btn-pill-primary w-full sm:w-auto"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                id="open-web"
                href={DOWNLOAD_LINKS.webAppUrl || "#open-web"}
                onClick={(e) => {
                  if (!DOWNLOAD_LINKS.webAppUrl) {
                    e.preventDefault();
                    handleDownload("web");
                  }
                }}
                className="btn-pill-outline w-full sm:w-auto"
              >
                {hero.secondaryCta}
              </a>
            </div>

            <p
              lang={locale}
              className="mt-7 text-[13px]"
              style={{ color: "var(--ink-muted)" }}
            >
              {hero.caption}
            </p>
          </div>
        </section>

        {/* 3. HUB-AND-SPOKE EVIDENCE DIAGRAM BAND */}
        <section
          className="px-6 py-24 sm:py-32 lg:py-[136px] border-y"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          <div className="mx-auto max-w-5xl text-center reveal">
            <p className="text-eyebrow">VERIFIED DAMAGE REPORT</p>
            <h2 className="text-section-h2 mt-4">
              Everything your insurer asks for, captured once.
            </h2>
            <p
              className="mx-auto mt-5 max-w-2xl text-[18px] sm:text-[19px] leading-[1.6]"
              style={{ color: "var(--ink-secondary)" }}
            >
              PICK turns the chaotic first minutes after an accident or shop loss
              into one clean, tamper-evident digital claim file.
            </p>

            <HubAndSpokeDiagram />
          </div>
        </section>

        {/* 4. EDITORIAL MANIFESTO BAND */}
        <section
          className="px-6 py-24 sm:py-32 lg:py-[140px]"
          style={{ backgroundColor: "var(--bg-primary)" }}
        >
          <div className="mx-auto max-w-2xl text-left reveal">
            <h2 className="text-section-h2">
              Insurance should prove its value the moment something goes wrong.
            </h2>

            <div
              className="mt-9 space-y-6 text-[18px] sm:text-[20px] leading-[1.65]"
              style={{ color: "var(--ink-secondary)" }}
            >
              <p>
                Right after a car collision or shop damage in Addis Ababa, nobody
                knows every form, photo, or police report their insurer will ask
                for.
              </p>
              <p>
                Paper walk-ins and scattered WhatsApp photos leave files
                incomplete—triggering weeks of manual chasing while repair bills
                and business downtime pile up.
              </p>
              <p>
                PICK puts a guided checklist in your pocket. Capture live
                verified evidence, check completeness before sending, and hand
                your insurer a clean file on the first try.
              </p>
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
              Free for policyholders.
              <br />
              Built for Ethiopia.
            </p>
          </div>
        </section>

        {/* 5. WORKFLOW NODE-GRAPH BAND */}
        <section
          id="how-it-works"
          className="px-6 py-24 sm:py-32 lg:py-[136px] border-y scroll-mt-16"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          <div className="mx-auto max-w-6xl text-center reveal">
            <h2 className="text-section-h2">
              From incident to insurer review in one guided flow.
            </h2>

            <WorkflowNodeGraph />
          </div>
        </section>

        {/* 6. BORDERLESS 3-COLUMN FEATURE ROW */}
        <section
          className="px-6 py-24 sm:py-32 lg:py-[136px]"
          style={{ backgroundColor: "var(--bg-primary)" }}
        >
          <div className="mx-auto max-w-6xl grid gap-12 md:grid-cols-3 md:gap-10 reveal">
            {FEATURES.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx];
              return (
                <div key={feat.id} className="text-left">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full border"
                    style={{
                      borderColor: "var(--border-hairline)",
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

        {/* 7. NUMBERED ZIG-ZAG USE CASES */}
        <section
          className="px-6 py-24 sm:py-32 lg:py-[140px] border-y"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
          }}
        >
          <div className="mx-auto max-w-6xl">
            <h2 className="text-section-h2 max-w-2xl reveal">
              From the road to the storefront.
            </h2>

            <div className="mt-20 space-y-24 sm:space-y-28">
              {/* 01 */}
              <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16 reveal">
                <div>
                  <span
                    className="text-[13px] font-semibold tracking-[0.08em] tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    01
                  </span>
                  <h3
                    className="mt-3 text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em]"
                    style={{ color: "var(--ink-primary)" }}
                  >
                    Drivers &amp; Motorists
                  </h3>
                  <p
                    className="mt-4 text-[17px] sm:text-[18px] leading-[1.6]"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    Document vehicle damage, exact city/subcity/woreda, and police
                    reports right at the scene—no more repeated branch visits.
                  </p>
                </div>
                <MiniPipelineDiagram />
              </div>

              {/* 02 */}
              <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16 reveal">
                <div className="order-2 md:order-1">
                  <MiniBusinessHubDiagram />
                </div>
                <div className="order-1 md:order-2">
                  <span
                    className="text-[13px] font-semibold tracking-[0.08em] tabular-nums"
                    style={{ color: "var(--accent)" }}
                  >
                    02
                  </span>
                  <h3
                    className="mt-3 text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em]"
                    style={{ color: "var(--ink-primary)" }}
                  >
                    Shops, Cafés &amp; Small Businesses
                  </h3>
                  <p
                    className="mt-4 text-[17px] sm:text-[18px] leading-[1.6]"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    Protect your working capital. Retail shops, restaurants,
                    workshops, salons, and warehouses can submit clean property
                    and equipment loss files fast.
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
                    03
                  </span>
                  <h3
                    className="mt-3 text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em]"
                    style={{ color: "var(--ink-primary)" }}
                  >
                    Assisted &amp; Garage-Ready Intake
                  </h3>
                  <p
                    className="mt-4 text-[17px] sm:text-[18px] leading-[1.6]"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    Prefer help? Submit on your own, or complete a structured
                    report alongside your branch officer, broker, or repair
                    garage.
                  </p>
                </div>
                <MiniTreeDiagram />
              </div>
            </div>
          </div>
        </section>

        {/* 8. CENTERED AUDIENCE STATEMENT BAND */}
        <section
          className="px-6 py-24 sm:py-32 lg:py-[140px]"
          style={{ backgroundColor: "var(--bg-primary)" }}
        >
          <div className="mx-auto max-w-3xl text-center reveal">
            <h2 className="text-section-h2">
              Built for every policyholder who shouldn&apos;t have to chase their
              own claim.
            </h2>

            <div
              className="mt-12 space-y-3.5 text-[18px] sm:text-[20px] leading-[1.6]"
              style={{ color: "var(--ink-secondary)" }}
            >
              {AUDIENCE_LINES.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div
              className="mx-auto my-8 h-px w-12"
              style={{ backgroundColor: "var(--border-hairline)" }}
              aria-hidden="true"
            />

            <p
              className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em]"
              style={{ color: "var(--ink-primary)" }}
            >
              Your claim deserves a clean start.
            </p>
          </div>
        </section>

        {/* 9. DARK CLOSING DOWNLOAD CTA BAND (#101114) */}
        <section
          id="download"
          className="relative overflow-hidden bg-[#101114] px-6 py-24 sm:py-32 text-white scroll-mt-16"
        >
          {/* Subtle faint curved radial arcs */}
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
            <h2 className="text-[32px] sm:text-[48px] font-semibold tracking-[-0.03em] leading-[1.12] text-white">
              Be ready before an incident happens.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[18px] leading-[1.6] text-[#9ca3af]">
              Download PICK free today. Report damage cleanly whenever you need
              it.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={DOWNLOAD_LINKS.androidUrl}
                download="PICK.apk"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-medium text-[#111111] transition-transform hover:-translate-y-0.5 hover:bg-neutral-100 cursor-pointer"
              >
                <span>Download for Android</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => handleDownload("web")}
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/20 bg-transparent px-8 py-3.5 text-[15px] font-medium text-white transition-colors hover:border-white/50 cursor-pointer"
              >
                Open Web App
              </button>
            </div>

            <p className="mt-6 text-[13px] text-[#9ca3af]">
              ETB 0 forever for policyholders · Android &amp; Web
            </p>

            <div className="mt-16 pt-10 border-t border-white/10">
              <p className="text-[16px] font-bold tracking-[0.08em] uppercase text-white">
                PICK
              </p>
              <p className="mt-2 text-[14px] text-[#9ca3af]">
                Damage reported, ready on day one.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* 10. MINIMALIST FOOTER */}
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
              Free digital damage-reporting app for Ethiopian policyholders. PICK
              is a software tool, not a licensed insurance company.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-3 text-[13px]" style={{ color: "var(--ink-secondary)" }}>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href="#how-it-works" className="hover:underline underline-offset-4">
                How It Works
              </a>
              <a href="#download" className="hover:underline underline-offset-4">
                Download
              </a>
              <button
                type="button"
                onClick={() => setInfoModal("privacy")}
                className="hover:underline underline-offset-4 cursor-pointer"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => setInsurerModal(true)}
                className="hover:underline underline-offset-4 cursor-pointer"
              >
                For Insurers
              </button>
            </div>
            <p className="text-[12px]" style={{ color: "var(--ink-muted)" }}>
              © 2027 PICK. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <InfoModal mode={infoModal} onClose={() => setInfoModal(null)} />
      <InsurerPilotModal open={insurerModal} onClose={() => setInsurerModal(false)} />
    </div>
  );
}
