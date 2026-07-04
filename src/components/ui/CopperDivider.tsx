export function CopperDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`} aria-hidden>
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="h-8 w-full opacity-40">
        <path
          d="M0 20 C 150 0, 250 40, 400 20 S 650 0, 800 20 S 1050 40, 1200 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-copper-500"
          strokeLinecap="round"
        />
        <circle cx="400" cy="20" r="4" className="fill-copper-500" />
        <circle cx="800" cy="20" r="4" className="fill-frost-400" />
      </svg>
    </div>
  );
}
