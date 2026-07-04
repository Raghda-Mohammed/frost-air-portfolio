import type { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-copper-500/30 bg-copper-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-copper-600 dark:text-copper-400">
      <span className="h-1.5 w-1.5 rounded-full bg-copper-500" />
      {children}
    </span>
  );
}
