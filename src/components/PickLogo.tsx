import Image from "next/image";
import { appConfig } from "@/lib/app-config";

interface PickLogoProps {
  className?: string;
}

export function PickLogo({ className = "h-10 w-10" }: PickLogoProps) {
  return (
    <Image
      src={appConfig.logoPath}
      alt={`${appConfig.name} logo`}
      width={48}
      height={48}
      className={`rounded-2xl object-cover ${className}`}
      priority
    />
  );
}
