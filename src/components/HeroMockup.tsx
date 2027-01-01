"use client";

import { useState } from "react";
import {
  Camera,
  CheckCircle2,
  Clock,
  Fingerprint,
  Lock,
  MapPin,
  ShieldCheck,
} from "lucide-react";

const READY_ITEMS = [
  { label: "Policy #MTR-04182", ok: true },
  { label: "Bole · Woreda 03", ok: true },
  { label: "4 Live Photos (EXIF)", ok: true },
  { label: "Police Report", ok: true },
] as const;

export function HeroMockup() {
  const [view, setView] = useState<"capture" | "triage">("capture");

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* Main Triage Console Sheet */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-product overflow-hidden">
        {/* Console Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#15803D]" aria-hidden="true" />
            <span className="text-xs font-semibold text-slate-900">
              FNOL-8421
            </span>
            <span className="text-[11px] text-slate-400">· Live MVP</span>
          </div>

          <div
            role="tablist"
            aria-label="Inspect stage"
            className="inline-flex rounded-full bg-slate-200/70 p-0.5 text-[11px] font-semibold"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === "capture"}
              onClick={() => setView("capture")}
              className={`rounded-full px-3 py-1 transition-all cursor-pointer ${
                view === "capture"
                  ? "bg-white text-[#0F4C5C] shadow-xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Evidence
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "triage"}
              onClick={() => setView("triage")}
              className={`rounded-full px-3 py-1 transition-all cursor-pointer ${
                view === "triage"
                  ? "bg-white text-[#0F4C5C] shadow-xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Readiness
            </button>
          </div>
        </div>

        {/* Dynamic Body */}
        {view === "capture" ? (
          <div className="p-5 sm:p-6">
            {/* Dark viewfinder */}
            <div className="relative rounded-xl bg-[#092C36] bg-arch-grid-dark p-6 text-white overflow-hidden">
              {/* Viewfinder corner brackets */}
              <span className="absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-[#D97706]" aria-hidden="true" />
              <span className="absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-[#D97706]" aria-hidden="true" />
              <span className="absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[#D97706]" aria-hidden="true" />
              <span className="absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-[#D97706]" aria-hidden="true" />

              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-amber-300 border border-white/10">
                  <Camera className="h-3 w-3" aria-hidden="true" />
                  Live Shutter · Step 4
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#15803D] px-2.5 py-1 text-[11px] font-semibold text-white">
                  EXIF Verified
                </span>
              </div>

              <div className="mt-10 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-300">
                    front_bumper_01.webp
                  </p>
                  <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums">
                    184 KB
                  </p>
                </div>
                <div className="text-right space-y-1 text-[11px] text-slate-300 tabular-nums">
                  <p className="flex items-center justify-end gap-1">
                    <MapPin className="h-3 w-3 text-amber-400" aria-hidden="true" />
                    8.9942° N, 38.7867° E
                  </p>
                  <p className="flex items-center justify-end gap-1">
                    <Clock className="h-3 w-3 text-slate-400" aria-hidden="true" />
                    14:02:18 EAT
                  </p>
                </div>
              </div>
            </div>

            {/* Hash verification row */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#B8DFC4] bg-[#EDF7F0] px-4 py-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Fingerprint className="h-5 w-5 shrink-0 text-[#15803D]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#14532D]">
                    SHA-256 Duplicate Check: Passed
                  </p>
                  <p className="text-[11px] text-[#15803D] truncate tabular-nums">
                    9f86d081884c…7a04 · Unique frame
                  </p>
                </div>
              </div>
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#15803D]" aria-hidden="true" />
            </div>
          </div>
        ) : (
          <div className="p-5 sm:p-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D97706]">
                  Step 5 · Readiness Gate
                </p>
                <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                  100%
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF7F0] border border-[#B8DFC4] px-3 py-1 text-xs font-semibold text-[#15803D]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Complete File
              </span>
            </div>

            <div className="mt-3 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full w-full rounded-full bg-[#15803D]" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {READY_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-medium text-slate-900"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#15803D]" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#0F4C5C] px-4 py-3 text-white">
              <span className="inline-flex items-center gap-2 text-xs font-semibold">
                <Lock className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                Ready for Insurer Triage
              </span>
              <span className="text-[11px] text-slate-200">PDF + JSON</span>
            </div>
          </div>
        )}

        {/* Always-visible readiness summary bar */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-5 py-3 text-[11px]">
          <span className="font-semibold text-[#0F4C5C] inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" aria-hidden="true" />
            Claim Readiness: 100%
          </span>
          <span className="text-slate-500">Illustrative MVP preview</span>
        </div>
      </div>
    </div>
  );
}
