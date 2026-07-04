import type { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-navy-200/60 bg-white/70 backdrop-blur-sm dark:border-navy-700/60 dark:bg-navy-800/50 ${className}`}
    >
      {children}
    </div>
  );
}
