import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { stats } from "@/data/stats";
import { useLocalized } from "@/hooks/useLocalized";
import { useCountUp } from "@/hooks/useCountUp";
import { Container } from "@/components/layout/Container";

function StatCounter({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const decimals = !Number.isInteger(value) ? 1 : 0;
  const { ref, display } = useCountUp<HTMLDivElement>(value, { decimals });

  return (
    <div ref={ref} className="text-center">
      <div className="font-mono-display text-4xl font-semibold text-white sm:text-5xl">
        {display}
        <span className="text-copper-400">{suffix}</span>
      </div>
      <p className="mt-2 text-sm text-frost-200/60">{label}</p>
    </div>
  );
}

export function Stats() {
  const { t } = useTranslation();
  const { pick } = useLocalized();

  return (
    <section className="bg-navy-900 py-16">
      <Container>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10 text-center text-sm font-medium uppercase tracking-widest text-frost-300/50"
        >
          {t("stats.title")}
        </motion.p>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((s) => (
            <StatCounter key={s.id} value={s.value} suffix={s.suffix} label={pick(s.label)} />
          ))}
        </div>
      </Container>
    </section>
  );
}
