import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { processSteps } from "@/data/process";
import { useLocalized } from "@/hooks/useLocalized";

export function Process() {
  const { t } = useTranslation();
  const { pick } = useLocalized();

  return (
    <section className="bg-frost-100/60 py-20 sm:py-28 dark:bg-navy-800/30">
      <Container>
        <SectionHeading eyebrow={t("process.eyebrow")} title={t("process.title")} subtitle={t("process.subtitle")} align="center" />

        <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="absolute top-7 hidden h-px w-full bg-gradient-to-r from-transparent via-copper-400/40 to-transparent lg:block"
            aria-hidden
          />
          {processSteps.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.45, delay: i * 0.1, ease: "easeOut" }}
              className="relative rtl:text-right ltr:text-left"
            >
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 font-mono-display text-xl font-semibold text-copper-400 dark:bg-navy-950">
                0{step.step}
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-navy-900 dark:text-white">
                {pick(step.title)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-frost-200/60">
                {pick(step.description)}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
