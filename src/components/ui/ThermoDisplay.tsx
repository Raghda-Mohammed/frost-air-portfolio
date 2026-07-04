import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";

interface ThermoDisplayProps {
  roomTemp: number;
  targetTemp: number;
}

/**
 * A thermostat-style panel: dark bezel, mono "LED" digits, a frost-cyan glow.
 * On scroll into view, the readout counts down from room temperature to the
 * target — the visual thesis of the whole site (precise, engineered cooling).
 */
export function ThermoDisplay({ roomTemp, targetTemp }: ThermoDisplayProps) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [display, setDisplay] = useState(roomTemp);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2200;
    const start = performance.now();

    let raf: number;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2);
      setDisplay(roomTemp - (roomTemp - targetTemp) * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, roomTemp, targetTemp]);

  return (
    <div
      ref={ref}
      className="relative w-full max-w-xs rounded-3xl border border-navy-700 bg-navy-900 p-6 shadow-2xl shadow-navy-950/50"
    >
      <div className="absolute inset-0 -z-10 rounded-3xl bg-frost-500/10 blur-2xl" aria-hidden />

      <div className="flex items-center justify-between text-xs text-frost-300/70">
        <span>{t("hero.roomTemp")}</span>
        <span className="font-mono-display">{roomTemp}°</span>
      </div>

      <div className="my-4 flex items-baseline justify-center gap-1">
        <motion.span
          key={Math.round(display)}
          className="font-mono-display text-6xl font-semibold text-frost-400 tabular-nums"
          style={{ textShadow: "0 0 24px rgba(111,214,232,0.45)" }}
        >
          {display.toFixed(0)}
        </motion.span>
        <span className="font-mono-display text-2xl text-frost-400/70">°C</span>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-navy-700">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-copper-500 to-frost-400"
          initial={{ width: "0%" }}
          animate={{ width: isInView ? "100%" : "0%" }}
          transition={{ duration: 2.2, ease: "easeOut" }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-frost-300/70">
        <span>{t("hero.targetTemp")}</span>
        <span className="font-mono-display text-copper-400">{targetTemp}°</span>
      </div>
    </div>
  );
}
