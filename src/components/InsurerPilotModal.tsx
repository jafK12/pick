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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="insurer-modal-title"
    >
      <div
        className="w-full max-w-md rounded-2xl border shadow-2xl overflow-hidden"
        style={{
          backgroundColor: "var(--bg-node)",
          borderColor: "var(--border-hairline)",
          color: "var(--ink-primary)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b px-6 py-4"
          style={{ borderColor: "var(--border-hairline)" }}
        >
          <h2 id="insurer-modal-title" className="text-[15px] font-semibold">
            For Licensed Insurers
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1.5 cursor-pointer"
            style={{ color: "var(--ink-secondary)" }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-4 text-center space-y-3">
              <div
                className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border"
                style={{
                  borderColor: "var(--border-hairline)",
                  color: "var(--accent)",
                }}
              >
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold">Inquiry captured</h3>
              <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
                Thank you, {org}. Institutional onboarding note recorded ({email}).
              </p>
              <button
                type="button"
                onClick={onClose}
                className="btn-pill-primary mt-2 py-2.5 text-sm"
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
              <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                PICK is a free digital damage-reporting app for policyholders.
                Licensed insurers interested in receiving structured reports can
                leave an institutional contact below.
              </p>
              <input
                type="text"
                required
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder="Insurance company name"
                aria-label="Insurance company name"
                className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
                style={{
                  backgroundColor: "var(--bg-primary)",
                  borderColor: "var(--border-strong)",
                  color: "var(--ink-primary)",
                }}
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Institutional email"
                aria-label="Institutional email"
                className="w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
                style={{
                  backgroundColor: "var(--bg-primary)",
                  borderColor: "var(--border-strong)",
                  color: "var(--ink-primary)",
                }}
              />
              <button
                type="submit"
                className="btn-pill-primary w-full py-2.5 text-sm"
              >
                Send Note
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
