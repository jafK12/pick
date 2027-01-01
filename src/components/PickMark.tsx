export function PickMark({
  inverted = false,
}: {
  inverted?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <svg width="30" height="30" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect width="36" height="36" rx="9" fill={inverted ? "#FFFFFF" : "#0F4C5C"} />
        <path
          d="M11 25V11h7.2c3.2 0 5.3 1.9 5.3 4.8 0 2.9-2.1 4.9-5.3 4.9h-3.6V25H11zm3.6-7.3h3.2c1.3 0 2.1-.7 2.1-1.9 0-1.1-.8-1.8-2.1-1.8h-3.2v3.7z"
          fill={inverted ? "#0F4C5C" : "#FFFFFF"}
        />
        <circle cx="25.5" cy="23.5" r="3.2" fill="#D97706" />
      </svg>
      <span
        className={`text-[18px] font-bold tracking-[-0.035em] leading-none ${
          inverted ? "text-white" : "text-[#0F172A]"
        }`}
      >
        PICK
      </span>
    </span>
  );
}
