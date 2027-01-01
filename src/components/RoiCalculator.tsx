"use client";

import { useMemo, useState } from "react";
import { Calculator, CheckCircle2, RotateCcw, ShieldAlert } from "lucide-react";
import { PRICING_TIERS, type InquiryType } from "@/lib/content";

interface RoiCalculatorProps {
  onOpenModal: (type: InquiryType) => void;
}

const DEFAULT_CLAIMS = 8000;
const DEFAULT_AVG_SIZE = 100000;
const DEFAULT_ADOPTION = 70;
const DEFAULT_LEAKAGE = 0.5;

const HOURS_SAVED_PER_CLAIM = 1.75;
const HOURLY_RATE_ETB = 144.5;
const ADMIN_SAVINGS_PER_CLAIM = 150;

function formatETB(value: number): string {
  return `ETB ${Math.round(value).toLocaleString("en-US")}`;
}

function getTierCost(annualClaims: number): {
  tierName: string;
  annualCost: number;
} {
  if (annualClaims < 3500) {
    return {
      tierName: "Starter",
      annualCost: 65000 * 12 + Math.max(0, annualClaims - 1800) * 250,
    };
  }
  if (annualClaims <= 15000) {
    return {
      tierName: "Standard",
      annualCost: 135000 * 12 + Math.max(0, annualClaims - 5400) * 180,
    };
  }
  return {
    tierName: "Enterprise",
    annualCost: 250000 * 12 + Math.max(0, annualClaims - 12000) * 120,
  };
}

