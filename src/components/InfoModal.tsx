"use client";

import { useEffect } from "react";
import { ShieldCheck, X } from "lucide-react";

interface InfoModalProps {
  title: string;
  body: string;
  closeLabel: string;
  open: boolean;
  onClose: () => void;
}

export function InfoModal({
  title,
  body,
  closeLabel,
  open,
  onClose,
}: InfoModalProps) {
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
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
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
            <ShieldCheck className="h-5 w-5" />
          </div>

          <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
            {body}
          </p>

          <button
            type="button"
            onClick={onClose}
            className="btn-pill-primary w-full py-2.5 text-sm"
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
