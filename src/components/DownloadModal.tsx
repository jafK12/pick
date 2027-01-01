"use client";

import { useEffect } from "react";
import { Globe, Smartphone, X } from "lucide-react";

interface DownloadModalProps {
  channel: "android" | "web" | null;
  onClose: () => void;
}

export function DownloadModal({ channel, onClose }: DownloadModalProps) {
  useEffect(() => {
    if (!channel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [channel, onClose]);

  if (!channel) return null;

  const isAndroid = channel === "android";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 id="download-modal-title" className="text-base font-bold text-slate-900">
            {isAndroid ? "PICK for Android" : "PICK Web App"}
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

        <div className="p-6 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF5F7] text-[#0F4C5C]">
            {isAndroid ? (
              <Smartphone className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Globe className="h-6 w-6" aria-hidden="true" />
            )}
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {isAndroid
                ? "Public Android link will be connected here"
                : "Public Web App link will be connected here"}
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {isAndroid
                ? "PICK is free for policyholders (ETB 0). Wire your official Play Store or signed APK URL in src/lib/content.ts to enable one-tap installation."
                : "Report right from your mobile or desktop browser—no installation required. Wire your live web app URL in src/lib/content.ts when ready."}
            </p>
          </div>
          <div className="rounded-xl border border-[#F3D19A] bg-[#FEF6E7] px-4 py-2.5 text-xs font-medium text-[#92400E]">
            Always ETB 0 for policyholders · Amharic &amp; English · Works offline
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-full bg-[#0F4C5C] py-2.5 text-sm font-semibold text-white hover:bg-[#16657A] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
