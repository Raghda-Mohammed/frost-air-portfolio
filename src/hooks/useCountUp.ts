import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

/**
 * Animates a number from 0 (or `from`) to `target` once the element scrolls into view.
 * Used by the thermostat-style readouts to feel like a live digital display.
 */
export function useCountUp<T extends HTMLElement = HTMLDivElement>(
  target: number,
  options?: { duration?: number; from?: number; decimals?: number }
) {
  const { duration = 1400, from = 0, decimals = 0 } = options ?? {};
  const ref = useRef<T | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!isInView) return;
    let raf: number;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(from + (target - from) * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, target, from, duration]);

  const display = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

  return { ref, display, isInView };
}
