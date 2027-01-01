"use client";

import { useState } from "react";
import {
  Camera,
  CheckCircle2,
  Clock,
  FileCheck2,
  Fingerprint,
  MapPin,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

type PreviewTab = "both" | "capture" | "readiness";

const CHECKLIST_ITEMS = [
  { label: "Policy # & coverage verified", detail: "MTR-2026-04182" },
  { label: "City / Subcity / Woreda", detail: "Addis Ababa · Bole · W03" },
  { label: "Live damage photos (4/4)", detail: "EXIF + WebP compressed" },
  { label: "Police report attached", detail: "Conditional rule satisfied" },
] as const;

export function HeroMockup() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("both");

  return (
    <div className="rounded-2xl border border-[#CBD5E1] bg-white shadow-sm overflow-hidden">
      {/* Window chrome bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-medium text-[#334155]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#15803D]" aria-hidden="true" />
          <span className="font-semibold text-[#0F172A]">Interactive FNOL Preview</span>
          <span className="hidden sm:inline text-[#64748B]">· Case #FNOL-8421</span>
        </div>

        <div
          role="tablist"
          aria-label="Preview mode"
          className="inline-flex rounded-md border border-[#E2E8F0] bg-white p-0.5 text-[11px] font-medium"
        >
          {(
            [
              { id: "both", label: "Split View" },
              { id: "capture", label: "Step 4" },
              { id: "readiness", label: "Step 5" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded px-2 py-1 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#0F4C5C] text-white"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Split UI Body */}
      <div
        className={`grid gap-4 p-4 sm:p-5 bg-[#F8FAFC]/60 ${
          activeTab === "both" ? "md:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {/* Mobile: Step 4 Evidence Capture */}
        {(activeTab === "both" || activeTab === "capture") && (
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F4C5C]">
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Step 4 · Mobile Intake</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#F3D19A] bg-[#FEF6E7] px-2 py-0.5 text-[11px] font-semibold text-[#92400E]">
                  <ShieldCheck className="h-3 w-3 text-[#D97706]" aria-hidden="true" />
                  Tamper-Evident
                </span>
              </div>

              <h3 className="mt-3 text-sm font-semibold text-[#0F172A]">
                Live Camera Evidence Capture
              </h3>

              {/* Stylized viewfinder preview */}
              <div className="mt-2.5 rounded-lg border border-dashed border-[#CBD5E1] bg-[#0F4C5C]/[0.03] p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0F4C5C] text-white">
                      <Camera className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0F172A]">
                        front_bumper_01.webp
                      </p>
                      <p className="text-[11px] text-[#64748B] tabular-nums">
                        184 KB · Live shutter only
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center rounded bg-[#EDF7F0] border border-[#B8DFC4] px-1.5 py-0.5 text-[10px] font-semibold text-[#15803D]">
                    EXIF Verified
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                  <div className="flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-2 py-1.5 text-[#334155]">
                    <MapPin className="h-3 w-3 shrink-0 text-[#0F4C5C]" aria-hidden="true" />
                    <span className="truncate tabular-nums">8.9942° N, 38.7867° E</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-2 py-1.5 text-[#334155]">
                    <Clock className="h-3 w-3 shrink-0 text-[#0F4C5C]" aria-hidden="true" />
                    <span className="truncate tabular-nums">UTC+3 Server Time</span>
                  </div>
                </div>
              </div>
            </div>

            {/* SHA-256 verification strip */}
            <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-[#B8DFC4] bg-[#EDF7F0] px-3 py-2">
              <div className="flex items-center gap-2 min-w-0">
                <Fingerprint className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-[#14532D] truncate">
                    SHA-256 Duplicate Check: Passed
                  </p>
                  <p className="text-[10px] text-[#15803D] truncate tabular-nums">
                    hash: 9f86d081…7a04 (no prior match)
                  </p>
                </div>
              </div>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
            </div>
          </div>
        )}

        {/* Insurer Triage: Step 5 Claim Readiness */}
        {(activeTab === "both" || activeTab === "readiness") && (
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F4C5C]">
                  <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Step 5 · Readiness Gate</span>
                </div>
                <span className="inline-flex items-center rounded-full border border-[#F3D19A] bg-[#FEF6E7] px-2 py-0.5 text-[11px] font-semibold text-[#92400E]">
                  Claim Readiness
                </span>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  Claim Readiness Score
                </h3>
                <span className="text-xl font-bold text-[#15803D] tabular-nums">
                  100% Complete
                </span>
              </div>

              <div
                className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
                role="progressbar"
                aria-valuenow={100}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Claim readiness completeness"
              >
                <div className="h-full w-full rounded-full bg-[#15803D]" />
              </div>

              <ul className="mt-3.5 space-y-2">
                {CHECKLIST_ITEMS.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-2"
                  >
                    <span className="flex items-start gap-2 text-xs text-[#0F172A] font-medium leading-tight">
                      <CheckCircle2
                        className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[#15803D]"
                        aria-hidden="true"
                      />
                      {item.label}
                    </span>
                    <span className="text-[10px] text-[#64748B] shrink-0 text-right tabular-nums">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom status pill */}
            <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-[#C6DCE2] bg-[#EEF5F7] px-3 py-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C5C]">
                <span className="h-2 w-2 rounded-full bg-[#15803D]" aria-hidden="true" />
                Ready for Insurer Triage
              </span>
              <span className="text-[10px] font-medium text-[#64748B]">
                PDF + JSON packet
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Subtle footer note */}
      <div className="border-t border-[#E2E8F0] bg-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
        <span>Simulated MVP workflow record — illustrative sample data only</span>
        <span className="font-medium text-[#0F4C5C]">Human-in-the-loop review</span>
      </div>
    </div>
  );
}
