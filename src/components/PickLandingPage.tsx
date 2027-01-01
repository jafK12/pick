"use client";

import { useState } from "react";
import {
  Camera,
  Car,
  ChevronDown,
  ClipboardCheck,
  FileCheck2,
  Globe,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Wifi,
} from "lucide-react";
import {
  DOWNLOAD_LINKS,
  FAQ_ITEMS,
  HERO_COPY,
  REPORT_TYPES,
  STEPS,
  WHY_PICK,
  type Locale,
} from "@/lib/content";
import { Navbar } from "./Navbar";
import { PhoneMockup } from "./PhoneMockup";
import { DownloadModal } from "./DownloadModal";
import { InsurerPilotModal } from "./InsurerPilotModal";
import { PickMark } from "./PickMark";

const STEP_ICONS = [ClipboardCheck, Camera, ShieldCheck, Send];
const WHY_ICONS = [FileCheck2, ShieldCheck, Wifi, Sparkles];

export function PickLandingPage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [downloadModal, setDownloadModal] = useState<"android" | "web" | null>(null);
  const [insurerModal, setInsurerModal] = useState(false);

  const hero = HERO_COPY[locale];

  const handleDownloadClick = (channel: "android" | "web") => {
    const url = channel === "android" ? DOWNLOAD_LINKS.androidUrl : DOWNLOAD_LINKS.webAppUrl;
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    setDownloadModal(channel);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#334155]">
      <Navbar locale={locale} onLocaleChange={setLocale} />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative bg-white bg-arch-grid border-b border-slate-200/80 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(15,76,92,0.07),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(217,119,6,0.05),transparent_45%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C6DCE2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F4C5C] shadow-xs">
                  <span className="h-2 w-2 rounded-full bg-[#15803D]" aria-hidden="true" />
                  <span>{hero.eyebrow}</span>
                </div>

                <h1
                  lang={locale}
                  className={`mt-6 font-bold tracking-[-0.03em] text-[#0F172A] ${
                    locale === "am"
                      ? "text-3xl sm:text-4xl lg:text-[42px] leading-[1.32]"
                      : "text-3xl sm:text-5xl lg:text-[50px] leading-[1.1]"
                  }`}
                >
                  {hero.headline}
                </h1>

                <p
                  lang={locale}
                  className={`mt-5 max-w-xl text-[#334155] ${
                    locale === "am"
                      ? "text-base sm:text-[17px] leading-[1.75]"
                      : "text-base sm:text-lg leading-relaxed"
                  }`}
                >
                  {hero.subheadline}
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <a
                    id="download-android"
                    href="#download-android"
                    onClick={(e) => {
                      e.preventDefault();
                      handleDownloadClick("android");
                    }}
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#0F4C5C] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#16657A]"
                  >
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                    <span>{hero.androidCta}</span>
                  </a>
                  <a
                    id="open-web"
                    href="#open-web"
                    onClick={(e) => {
                      e.preventDefault();
                      handleDownloadClick("web");
                    }}
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F4C5C] hover:text-[#0F4C5C]"
                  >
                    <Globe className="h-5 w-5 text-[#0F4C5C]" aria-hidden="true" />
                    <span>{hero.webCta}</span>
                  </a>
                </div>

                <p
                  lang={locale}
                  className="mt-5 text-xs font-medium text-[#64748B]"
                >
                  {hero.microNote}
                </p>
              </div>

              <div className="lg:col-span-5">
                <PhoneMockup />
              </div>
            </div>
          </div>
        </section>

        {/* WHO IT'S FOR — WHAT YOU CAN REPORT */}
        <section
          id="who-its-for"
          className="bg-[#F8FAFC] border-b border-slate-200/80 scroll-mt-16"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C5C]">
                What You Can Report
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.025em] text-[#0F172A]">
                Built for everyday drivers and small businesses in Ethiopia.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {REPORT_TYPES.map((item) => {
                const Icon = item.id === "motor" ? Car : Store;
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 shadow-xs"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF5F7] text-[#0F4C5C] border border-[#C6DCE2]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                      {item.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F8FAFC] border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          id="how-it-works"
          className="bg-white border-b border-slate-200/80 scroll-mt-16"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C5C]">
                How It Works
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.025em] text-[#0F172A]">
                From incident to a ready-to-review claim file in 4 simple steps.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, idx) => {
                const Icon = STEP_ICONS[idx];
                const isHighlight = idx === 2;
                return (
                  <article
                    key={step.number}
                    className={`rounded-2xl border p-6 flex flex-col justify-between ${
                      isHighlight
                        ? "border-[#F3D19A] bg-[#FEF6E7]/50"
                        : "border-slate-200 bg-[#F8FAFC]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-bold tabular-nums px-2.5 py-1 rounded-full ${
                            isHighlight
                              ? "bg-[#D97706] text-white"
                              : "bg-white border border-slate-200 text-[#0F4C5C]"
                          }`}
                        >
                          Step {Number(step.number)}
                        </span>
                        <Icon
                          className={`h-5 w-5 ${
                            isHighlight ? "text-[#D97706]" : "text-[#0F4C5C]"
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-5 text-base font-bold text-[#0F172A]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                        {step.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* WHY USE PICK */}
        <section
          id="why-pick"
          className="bg-[#F8FAFC] border-b border-slate-200/80 scroll-mt-16"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C5C]">
                Why PICK
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.025em] text-[#0F172A]">
                Why use PICK instead of paper or WhatsApp?
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {WHY_PICK.map((item, idx) => {
                const Icon = WHY_ICONS[idx];
                return (
                  <article
                    key={item.id}
                    className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        item.id === "verified"
                          ? "bg-[#FEF6E7] border-[#F3D19A] text-[#D97706]"
                          : "bg-[#EEF5F7] border-[#C6DCE2] text-[#0F4C5C]"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#0F172A]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section
          id="faq"
          className="bg-white scroll-mt-16"
        >
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C5C]">
                FAQ
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F172A]">
                Common questions
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={item.question}
                    className="rounded-2xl border border-slate-200 bg-[#F8FAFC] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-[15px] font-semibold text-[#0F172A] cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#0F4C5C] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-200/70 bg-white px-5 py-4 text-sm leading-relaxed text-[#334155]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* BOTTOM DOWNLOAD CTA BANNER */}
        <section
          id="download"
          className="bg-[#0F4C5C] bg-arch-grid-dark text-white scroll-mt-16"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 text-center">
            <h2 className="mx-auto max-w-2xl text-2xl sm:text-4xl font-bold tracking-[-0.025em] leading-tight">
              Be ready before an incident happens. Download PICK today—free for
              policyholders.
            </h2>
            <p className="mt-4 text-sm text-teal-100/90">
              100% Free (ETB 0) · Works offline · Amharic &amp; English
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
              <button
                type="button"
                onClick={() => handleDownloadClick("android")}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-[#0F4C5C] transition-colors hover:bg-slate-100 cursor-pointer"
              >
                <Smartphone className="h-5 w-5" aria-hidden="true" />
                Download for Android
              </button>
              <button
                type="button"
                onClick={() => handleDownloadClick("web")}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-white/35 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15 cursor-pointer"
              >
                <Globe className="h-5 w-5" aria-hidden="true" />
                Open Web App
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* MINIMAL FOOTER */}
      <footer className="bg-[#092C36] text-slate-300 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="max-w-md">
              <PickMark inverted />
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-400">
                Free digital damage-reporting app for Ethiopian policyholders. PICK is a
                software tool, not a licensed insurer.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setInsurerModal(true)}
              className="self-start md:self-center text-xs text-slate-400 hover:text-white underline underline-offset-4 transition-colors cursor-pointer text-left"
            >
              Are you an NBE-licensed insurer? Learn about parallel pilot onboarding
            </button>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
            <p>ETB 0 for policyholders · Licensed insurers review and pay all claims.</p>
            <p>© {new Date().getFullYear()} PICK</p>
          </div>
        </div>
      </footer>

      <DownloadModal
        channel={downloadModal}
        onClose={() => setDownloadModal(null)}
      />
      <InsurerPilotModal
        open={insurerModal}
        onClose={() => setInsurerModal(false)}
      />
    </div>
  );
}
