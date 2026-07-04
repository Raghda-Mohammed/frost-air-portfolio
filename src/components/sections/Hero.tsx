import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, PlayCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ThermoDisplay } from "@/components/ui/ThermoDisplay";
import { useLocalized } from "@/hooks/useLocalized";

export function Hero() {
  const { t } = useTranslation();
  const { isRtl } = useLocalized();
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section className="relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24">
      {/* Ambient frost-drift background — pure decoration, respects prefers-reduced-motion */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="animate-drift absolute -top-24 -end-24 h-96 w-96 rounded-full bg-frost-400/20 blur-3xl dark:bg-frost-500/10" />
        <div className="animate-drift absolute -bottom-32 -start-16 h-80 w-80 rounded-full bg-copper-400/10 blur-3xl dark:bg-copper-500/10" />
      </div>

      <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rtl:text-right ltr:text-left"
        >
          <Badge>{t("hero.eyebrow")}</Badge>
          <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.1] tracking-tight text-navy-900 sm:text-5xl lg:text-6xl dark:text-white">
            {t("hero.title")}
          </h1>
          <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-navy-500 dark:text-frost-200/70">
            {t("hero.subtitle")}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button to="/contact" icon={<Arrow className="h-4 w-4" />}>
              {t("hero.ctaPrimary")}
            </Button>
            <Button to="/projects" variant="ghost" icon={<PlayCircle className="h-4 w-4" />}>
              {t("hero.ctaSecondary")}
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="flex justify-center lg:justify-end"
        >
          <ThermoDisplay roomTemp={34} targetTemp={22} />
        </motion.div>
      </Container>
    </section>
  );
}
