import { appConfig } from "@/lib/app-config";
import { HiDownload } from "react-icons/hi";

interface DownloadButtonProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  showIcon?: boolean;
  label?: string;
}

const sizeClasses = {
  sm: "px-4 py-2 text-xs rounded-xl",
  md: "px-6 py-3.5 text-sm rounded-2xl",
  lg: "px-8 py-4 text-base rounded-2xl",
};

export function DownloadButton({
  size = "md",
  className = "",
  showIcon = true,
  label = "Download APK",
}: DownloadButtonProps) {
  return (
    <a
      href={appConfig.downloadPath}
      download="Pick.apk"
      className={`btn-primary ${sizeClasses[size]} ${className}`}
      aria-label={`Download ${appConfig.name} APK version ${appConfig.version}`}
    >
      {showIcon && <HiDownload className={size === "sm" ? "h-4 w-4" : "h-5 w-5"} aria-hidden="true" />}
      {label}
    </a>
  );
}
