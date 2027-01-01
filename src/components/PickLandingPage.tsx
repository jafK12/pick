"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Building2,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  Landmark,
  Lock,
  MapPin,
  Minus,
  Scale,
  Send,
  ShieldCheck,
  Star,
  UserCheck,
  X,
} from "lucide-react";
import {
  COMPARISON_ROWS,
  COMPLIANCE_ITEMS,
  CONVERSION_GATES,
  HERO_COPY,
  MARKET_METRICS,
  NAV_LINKS,
  PIPELINE_STAGES,
  type InquiryType,
  type Locale,
} from "@/lib/content";
import { Navbar } from "./Navbar";
import { HeroMockup } from "./HeroMockup";
import { RoiCalculator } from "./RoiCalculator";
import { DemoModal } from "./DemoModal";
import { PickMark } from "./PickMark";

const STAGE_ICONS = [
  ClipboardCheck,
  MapPin,
  FileText,
  Camera,
  ShieldCheck,
  Lock,
  UserCheck,
  Send,
];

const COMPLIANCE_ICONS = [ShieldCheck, Lock, Scale, Landmark];

export function PickLandingPage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [selectedStage, setSelectedStage] = useState<number>(4);
  const [modalOpen, setModalOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<InquiryType>("demo");

  const hero = HERO_COPY[locale];
  const activeStage =
    PIPELINE_STAGES.find((stage) => stage.step === selectedStage) ?? PIPELINE_STAGES[3];

  const openModal = (type: InquiryType) => {
    setInquiryType(type);
    setModalOpen(true);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#334155]">
      <Navbar
        locale={locale}
        onLocaleChange={setLocale}
        onOpenModal={openModal}
      />

      <main className="flex-1">
        {/* 2. HERO SECTION (2-Column Split) */}
        <section className="bg-white border-b border-[#E2E8F0]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C6DCE2] bg-[#EEF5F7] px-3 py-1 text-xs font-semibold text-[#0F4C5C]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>{hero.eyebrow}</span>
                </div>

                <h1
                  lang={locale}
                  className={`mt-5 font-bold tracking-[-0.03em] text-[#0F172A] ${
                    locale === "am"
                      ? "text-3xl sm:text-4xl lg:text-[40px] leading-[1.35]"
                      : "text-3xl sm:text-4xl lg:text-[46px] leading-[1.12]"
                  }`}
                >
                  {hero.headline}
                </h1>

                <p
                  lang={locale}
                  className={`mt-5 text-[#334155] max-w-xl ${
                    locale === "am"
                      ? "text-base sm:text-[17px] leading-[1.75]"
                      : "text-base sm:text-lg leading-relaxed"
                  }`}
                >
                  {hero.subheadline}
                </p>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => openModal("demo")}
                    className="inline-flex items-center justify-center rounded-lg bg-[#0F4C5C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#16657A] cursor-pointer"
                  >
                    {hero.primaryCta}
                  </button>
                  <a
                    href="#pilot"
                    className="inline-flex items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F4C5C] hover:text-[#0F4C5C]"
                  >
                    {hero.secondaryCta}
                  </a>
                </div>

                <p
                  lang={locale}
                  className="mt-5 text-xs font-medium text-[#64748B] leading-relaxed"
                >
                  {hero.microTrust}
                </p>
              </div>

              <div className="lg:col-span-6">
                <HeroMockup />
              </div>
            </div>
          </div>
        </section>

        {/* 3. NATIONAL MARKET CONTEXT STRIP */}
        <section
          aria-label="Ethiopian insurance market context"
          className="bg-[#F8FAFC] border-b border-[#E2E8F0]"
        >
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
              <span className="font-semibold text-[#0F172A]">
                Ethiopian Insurance Market Context
              </span>
              <span>
                Built for compatibility with Ethiopian Insurance Corporation (EIC) &amp;
                private insurers — no insurer contract signed yet
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MARKET_METRICS.map((metric) => {
                const valueColor =
                  metric.tone === "teal"
                    ? "text-[#0F4C5C]"
                    : metric.tone === "amber"
                      ? "text-[#D97706]"
                      : metric.tone === "green"
                        ? "text-[#15803D]"
                        : "text-[#0F172A]";

                return (
                  <div
                    key={metric.value}
                    className="rounded-xl border border-[#E2E8F0] bg-white p-5"
                  >
                    <p
                      className={`text-2xl sm:text-[28px] font-bold tracking-[-0.025em] tabular-nums ${valueColor}`}
                    >
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#0F172A]">
                      {metric.label}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                      {metric.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. THE PROBLEM WE SOLVE */}
        <section id="problem" className="bg-white border-b border-[#E2E8F0] scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="max-w-3xl">
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-[-0.025em] text-[#0F172A] leading-tight">
                Claims are where insurance proves its value—and where manual intake
                breaks down.
              </h2>
              <p className="mt-3 text-base text-[#64748B] leading-relaxed">
                Across motor and commercial MSME lines, settlement delays and fraud
                exposure begin in the first hour after a loss—before a claims officer
                ever sees the file.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-[#E2E8F0] border-l-4 border-l-[#0F4C5C] bg-[#F8FAFC] p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C6DCE2] bg-white text-[#0F4C5C]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0F172A]">
                    Incomplete Files &amp; Slow Recovery
                  </h3>
                </div>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                  Walk-in forms, phone calls, and scattered messaging photos leave
                  policyholders guessing which documents are required, causing weeks of
                  manual follow-ups that stall MSME working capital (retail shops, cafés,
                  workshops, small manufacturers).
                </p>
              </article>

              <article className="rounded-2xl border border-[#E2E8F0] border-l-4 border-l-[#D97706] bg-[#F8FAFC] p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F3D19A] bg-white text-[#D97706]">
                    <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0F172A]">
                    Unverified Evidence &amp; Claims Leakage
                  </h3>
                </div>
                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                  Messaging apps strip EXIF metadata and make recycled damage photos or
                  altered receipts easy to slip through—driving up loss ratios across
                  high-volume motor portfolios and 839+ insurer branches nationwide.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 5. EIGHT-STAGE GUIDED FNOL PIPELINE */}
        <section
          id="how-it-works"
          className="bg-[#F8FAFC] border-b border-[#E2E8F0] scroll-mt-16"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-3xl">
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-[-0.025em] text-[#0F172A] leading-tight">
                  How PICK Works: 8 Stages From Incident to Transparent Resolution
                </h2>
                <p className="mt-3 text-base text-[#64748B] leading-relaxed">
                  Select any stage to inspect its operational role. Stages 4 and 5 form
                  PICK&apos;s evidentiary-integrity and pre-submission readiness moat.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#F3D19A] bg-[#FEF6E7] px-3 py-1 text-xs font-semibold text-[#92400E] whitespace-nowrap">
                <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                Anti-Fraud &amp; Readiness Core
              </span>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PIPELINE_STAGES.map((stage, idx) => {
                const Icon = STAGE_ICONS[idx];
                const isSelected = selectedStage === stage.step;

                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setSelectedStage(stage.step)}
                    aria-pressed={isSelected}
                    className={`text-left rounded-xl border p-5 transition-colors flex flex-col justify-between cursor-pointer ${
                      stage.isMoat
                        ? isSelected
                          ? "border-[#D97706] bg-[#FEF6E7]/70 ring-1 ring-[#D97706]"
                          : "border-[#F3D19A] bg-white hover:bg-[#FEF6E7]/40"
                        : isSelected
                          ? "border-[#0F4C5C] bg-[#EEF5F7]/70 ring-1 ring-[#0F4C5C]"
                          : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold tabular-nums ${
                            stage.isMoat
                              ? "bg-[#FEF6E7] text-[#92400E] border border-[#F3D19A]"
                              : "bg-[#EEF5F7] text-[#0F4C5C] border border-[#C6DCE2]"
                          }`}
                        >
                          {stage.step}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {stage.isMoat && (
                            <Star
                              className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]"
                              aria-label="Key differentiator"
                            />
                          )}
                          <Icon
                            className={`h-4 w-4 ${
                              stage.isMoat ? "text-[#D97706]" : "text-[#0F4C5C]"
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      <h3 className="mt-4 text-sm font-semibold text-[#0F172A]">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#334155]">
                        {stage.summary}
                      </p>
                    </div>

                    {stage.tag && (
                      <div className="mt-4 pt-3 border-t border-[#F3D19A]/70">
                        <span className="inline-flex items-center rounded bg-[#FEF6E7] px-2 py-0.5 text-[10px] font-semibold text-[#92400E]">
                          {stage.tag}
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active stage detail panel */}
            <div className="mt-6 rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0F4C5C]">
                  Stage {activeStage.step} of 8 — {activeStage.title}
                  {activeStage.isMoat ? " ★" : ""}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#334155] max-w-4xl">
                  {activeStage.detail}
                </p>
              </div>
              {activeStage.isMoat && (
                <span className="inline-flex shrink-0 self-start sm:self-center items-center gap-1.5 rounded-full border border-[#F3D19A] bg-[#FEF6E7] px-3 py-1 text-xs font-semibold text-[#92400E]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
                  {activeStage.tag}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* 6. WHY PICK IS NOT A GOOGLE FORM OR WHATSAPP BOT */}
        <section
          id="anti-fraud"
          className="bg-white border-b border-[#E2E8F0] scroll-mt-16"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="max-w-3xl">
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-[-0.025em] text-[#0F172A] leading-tight">
                Why PICK Is Not a Google Form or WhatsApp Bot
              </h2>
              <p className="mt-3 text-base text-[#64748B] leading-relaxed">
                Generic messaging channels and web forms collect files without verifying
                integrity, enforcing Ethiopian claim rules, or maintaining sovereign audit
                trails.
              </p>
            </div>

            <div className="mt-10 overflow-x-auto rounded-2xl border border-[#CBD5E1] bg-white">
              <table className="w-full min-w-[740px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                    <th className="py-4 px-5 text-xs font-semibold text-[#0F172A] w-[22%]">
                      Capability
                    </th>
                    <th className="py-4 px-5 text-xs font-semibold text-[#64748B] w-[24%]">
                      WhatsApp / Telegram
                    </th>
                    <th className="py-4 px-5 text-xs font-semibold text-[#64748B] w-[22%]">
                      Google Form
                    </th>
                    <th className="py-4 px-5 text-xs font-semibold text-[#0F4C5C] bg-[#EEF5F7] border-l border-[#C6DCE2] w-[32%]">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-[#0F4C5C]" aria-hidden="true" />
                        PICK Platform
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.capability} className="align-top">
                      <th className="py-4 px-5 font-semibold text-[#0F172A]">
                        {row.capability}
                      </th>
                      <td className="py-4 px-5 text-[#64748B]">
                        <span className="inline-flex items-start gap-2">
                          <X
                            className="h-4 w-4 mt-0.5 shrink-0 text-[#94A3B8]"
                            aria-hidden="true"
                          />
                          <span>{row.whatsapp}</span>
                        </span>
                      </td>
                      <td className="py-4 px-5 text-[#64748B]">
                        <span className="inline-flex items-start gap-2">
                          <Minus
                            className="h-4 w-4 mt-0.5 shrink-0 text-[#94A3B8]"
                            aria-hidden="true"
                          />
                          <span>{row.googleForm}</span>
                        </span>
                      </td>
                      <td className="py-4 px-5 font-medium text-[#0F172A] bg-[#EEF5F7]/50 border-l border-[#C6DCE2]">
                        <span className="inline-flex items-start gap-2">
                          <CheckCircle2
                            className="h-4 w-4 mt-0.5 shrink-0 text-[#15803D]"
                            aria-hidden="true"
                          />
                          <span>{row.pick}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 7. INTERACTIVE INSURER ROI CALCULATOR + PROVISIONAL PRICING */}
        <section
          id="roi-pricing"
          className="bg-[#F8FAFC] border-b border-[#E2E8F0] scroll-mt-16"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="max-w-3xl mb-10">
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-[-0.025em] text-[#0F172A] leading-tight">
                ROI &amp; Provisional Pricing Built Around Loss-Ratio Economics
              </h2>
              <p className="mt-3 text-base text-[#64748B] leading-relaxed">
                Adjust the portfolio assumptions below to model annual intake savings and
                fraud-leakage reduction alongside provisional B2B2C licensing tiers.
              </p>
            </div>

            <RoiCalculator onOpenModal={openModal} />
          </div>
        </section>

        {/* 8. TWO-STAGE 12-WEEK PILOT & REGULATORY COMPLIANCE */}
        <section
          id="pilot"
          className="bg-white border-b border-[#E2E8F0] scroll-mt-16"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid gap-12 lg:grid-cols-12">
              {/* Left Column: Two-Stage Controlled Pilot */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-1.5 rounded-md border border-[#C6DCE2] bg-[#EEF5F7] px-2.5 py-1 text-xs font-semibold text-[#0F4C5C]">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Zero Core-ERP Risk
                </div>
                <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F172A] leading-tight">
                  Two-Stage Controlled Pilot
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                  Zero-Cash Evaluation MOU removes upfront SOE and private procurement
                  deadlock in exchange for a named Claims Manager focal point, weekly
                  testing, and Week 1–2 baseline timestamps.
                </p>

                <div className="mt-7 space-y-4">
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0F4C5C]">
                        Stage 1 · Weeks 1–6
                      </span>
                      <span className="rounded bg-white border border-[#E2E8F0] px-2 py-0.5 text-[11px] font-medium text-[#64748B]">
                        Shadow Intake
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-[#0F172A]">
                      Audited manual baseline + parallel intake
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                      Run PICK alongside existing forms across 1–2 Addis Ababa branches
                      to capture verified cycle-time and missing-document baselines with
                      zero disruption to live payouts.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0F4C5C]">
                        Stage 2 · Weeks 7–12
                      </span>
                      <span className="rounded bg-[#EDF7F0] border border-[#B8DFC4] px-2 py-0.5 text-[11px] font-semibold text-[#15803D]">
                        Live Triage
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-[#0F172A]">
                      Approved operational triage &amp; handoff
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                      Enable structured claims-officer triage packets and coordinated
                      garage/assessor handoff across the controlled pilot cohort.
                    </p>
                  </div>
                </div>

                {/* Conversion Gate */}
                <div className="mt-6 rounded-xl border border-[#C6DCE2] bg-[#EEF5F7]/60 p-5">
                  <p className="text-xs font-semibold text-[#0F172A]">
                    Pre-agreed Conversion Gate (hit ≥3 of 4 targets)
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {CONVERSION_GATES.map((gate) => (
                      <div
                        key={gate.label}
                        className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2.5"
                      >
                        <p className="text-lg font-bold text-[#15803D] tabular-nums">
                          {gate.metric}
                        </p>
                        <p className="text-xs text-[#334155] leading-tight mt-0.5">
                          {gate.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => openModal("mou")}
                    className="inline-flex items-center justify-center rounded-lg bg-[#0F4C5C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16657A] cursor-pointer"
                  >
                    Explore 12-Week Evaluation MOU
                  </button>
                </div>
              </div>

              {/* Right Column: Regulatory & Sovereign Compliance */}
              <div id="compliance" className="lg:col-span-6 scroll-mt-24">
                <div className="inline-flex items-center gap-1.5 rounded-md border border-[#B8DFC4] bg-[#EDF7F0] px-2.5 py-1 text-xs font-semibold text-[#15803D]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Sovereign &amp; NBE Aligned
                </div>
                <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F172A] leading-tight">
                  Built for Ethiopian Regulatory &amp; Sovereign Requirements
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                  PICK operates strictly as an IT and claims-evidence intake layer. It
                  does not underwrite risk, assess liability, or adjudicate payouts—licensed
                  insurers retain 100% authority under NBE Proclamation No. 746/2012.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  {COMPLIANCE_ITEMS.map((item, idx) => {
                    const Icon = COMPLIANCE_ICONS[idx];
                    return (
                      <article
                        key={item.code}
                        className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 flex items-start gap-4"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#C6DCE2] bg-white text-[#0F4C5C]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#0F4C5C]">
                            {item.code}
                          </p>
                          <h3 className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#334155]">
                            {item.description}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 9. CLEAN FOOTER */}
      <footer className="bg-[#0F172A] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-slate-800">
            <div className="max-w-md">
              <PickMark inverted />
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Digital First Notice of Loss (FNOL) and evidentiary-integrity software
                helping Ethiopian insurers receive complete, tamper-evident claim files.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-8 sm:gap-12">
              <nav aria-label="Footer navigation" className="flex flex-col gap-2">
                <p className="text-xs font-semibold text-white mb-1">Sections</p>
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="flex flex-col gap-2.5 items-start">
                <p className="text-xs font-semibold text-white mb-1">Evaluation</p>
                <button
                  type="button"
                  onClick={() => openModal("demo")}
                  className="text-sm text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Request Live MVP Demo
                </button>
                <button
                  type="button"
                  onClick={() => openModal("mou")}
                  className="text-sm text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Explore 12-Week Evaluation MOU
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-slate-400 leading-relaxed">
            <p className="max-w-3xl">
              <span className="font-semibold text-slate-200">
                Regulatory Disclaimer:
              </span>{" "}
              PICK is a digital claims-intake and workflow software platform, not a
              licensed insurance company. It does not underwrite risk, assess liability,
              or adjudicate payouts. Licensed insurers retain 100% regulatory authority
              under NBE Proclamation No. 746/2012.
            </p>
            <p className="shrink-0">© {new Date().getFullYear()} PICK Platform</p>
          </div>
        </div>
      </footer>

      <DemoModal
        open={modalOpen}
        inquiryType={inquiryType}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
