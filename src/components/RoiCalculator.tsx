"use client";

import { useMemo, useState } from "react";
import { Check, RotateCcw, ShieldAlert } from "lucide-react";
import { PRICING_TIERS, type InquiryType } from "@/lib/content";

interface RoiCalculatorProps {
  onOpenModal: (type: InquiryType) => void;
}

const DEFAULT_CLAIMS = 8000;
const DEFAULT_AVG_SIZE = 100000;
const DEFAULT_ADOPTION = 70;
const DEFAULT_LEAKAGE = 0.5;

const formatETB = (v: number) => `ETB ${Math.round(v).toLocaleString("en-US")}`;

function getTierCost(claims: number) {
  if (claims < 3500) {
    return { tier: "Starter", cost: 65000 * 12 + Math.max(0, claims - 1800) * 250 };
  }
  if (claims <= 15000) {
    return { tier: "Standard", cost: 135000 * 12 + Math.max(0, claims - 5400) * 180 };
  }
  return { tier: "Enterprise", cost: 250000 * 12 + Math.max(0, claims - 12000) * 120 };
}

export function RoiCalculator({ onOpenModal }: RoiCalculatorProps) {
  const [claims, setClaims] = useState(DEFAULT_CLAIMS);
  const [avgSize, setAvgSize] = useState(DEFAULT_AVG_SIZE);
  const [adoption, setAdoption] = useState(DEFAULT_ADOPTION);
  const [leakage, setLeakage] = useState(DEFAULT_LEAKAGE);

  const m = useMemo(() => {
    const { tier, cost } = getTierCost(claims);
    const digitalClaims = claims * (adoption / 100);
    const pool = digitalClaims * avgSize;
    const ops = digitalClaims * (1.75 * 144.5 + 150);
    const fraud = pool * (leakage / 100);
    const total = ops + fraud;
    const roi = total / cost;
    const payback = roi > 0 ? 12 / roi : 0;
    const breakEven = pool > 0 ? (cost / pool) * 100 : 0;
    return { tier, cost, perClaim: cost / claims, ops, opsRoi: ops / cost, fraud, total, roi, payback, breakEven };
  }, [claims, avgSize, adoption, leakage]);

  const modified =
    claims !== DEFAULT_CLAIMS ||
    avgSize !== DEFAULT_AVG_SIZE ||
    adoption !== DEFAULT_ADOPTION ||
    leakage !== DEFAULT_LEAKAGE;

  return (
    <div className="space-y-14">
      {/* Split ROI Panel */}
      <div className="grid lg:grid-cols-12 rounded-2xl border border-slate-200 bg-white shadow-product overflow-hidden">
        {/* Controls */}
        <div className="lg:col-span-6 p-7 sm:p-9 space-y-7">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">Portfolio Inputs</h3>
            {modified && (
              <button
                type="button"
                onClick={() => {
                  setClaims(DEFAULT_CLAIMS);
                  setAvgSize(DEFAULT_AVG_SIZE);
                  setAdoption(DEFAULT_ADOPTION);
                  setLeakage(DEFAULT_LEAKAGE);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0F4C5C] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="c-claims" className="text-slate-600">Annual claims</label>
                <span className="font-semibold text-slate-900 tabular-nums">
                  {claims.toLocaleString("en-US")}
                </span>
              </div>
              <input id="c-claims" type="range" min={1500} max={25000} step={500} value={claims} onChange={(e) => setClaims(Number(e.target.value))} className="pick-slider" />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="c-size" className="text-slate-600">Avg claim size</label>
                <span className="font-semibold text-slate-900 tabular-nums">{formatETB(avgSize)}</span>
              </div>
              <input id="c-size" type="range" min={25000} max={300000} step={5000} value={avgSize} onChange={(e) => setAvgSize(Number(e.target.value))} className="pick-slider" />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="c-adopt" className="text-slate-600">Digital adoption</label>
                <span className="font-semibold text-slate-900 tabular-nums">{adoption}%</span>
              </div>
              <input id="c-adopt" type="range" min={20} max={95} step={5} value={adoption} onChange={(e) => setAdoption(Number(e.target.value))} className="pick-slider" />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="c-leak" className="text-slate-600">Leakage reduction</label>
                <span className="font-semibold text-[#D97706] tabular-nums">{leakage.toFixed(1)}%</span>
              </div>
              <input id="c-leak" type="range" min={0} max={2.5} step={0.1} value={leakage} onChange={(e) => setLeakage(Number(e.target.value))} className="pick-slider" />
            </div>
          </div>

          <p className="inline-flex items-center gap-2 rounded-lg bg-[#FEF6E7] border border-[#F3D19A] px-3.5 py-2 text-xs font-medium text-[#92400E]">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#D97706]" aria-hidden="true" />
            Break-even at <strong className="tabular-nums">{m.breakEven.toFixed(3)}%</strong> leakage reduction — zero labor assumed.
          </p>
        </div>

        {/* High-contrast output studio */}
        <div className="lg:col-span-6 bg-[#092C36] bg-arch-grid-dark p-7 sm:p-9 text-white flex flex-col justify-between gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Combined Annual Value
            </p>
            <p className="mt-2 text-4xl sm:text-5xl font-bold tracking-[-0.03em] tabular-nums">
              {formatETB(m.total)}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <span className="rounded-full bg-white/12 border border-white/15 px-3.5 py-1 text-sm font-semibold tabular-nums">
                {m.roi.toFixed(2)}× ROI
              </span>
              <span className="rounded-full bg-[#15803D] px-3.5 py-1 text-sm font-semibold tabular-nums">
                ~{m.payback.toFixed(1)} mo payback
              </span>
            </div>
          </div>

          <div className="space-y-3 border-t border-white/10 pt-6 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-slate-300">
                PICK {m.tier} <span className="text-slate-400">({formatETB(m.perClaim)}/claim)</span>
              </span>
              <span className="font-semibold tabular-nums">{formatETB(m.cost)}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-300">
                Ops savings <span className="text-emerald-300">({m.opsRoi.toFixed(2)}×)</span>
              </span>
              <span className="font-semibold tabular-nums">{formatETB(m.ops)}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-300">
                Leakage value <span className="text-amber-300">({leakage.toFixed(1)}%)</span>
              </span>
              <span className="font-semibold text-emerald-300 tabular-nums">+{formatETB(m.fraud)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Grid */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <h3 className="text-lg font-bold tracking-tight text-slate-900">
            Provisional Licensing
          </h3>
          <p className="text-xs text-slate-500">
            CPI/FX indexed · SOE CapEx + 18–20% AMC available
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-2xl border p-6 flex flex-col justify-between bg-white ${
                tier.highlight
                  ? "border-[#0F4C5C] ring-1 ring-[#0F4C5C] shadow-sm"
                  : "border-slate-200"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-slate-900">{tier.name}</h4>
                  {tier.badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        tier.highlight
                          ? "bg-[#EEF5F7] text-[#0F4C5C]"
                          : "bg-[#EDF7F0] text-[#15803D]"
                      }`}
                    >
                      {tier.badge}
                    </span>
                  )}
                </div>

                <p className="mt-1 text-xs text-slate-500">{tier.volume}</p>

                <div className="mt-5 pb-5 border-b border-slate-100">
                  <span className="text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                    {tier.price}
                  </span>
                  <span className="ml-1 text-xs text-slate-500">{tier.unit}</span>
                </div>

                <ul className="mt-4 space-y-2 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                    {tier.note}
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#0F4C5C]" aria-hidden="true" />
                    {tier.overage}
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal(tier.inquiryType)}
                className={`mt-6 w-full rounded-full py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  tier.highlight
                    ? "bg-[#0F4C5C] text-white hover:bg-[#16657A]"
                    : "border border-slate-200 text-slate-900 hover:border-[#0F4C5C] hover:text-[#0F4C5C]"
                }`}
              >
                {tier.inquiryType === "mou" ? "Explore MOU" : "Request Demo"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