export function RoiCalculator({ onOpenModal }: RoiCalculatorProps) {
  const [annualClaims, setAnnualClaims] = useState(DEFAULT_CLAIMS);
  const [avgClaimSize, setAvgClaimSize] = useState(DEFAULT_AVG_SIZE);
  const [digitalAdoption, setDigitalAdoption] = useState(DEFAULT_ADOPTION);
  const [leakageReduction, setLeakageReduction] = useState(DEFAULT_LEAKAGE);

  const metrics = useMemo(() => {
    const { tierName, annualCost } = getTierCost(annualClaims);
    const costPerClaim = annualCost / annualClaims;
    const digitalClaims = annualClaims * (digitalAdoption / 100);
    const digitalClaimPool = digitalClaims * avgClaimSize;

    // Preserve exact verified benchmark ratio (1.75 * 144.5 + 150 = 402.875/claim)
    const hardOpsPerClaim =
      HOURS_SAVED_PER_CLAIM * HOURLY_RATE_ETB + ADMIN_SAVINGS_PER_CLAIM;
    const hardOpsSavings = digitalClaims * hardOpsPerClaim;
    const opsOnlyRoi = hardOpsSavings / annualCost;

    const leakageValue = digitalClaimPool * (leakageReduction / 100);
    const combinedValue = hardOpsSavings + leakageValue;
    const totalRoi = combinedValue / annualCost;
    const paybackMonths = totalRoi > 0 ? 12 / totalRoi : Infinity;
    const breakEvenLeakagePct =
      digitalClaimPool > 0 ? (annualCost / digitalClaimPool) * 100 : 0;

    return {
      tierName,
      annualCost,
      costPerClaim,
      hardOpsSavings,
      opsOnlyRoi,
      leakageValue,
      combinedValue,
      totalRoi,
      paybackMonths,
      breakEvenLeakagePct,
      digitalClaimPool,
    };
  }, [annualClaims, avgClaimSize, digitalAdoption, leakageReduction]);

  const isDefault =
    annualClaims === DEFAULT_CLAIMS &&
    avgClaimSize === DEFAULT_AVG_SIZE &&
    digitalAdoption === DEFAULT_ADOPTION &&
    leakageReduction === DEFAULT_LEAKAGE;

  const handleReset = () => {
    setAnnualClaims(DEFAULT_CLAIMS);
    setAvgClaimSize(DEFAULT_AVG_SIZE);
    setDigitalAdoption(DEFAULT_ADOPTION);
    setLeakageReduction(DEFAULT_LEAKAGE);
  };

  return (
    <div>
      {/* ROI Calculator Box */}
      <div className="rounded-2xl border border-[#CBD5E1] bg-white overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEF5F7] text-[#0F4C5C] border border-[#C6DCE2]">
              <Calculator className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#0F172A]">
                Interactive Insurer ROI Estimator
              </h3>
              <p className="text-xs text-[#64748B]">
                Pre-loaded with mid-size Ethiopian carrier benchmark (editable sliders)
              </p>
            </div>
          </div>

          {!isDefault && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset benchmark
            </button>
          )}
        </div>

        <div className="grid lg:grid-cols-12">
          {/* Left: Editable inputs */}
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <label
                  htmlFor="roi-claims"
                  className="text-sm font-medium text-[#0F172A]"
                >
                  Annual Claims Volume
                </label>
                <span className="text-sm font-bold text-[#0F4C5C] tabular-nums">
                  {annualClaims.toLocaleString("en-US")} claims/yr
                </span>
              </div>
              <input
                id="roi-claims"
                type="range"
                min={1500}
                max={25000}
                step={500}
                value={annualClaims}
                onChange={(e) => setAnnualClaims(Number(e.target.value))}
                className="pick-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] text-[#64748B] tabular-nums">
                <span>1,500</span>
                <span>Benchmark: 8,000</span>
                <span>25,000</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <label
                  htmlFor="roi-size"
                  className="text-sm font-medium text-[#0F172A]"
                >
                  Average Claim Size
                </label>
                <span className="text-sm font-bold text-[#0F4C5C] tabular-nums">
                  {formatETB(avgClaimSize)}
                </span>
              </div>
              <input
                id="roi-size"
                type="range"
                min={25000}
                max={300000}
                step={5000}
                value={avgClaimSize}
                onChange={(e) => setAvgClaimSize(Number(e.target.value))}
                className="pick-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] text-[#64748B] tabular-nums">
                <span>ETB 25,000</span>
                <span>Benchmark: ETB 100,000</span>
                <span>ETB 300,000</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <label
                  htmlFor="roi-adoption"
                  className="text-sm font-medium text-[#0F172A]"
                >
                  Digital Adoption Rate
                </label>
                <span className="text-sm font-bold text-[#0F4C5C] tabular-nums">
                  {digitalAdoption}%
                </span>
              </div>
              <input
                id="roi-adoption"
                type="range"
                min={20}
                max={95}
                step={5}
                value={digitalAdoption}
                onChange={(e) => setDigitalAdoption(Number(e.target.value))}
                className="pick-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] text-[#64748B] tabular-nums">
                <span>20%</span>
                <span>Benchmark: 70%</span>
                <span>95%</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <label
                  htmlFor="roi-leakage"
                  className="text-sm font-medium text-[#0F172A]"
                >
                  Conservative Leakage Reduction
                </label>
                <span className="text-sm font-bold text-[#D97706] tabular-nums">
                  {leakageReduction.toFixed(1)}%
                </span>
              </div>
              <input
                id="roi-leakage"
                type="range"
                min={0}
                max={2.5}
                step={0.1}
                value={leakageReduction}
                onChange={(e) => setLeakageReduction(Number(e.target.value))}
                className="pick-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] text-[#64748B] tabular-nums">
                <span>0.0%</span>
                <span>Benchmark: 0.5%</span>
                <span>2.5%</span>
              </div>
            </div>
          </div>

          {/* Right: Live Calculated Outputs */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-[#F8FAFC] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E2E8F0]">
                <div>
                  <p className="text-xs font-medium text-[#64748B]">
                    Annual PICK {metrics.tierName} Cost
                  </p>
                  <p className="text-xs text-[#64748B] tabular-nums">
                    ({formatETB(metrics.costPerClaim)}/claim)
                  </p>
                </div>
                <p className="text-lg font-bold text-[#0F172A] tabular-nums">
                  {formatETB(metrics.annualCost)}/yr
                </p>
              </div>

              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E2E8F0]">
                <div>
                  <p className="text-xs font-medium text-[#0F172A]">
                    Hard Operational Savings
                  </p>
                  <p className="text-xs text-[#64748B]">
                    1.75 hrs/claim @ ETB 144.5/hr + ETB 150 admin (
                    <span className="font-semibold text-[#15803D] tabular-nums">
                      {metrics.opsOnlyRoi.toFixed(2)}× ROI
                    </span>{" "}
                    before fraud savings)
                  </p>
                </div>
                <p className="text-base font-semibold text-[#0F172A] tabular-nums shrink-0">
                  {formatETB(metrics.hardOpsSavings)}/yr
                </p>
              </div>

              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E2E8F0]">
                <div>
                  <p className="text-xs font-medium text-[#0F172A]">
                    Leakage Reduction Value ({leakageReduction.toFixed(1)}% on digital pool)
                  </p>
                  <p className="text-xs text-[#64748B] tabular-nums">
                    Digital claim pool: {formatETB(metrics.digitalClaimPool)}
                  </p>
                </div>
                <p className="text-base font-semibold text-[#15803D] tabular-nums shrink-0">
                  +{formatETB(metrics.leakageValue)}/yr
                </p>
              </div>

              {/* Combined summary card */}
              <div className="rounded-xl border border-[#0F4C5C] bg-[#0F4C5C] p-5 text-white">
                <p className="text-xs font-medium text-[#C6DCE2]">
                  Combined Annual Modeled Value
                </p>
                <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-3">
                  <p className="text-2xl sm:text-3xl font-bold tracking-tight tabular-nums">
                    {formatETB(metrics.combinedValue)}/yr
                  </p>
                  <div className="flex items-center gap-3 text-sm font-semibold tabular-nums">
                    <span className="rounded-md bg-white/15 px-2.5 py-1 text-white">
                      {metrics.totalRoi.toFixed(2)}× ROI
                    </span>
                    <span className="rounded-md bg-[#15803D] px-2.5 py-1 text-white">
                      {Number.isFinite(metrics.paybackMonths)
                        ? `~${metrics.paybackMonths.toFixed(1)}-Month Payback`
                        : "—"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Break-even callout badge */}
            <div className="flex items-start gap-2.5 rounded-xl border border-[#F3D19A] bg-[#FEF6E7] px-4 py-3 text-xs text-[#92400E]">
              <ShieldAlert
                className="h-4 w-4 mt-0.5 shrink-0 text-[#D97706]"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                <span className="font-semibold text-[#78350F]">
                  Break-even requires just{" "}
                  <span className="tabular-nums">
                    {metrics.breakEvenLeakagePct.toFixed(3)}%
                  </span>{" "}
                  leakage reduction
                </span>
                —even with zero labor savings. Modeled estimate; actual savings depend
                on validated pilot baselines.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Provisional Pricing Grid */}
      <div className="mt-12">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl font-bold tracking-[-0.02em] text-[#0F172A]">
            Provisional Licensing Benchmarks
          </h3>
          <p className="text-xs font-medium text-[#64748B]">
            Provisional benchmarks · Annual CPI/FX indexed · SOE CapEx + 18–20% AMC option available
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-2xl border p-6 flex flex-col justify-between bg-white ${
                tier.highlight
                  ? "border-[#0F4C5C] ring-1 ring-[#0F4C5C]"
                  : "border-[#E2E8F0]"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h4 className="text-base font-semibold text-[#0F172A]">
                    {tier.name}
                  </h4>
                  {tier.badge && (
                    <span
                      className={`inline-flex shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                        tier.highlight
                          ? "bg-[#EEF5F7] text-[#0F4C5C] border border-[#C6DCE2]"
                          : "bg-[#EDF7F0] text-[#15803D] border border-[#B8DFC4]"
                      }`}
                    >
                      {tier.badge}
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#64748B]">{tier.volume}</p>

                <div className="mt-4 pb-4 border-b border-[#E2E8F0]">
                  <span className="text-2xl font-bold tracking-tight text-[#0F172A] tabular-nums">
                    {tier.price}
                  </span>
                  <span className="ml-1.5 text-xs font-medium text-[#64748B]">
                    {tier.unit}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5 text-xs text-[#334155]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#15803D]"
                      aria-hidden="true"
                    />
                    <span>{tier.included}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#0F4C5C]"
                      aria-hidden="true"
                    />
                    <span>{tier.overage}</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal(tier.inquiryType)}
                className={`mt-6 w-full rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  tier.highlight
                    ? "bg-[#0F4C5C] text-white hover:bg-[#16657A]"
                    : "border border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#0F4C5C] hover:text-[#0F4C5C]"
                }`}
              >
                {tier.ctaLabel}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
