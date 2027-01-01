"use client";

import { useEffect } from "react";
import { Globe, ShieldCheck, Smartphone, X } from "lucide-react";

interface InfoModalProps {
  mode: "android" | "web" | "privacy" | null;
  onClose: () => void;
}

export function InfoModal({ mode, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mode, onClose]);

  if (!mode) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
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
          <h2 id="info-modal-title" className="text-[15px] font-semibold">
            {mode === "android"
              ? "PICK for Android"
              : mode === "web"
                ? "PICK Web App"
                : "Privacy & Data Boundary"}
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

        <div className="p-6 space-y-4">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-full border"
            style={{
              borderColor: "var(--border-hairline)",
              color: "var(--accent)",
            }}
          >
            {mode === "android" ? (
              <Smartphone className="h-5 w-5" />
            ) : mode === "web" ? (
              <Globe className="h-5 w-5" />
            ) : (
              <ShieldCheck className="h-5 w-5" />
            )}
          </div>

          {mode === "privacy" ? (
            <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
              PICK collects only the damage photos, location, and documents you choose
              to include in your report. PICK is a free reporting software tool (ETB 0),
              not a licensed insurance company—your licensed insurer retains sole
              authority to review and pay claims.
            </p>
          ) : (
            <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
              {mode === "android"
                ? "Connect your official Play Store or signed Android APK URL in src/lib/content.ts to enable direct downloads. Always free for policyholders (ETB 0)."
                : "Connect your hosted web app URL in src/lib/content.ts so policyholders can report directly from any browser—offline-ready in Amharic and English."}
            </p>
          )}

          <button
            type="button"
            onClick={onClose}
            className="btn-pill-primary w-full py-2.5 text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
