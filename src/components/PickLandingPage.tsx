"use client";

import { useState } from "react";
import {
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Landmark,
  Lock,
  MapPin,
  Minus,
  Scale,
  Send,
  ShieldCheck,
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
  const [selected, setSelected] = useState(4);
  const [modalOpen, setModalOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<InquiryType>("demo");

  const hero = HERO_COPY[locale];
  const active = PIPELINE_STAGES.find((s) => s.step === selected) ?? PIPELINE_STAGES[3];
  const ActiveIcon = STAGE_ICONS[active.step - 1];

  const openModal = (type: InquiryType) => {
    setInquiryType(type);
    setModalOpen(true);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#334155]">
      <Navbar locale={locale} onLocaleChange={setLocale} onOpenModal={openModal} />

      <main className="flex-1">
        {/* HERO */}
        <section className="relative bg-white bg-arch-grid border-b border-slate-200 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(15,76,92,0.08),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(217,119,6,0.05),transparent_45%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C6DCE2] bg-white px-3.5 py-1 text-xs font-semibold text-[#0F4C5C] shadow-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" aria-hidden="true" />
                  {hero.badge}
                </div>

                <h1
                  lang={locale}
                  className={`mt-6 font-bold tracking-[-0.035em] text-[#0F172A] ${
                    locale === "am"
                      ? "text-4xl sm:text-5xl leading-[1.28]"
                      : "text-4xl sm:text-5xl lg:text-[58px] leading-[1.04]"
                  }`}
                >
                  {hero.headline}
                  <span className="block text-[#0F4C5C]">{hero.accentLine}</span>
                </h1>

                <p
                  lang={locale}
                  className={`mt-6 max-w-lg text-slate-600 ${
                    locale === "am" ? "text-base sm:text-lg leading-[1.7]" : "text-base sm:text-[18px] leading-relaxed"
                  }`}
                >
                  {hero.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openModal("demo")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F4C5C] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#16657A] cursor-pointer"
                  >
                    {hero.primaryCta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href="#pilot"
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition-colors hover:border-[#0F4C5C] hover:text-[#0F4C5C]"
                  >
                    {hero.secondaryCta}
                  </a>
                </div>

                <p lang={locale} className="mt-6 text-xs font-medium text-slate-500">
                  {hero.trust}
                </p>
              </div>

              <div className="lg:col-span-6">
                <HeroMockup />
              </div>
            </div>
          </div>
        </section>

        {/* MARKET CONTEXT STRIP */}
        <section aria-label="Market context" className="bg-[#092C36] text-white">
          <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-white/10">
              {MARKET_METRICS.map((item, i) => (
                <div key={item.label} className={i > 0 ? "lg:pl-8" : ""}>
                  <p
                    className={`text-3xl sm:text-4xl font-bold tracking-[-0.03em] tabular-nums ${
                      item.tone === "amber"
                        ? "text-amber-400"
                        : item.tone === "green"
                          ? "text-emerald-400"
                          : "text-white"
                    }`}
                  >
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-white">{item.label}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{item.sub}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 pt-5 border-t border-white/10 text-[11px] text-slate-400">
              Market context only — built for EIC &amp; private insurer compatibility. No insurer contract signed yet.
            </p>
          </div>
        </section>

        {/* PROBLEM: BEFORE -> AFTER */}
        <section id="problem" className="bg-white border-b border-slate-200 scroll-mt-16">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C5C]">
                The Problem
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-slate-900">
                Manual intake leaks time and money.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Today · Fragmented
                </p>
                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  Incomplete files stall recovery.
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-slate-600">
                  <li className="flex items-center gap-2.5">
                    <X className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    Walk-in paper forms &amp; repeated phone follow-ups
                  </li>
                  <li className="flex items-center gap-2.5">
                    <X className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    MSME working capital frozen for weeks
                  </li>
                  <li className="flex items-center gap-2.5">
                    <X className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    839+ branches handling inconsistent dossiers
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#F3D19A] bg-[#FEF6E7]/50 p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706]">
                  Leakage Exposure
                </p>
                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  Unverified photos inflate loss ratios.
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <X className="h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                    WhatsApp strips EXIF timestamp &amp; GPS data
                  </li>
                  <li className="flex items-center gap-2.5">
                    <X className="h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                    Old damage photos &amp; altered receipts slip through
                  </li>
                  <li className="flex items-center gap-2.5">
                    <X className="h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                    No duplicate-image check across claims
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 8-STAGE WORKFLOW */}
        <section id="workflow" className="bg-slate-50 border-b border-slate-200 scroll-mt-16">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C5C]">
                  8-Stage Digital FNOL
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-slate-900">
                  Incident to resolution, structured.
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#F3D19A] bg-[#FEF6E7] px-3 py-1 text-xs font-semibold text-[#92400E]">
                Stages 4 &amp; 5 = Evidentiary Moat
              </span>
            </div>

            {/* Interactive Step Tabs */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
              {PIPELINE_STAGES.map((stage) => {
                const isSelected = stage.step === selected;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setSelected(stage.step)}
                    aria-pressed={isSelected}
                    className={`rounded-xl border px-3 py-3 text-left transition-all cursor-pointer ${
                      isSelected
                        ? stage.moat
                          ? "border-[#D97706] bg-[#FEF6E7] shadow-xs"
                          : "border-[#0F4C5C] bg-[#0F4C5C] text-white shadow-xs"
                        : stage.moat
                          ? "border-[#F3D19A] bg-white hover:bg-[#FEF6E7]/50"
                          : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <span
                      className={`text-[11px] font-bold tabular-nums ${
                        isSelected
                          ? stage.moat
                            ? "text-[#D97706]"
                            : "text-amber-300"
                          : stage.moat
                            ? "text-[#D97706]"
                            : "text-slate-400"
                      }`}
                    >
                      0{stage.step}
                    </span>
                    <p
                      className={`mt-1 text-xs font-semibold truncate ${
                        isSelected && !stage.moat ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {stage.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Spotlight Card */}
            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7 flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    active.moat
                      ? "bg-[#FEF6E7] text-[#D97706] border border-[#F3D19A]"
                      : "bg-[#EEF5F7] text-[#0F4C5C] border border-[#C6DCE2]"
                  }`}
                >
                  <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      Step {active.step} / 8
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        active.moat
                          ? "bg-[#FEF6E7] text-[#92400E]"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {active.meta}
                    </span>
                  </div>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                    {active.title}
                  </h3>
                  <p className="mt-1.5 text-base text-slate-600">{active.short}</p>
                </div>
              </div>

              <ul className="md:col-span-5 grid gap-2.5">
                {active.checks.map((c) => (
                  <li
                    key={c}
                    className="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-100 px-4 py-2.5 text-sm font-medium text-slate-800"
                  >
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${
                        active.moat ? "text-[#D97706]" : "text-[#15803D]"
                      }`}
                      aria-hidden="true"
                    />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* COMPARISON */}
        <section id="compare" className="bg-white border-b border-slate-200 scroll-mt-16">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C5C]">
                Anti-Fraud Moat
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-slate-900">
                Not a form. Not a chat bot.
              </h2>
            </div>

            <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="py-4 px-5 font-semibold text-slate-900">Capability</th>
                    <th className="py-4 px-5 font-medium text-slate-500">WhatsApp / TG</th>
                    <th className="py-4 px-5 font-medium text-slate-500">Google Form</th>
                    <th className="py-4 px-5 font-semibold text-white bg-[#0F4C5C]">
                      PICK Platform
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMPARISON_ROWS.map((r) => (
                    <tr key={r.cap}>
                      <th className="py-4 px-5 font-semibold text-slate-900">{r.cap}</th>
                      <td className="py-4 px-5 text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <X className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          {r.wa}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <Minus className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          {r.form}
                        </span>
                      </td>
                      <td className="py-4 px-5 font-semibold text-[#0F172A] bg-[#EEF5F7]/70">
                        <span className="inline-flex items-center gap-1.5">
                          <Check className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                          {r.pick}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ROI & PRICING */}
        <section id="roi" className="bg-slate-50 border-b border-slate-200 scroll-mt-16">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C5C]">
                Economics
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-slate-900">
                Pays back in 5 months.
              </h2>
            </div>

            <RoiCalculator onOpenModal={openModal} />
          </div>
        </section>

        {/* PILOT & COMPLIANCE */}
        <section id="pilot" className="bg-white scroll-mt-16">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
            <div className="grid gap-14 lg:grid-cols-12">
              {/* Pilot */}
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C5C]">
                  12-Week Controlled Pilot
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-slate-900">
                  Zero ERP risk. Zero upfront cash.
                </h2>

                <div className="mt-8 space-y-4">
                  <div className="flex gap-4 rounded-2xl border border-slate-200 p-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF5F7] text-xs font-bold text-[#0F4C5C] tabular-nums">
                      W1–6
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Shadow Intake</h3>
                      <p className="mt-1 text-xs text-slate-600">
                        Manual baseline + parallel intake across 1–2 Addis branches.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 rounded-2xl border border-slate-200 p-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF7F0] text-xs font-bold text-[#15803D] tabular-nums">
                      W7–12
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Live Triage</h3>
                      <p className="mt-1 text-xs text-slate-600">
                        Operational triage &amp; garage/assessor handoff.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {CONVERSION_GATES.map((g) => (
                    <div key={g.label} className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-3 text-center">
                      <p className="text-xl font-bold text-[#15803D] tabular-nums">{g.metric}</p>
                      <p className="mt-0.5 text-[11px] font-medium text-slate-600">{g.label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-2.5 text-[11px] text-slate-500">
                  Conversion gate: hit ≥3 of 4 targets.
                </p>
              </div>

              {/* Compliance */}
              <div id="compliance" className="lg:col-span-6 scroll-mt-24">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                  Regulatory Alignment
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-slate-900">
                  Built for NBE &amp; sovereign rules.
                </h2>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {COMPLIANCE_ITEMS.map((item, idx) => {
                    const Icon = COMPLIANCE_ICONS[idx];
                    return (
                      <div key={item.code} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                        <Icon className="h-5 w-5 text-[#0F4C5C]" aria-hidden="true" />
                        <p className="mt-3 text-[11px] font-semibold text-[#0F4C5C]">{item.code}</p>
                        <h3 className="mt-0.5 text-sm font-bold text-slate-900">{item.title}</h3>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-[#0F4C5C] bg-arch-grid-dark text-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                See the live MVP.
              </h2>
              <p className="mt-2 text-sm text-slate-200">
                15-minute executive walkthrough or zero-cash pilot scoping.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openModal("demo")}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0F4C5C] hover:bg-slate-100 cursor-pointer"
              >
                Request Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => openModal("mou")}
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
              >
                Explore MOU
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#092C36] text-slate-400 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <PickMark inverted />
            <nav className="flex flex-wrap gap-6 text-xs font-medium">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} className="hover:text-white transition-colors">
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[11px] leading-relaxed">
            <p className="max-w-2xl">
              PICK is a digital claims-intake and workflow software platform, not a licensed
              insurance company. Licensed insurers retain 100% authority under NBE Proclamation
              No. 746/2012.
            </p>
            <p className="shrink-0">© {new Date().getFullYear()} PICK Platform</p>
          </div>
        </div>
      </footer>

      <DemoModal open={modalOpen} inquiryType={inquiryType} onClose={() => setModalOpen(false)} />
    </div>
  );
}
