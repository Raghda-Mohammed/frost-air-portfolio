import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Target, HandCoins, Zap } from "lucide-react";
import { SEO } from "@/components/layout/SEO";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { CTA } from "@/components/sections/CTA";

const values = [
  { icon: Target, titleKey: "about.values.v1title", bodyKey: "about.values.v1body" },
  { icon: HandCoins, titleKey: "about.values.v2title", bodyKey: "about.values.v2body" },
  { icon: Zap, titleKey: "about.values.v3title", bodyKey: "about.values.v3body" },
];

export function About() {
  const { t } = useTranslation();

  return (
    <>
      <SEO title={t("about.title")} description={t("about.body1")} path="/about" />

      <section className="py-20 sm:py-28">
        <Container className="max-w-3xl rtl:text-right ltr:text-left">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Badge>{t("about.eyebrow")}</Badge>
            <h1 className="mt-4 text-balance font-display text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl dark:text-white">
              {t("about.title")}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-navy-500 dark:text-frost-200/70">{t("about.body1")}</p>
            <p className="mt-4 text-base leading-relaxed text-navy-500 dark:text-frost-200/70">{t("about.body2")}</p>
          </motion.div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <SectionHeading eyebrow={t("about.eyebrow")} title={t("about.valuesTitle")} align="center" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {values.map((v, i) => (
              <motion.div
                key={v.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
              >
                <Card className="h-full p-7 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-copper-500/10 text-copper-600 dark:text-copper-400">
                    <v.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-navy-900 dark:text-white">
                    {t(v.titleKey)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-frost-200/60">{t(v.bodyKey)}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
