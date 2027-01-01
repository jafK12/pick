"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { ROLE_OPTIONS, type InquiryType } from "@/lib/content";

interface DemoModalProps {
  open: boolean;
  inquiryType: InquiryType;
  onClose: () => void;
}

export function DemoModal({ open, inquiryType, onClose }: DemoModalProps) {
  const [organization, setOrganization] = useState("");
  const [role, setRole] = useState<string>(ROLE_OPTIONS[0]);
  const [email, setEmail] = useState("");
  const [portfolioSize, setPortfolioSize] = useState("");
  const [type, setType] = useState<InquiryType>(inquiryType);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setType(inquiryType);
    if (open) setSubmitted(false);
  }, [inquiryType, open]);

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
      aria-labelledby="modal-title"
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 id="modal-title" className="text-base font-bold text-slate-900">
            {type === "mou" ? "12-Week Evaluation MOU" : "Request Live MVP Demo"}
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
              <h3 className="text-base font-bold text-slate-900">Request captured</h3>
              <p className="text-sm text-slate-600">
                {organization} · {role} · {email}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-3 rounded-full bg-[#0F4C5C] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#16657A] cursor-pointer"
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
              <div className="grid grid-cols-2 gap-1 rounded-full bg-slate-100 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setType("demo")}
                  className={`rounded-full py-1.5 cursor-pointer ${
                    type === "demo" ? "bg-white text-[#0F4C5C] shadow-xs" : "text-slate-500"
                  }`}
                >
                  Live Demo
                </button>
                <button
                  type="button"
                  onClick={() => setType("mou")}
                  className={`rounded-full py-1.5 cursor-pointer ${
                    type === "mou" ? "bg-white text-[#0F4C5C] shadow-xs" : "text-slate-500"
                  }`}
                >
                  12-Week MOU
                </button>
              </div>

              <input
                type="text"
                required
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Organization name"
                aria-label="Organization name"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none"
              />

              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                aria-label="Role"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-[#0F4C5C] focus:outline-none"
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email"
                aria-label="Work email"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none"
              />

              <input
                type="text"
                value={portfolioSize}
                onChange={(e) => setPortfolioSize(e.target.value)}
                placeholder="Annual claims volume (optional)"
                aria-label="Annual claims volume"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none"
              />

              <button
                type="submit"
                className="w-full rounded-full bg-[#0F4C5C] py-3 text-sm font-semibold text-white hover:bg-[#16657A] cursor-pointer"
              >
                {type === "mou" ? "Submit MOU Inquiry" : "Request Live Demo"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
