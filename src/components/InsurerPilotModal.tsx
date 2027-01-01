"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";

interface InsurerPilotModalProps {
  open: boolean;
  onClose: () => void;
}

export function InsurerPilotModal({ open, onClose }: InsurerPilotModalProps) {
  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) setSubmitted(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="insurer-modal-title"
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 id="insurer-modal-title" className="text-base font-bold text-slate-900">
            Insurer Parallel Pilot Onboarding
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-4 text-center space-y-3">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#EDF7F0] text-[#15803D]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Inquiry captured</h3>
              <p className="text-sm text-slate-600">
                Thank you, {org}. We recorded your institutional onboarding note ({email}).
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 rounded-full bg-[#0F4C5C] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#16657A] cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4"
            >
              <p className="text-sm text-slate-600 leading-relaxed">
                For NBE-licensed insurers exploring a parallel, non-disruptive onboarding
                pilot alongside existing claims systems.
              </p>
              <input
                type="text"
                required
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder="Insurance company name"
                aria-label="Insurance company name"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Institutional email"
                aria-label="Institutional email"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none"
              />
              <p className="text-[11px] text-slate-500">
                PICK is a damage-reporting software tool only—licensed insurers retain full
                review and payout authority.
              </p>
              <button
                type="submit"
                className="w-full rounded-full bg-[#0F4C5C] py-2.5 text-sm font-semibold text-white hover:bg-[#16657A] cursor-pointer"
              >
                Send Onboarding Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
