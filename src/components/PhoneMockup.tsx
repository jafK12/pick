import {
  Camera,
  CheckCircle2,
  Clock,
  FileCheck2,
  MapPin,
  ShieldCheck,
  WifiOff,
} from "lucide-react";

const DOCS = [
  "Policy copy",
  "Police Report",
  "Receipts",
] as const;

export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[330px] sm:max-w-[350px]">
      {/* Soft ambient backing */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-[radial-gradient(circle_at_center,rgba(15,76,92,0.12),transparent_70%)]"
        aria-hidden="true"
      />

      {/* Phone outer bezel */}
      <div className="relative rounded-[2.75rem] border-[8px] border-[#0F172A] bg-white shadow-product overflow-hidden">
        {/* Top notch / status bar */}
        <div className="bg-[#0F4C5C] px-5 pt-3 pb-4 text-white">
          <div className="mx-auto mb-3 h-4 w-20 rounded-full bg-[#0F172A]/85" aria-hidden="true" />
          <div className="flex items-center justify-between text-[10px] font-medium text-white/80 mb-2">
            <span>9:41</span>
            <span className="inline-flex items-center gap-1">
              <WifiOff className="h-3 w-3 opacity-80" aria-hidden="true" />
              Draft saved
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-teal-100/80">
                PICK App
              </p>
              <h2 className="text-[17px] font-bold tracking-tight leading-tight">
                New Damage Report
              </h2>
            </div>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
              <ShieldCheck className="h-4 w-4 text-amber-300" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Screen Body */}
        <div className="space-y-3 bg-[#F8FAFC] p-4">
          {/* Location Locked */}
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0F4C5C]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Location locked
              </span>
              <span className="rounded-full bg-[#EDF7F0] px-2 py-0.5 text-[9.5px] font-semibold text-[#15803D]">
                GPS
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-900">
              Addis Ababa · Bole Subcity · Woreda 03
            </p>
          </div>

          {/* Verified Live Photos */}
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-900">
                <Camera className="h-3.5 w-3.5 text-[#0F4C5C]" aria-hidden="true" />
                Verified Live Photos
              </span>
              <span className="text-[11px] font-bold text-[#15803D] tabular-nums">
                3/3 uploaded
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {["Front", "Side", "Scene"].map((label) => (
                <div
                  key={label}
                  className="relative flex h-14 flex-col items-center justify-center rounded-lg bg-[#092C36] text-white overflow-hidden"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span className="mt-0.5 text-[9.5px] font-medium text-slate-200">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex items-center gap-1.5 text-[10px] font-medium text-slate-600">
              <Clock className="h-3 w-3 text-[#D97706]" aria-hidden="true" />
              <span>GPS + Timestamp verified</span>
            </div>
          </div>

          {/* Documents */}
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-900 mb-2">
              <FileCheck2 className="h-3.5 w-3.5 text-[#0F4C5C]" aria-hidden="true" />
              Documents
            </p>
            <div className="flex flex-wrap gap-1.5">
              {DOCS.map((doc) => (
                <span
                  key={doc}
                  className="inline-flex items-center gap-1 rounded-md border border-[#B8DFC4] bg-[#EDF7F0] px-2 py-1 text-[10.5px] font-semibold text-[#15803D]"
                >
                  {doc} ✓
                </span>
              ))}
            </div>
          </div>

          {/* Readiness Pill */}
          <div className="rounded-xl border border-[#F3D19A] bg-[#FEF6E7] px-3 py-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D97706] text-white">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <p className="text-[11px] font-bold leading-snug text-[#78350F]">
                Claim Readiness: 100% Complete — Ready to Send
              </p>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#FDE68A] overflow-hidden">
              <div className="h-full w-full rounded-full bg-[#15803D]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
