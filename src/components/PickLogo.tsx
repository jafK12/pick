interface PickLogoProps {
  className?: string;
}

export function PickLogo({ className = "h-10 w-10" }: PickLogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="14" fill="url(#logo-gradient)" />
      <path
        d="M14 32V16h8.5c4.2 0 7 2.8 7 6.5 0 2.2-1 4-2.8 5l4.3 4.5H26l-3.8-4H18v4H14zm4-8h4c1.5 0 2.5-1 2.5-2.5S23.5 19 22 19h-4v5z"
        fill="white"
      />
      <defs>
        <linearGradient id="logo-gradient" x1="0" y1="0" x2="48" y2="48">
          <stop stopColor="#10b981" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>
    </svg>
  );
}
