import { HiDownload } from "react-icons/hi";
import type { AppVariant } from "@/lib/app-config";

interface DownloadButtonProps {
  app: AppVariant;
  size?: "sm" | "md" | "lg";
  className?: string;
  showIcon?: boolean;
  label?: string;
  variant?: "primary" | "accent";
}

const sizeClasses = {
  sm: "px-4 py-2 text-xs rounded-xl",
  md: "px-6 py-3.5 text-sm rounded-2xl",
  lg: "px-8 py-4 text-base rounded-2xl",
};

export function DownloadButton({
  app,
  size = "md",
  className = "",
  showIcon = true,
  label,
  variant = "primary",
}: DownloadButtonProps) {
  const buttonLabel = label ?? `Download ${app.name}`;
  const buttonClass = variant === "accent" ? "btn-accent" : "btn-primary";

  return (
    <a
      href={app.downloadPath}
      download={app.downloadFilename}
      className={`${buttonClass} ${sizeClasses[size]} ${className}`}
      aria-label={`Download ${app.name} APK version ${app.version}`}
    >
      {showIcon && <HiDownload className={size === "sm" ? "h-4 w-4" : "h-5 w-5"} aria-hidden="true" />}
      {buttonLabel}
    </a>
  );
}
