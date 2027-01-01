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
  const [selectedType, setSelectedType] = useState<InquiryType>(inquiryType);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedType(inquiryType);
    if (open) {
      setSubmitted(false);
    }
  }, [inquiryType, open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/60 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-white shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
          <div>
            <p className="text-xs font-semibold text-[#0F4C5C]">
              {selectedType === "mou"
                ? "12-Week Zero-Cash Evaluation MOU"
                : "Executive & Claims Walkthrough"}
            </p>
            <h2
              id="demo-modal-title"
              className="mt-0.5 text-lg font-bold tracking-[-0.02em] text-[#0F172A]"
            >
              {selectedType === "mou"
                ? "Explore 12-Week Evaluation MOU"
                : "Request Live MVP Demo"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-[#E2E8F0] bg-white p-1.5 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EDF7F0] border border-[#B8DFC4] text-[#15803D]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#0F172A]">
                Request details captured
              </h3>
              <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                Thank you, <span className="font-semibold">{organization}</span>. Your{" "}
                {selectedType === "mou"
                  ? "12-Week Evaluation MOU inquiry"
                  : "Live MVP Demo request"}{" "}
                for <span className="font-medium">{role}</span> has been recorded in this
                interactive preview ({email}).
              </p>
              <p className="mt-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#64748B]">
                Preview notice: No personal contact data is exposed on this static site;
                connect this form to your institutional intake endpoint prior to
                production launch.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#0F4C5C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#16657A] cursor-pointer"
              >
                Return to Overview
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Toggle inquiry type */}
              <div className="grid grid-cols-2 gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1">
                <button
                  type="button"
                  onClick={() => setSelectedType("demo")}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    selectedType === "demo"
                      ? "bg-white text-[#0F4C5C] shadow-xs ring-1 ring-[#E2E8F0]"
                      : "text-[#64748B] hover:text-[#0F172A]"
                  }`}
                >
                  Live MVP Demo
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedType("mou")}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    selectedType === "mou"
                      ? "bg-white text-[#0F4C5C] shadow-xs ring-1 ring-[#E2E8F0]"
                      : "text-[#64748B] hover:text-[#0F172A]"
                  }`}
                >
                  12-Week MOU
                </button>
              </div>

              <div>
                <label
                  htmlFor="org-name"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Organization Name
                </label>
                <input
                  id="org-name"
                  type="text"
                  required
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="e.g., Commercial Insurer S.C."
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="org-role"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Role
                </label>
                <select
                  id="org-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/20"
                >
                  {ROLE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="work-email"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Work Email
                </label>
                <input
                  id="work-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="claims@organization.et"
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="portfolio-size"
                  className="block text-xs font-semibold text-[#0F172A] mb-1.5"
                >
                  Annual Claims / Portfolio Size{" "}
                  <span className="font-normal text-[#64748B]">(Optional)</span>
                </label>
                <input
                  id="portfolio-size"
                  type="text"
                  value={portfolioSize}
                  onChange={(e) => setPortfolioSize(e.target.value)}
                  placeholder="e.g., 8,000 motor & commercial claims/yr"
                  className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#0F4C5C]/20"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-[11px] text-[#64748B]">
                  Strictly non-underwriting software evaluation.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-lg bg-[#0F4C5C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16657A] cursor-pointer"
                >
                  {selectedType === "mou"
                    ? "Submit MOU Inquiry"
                    : "Submit Demo Request"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
