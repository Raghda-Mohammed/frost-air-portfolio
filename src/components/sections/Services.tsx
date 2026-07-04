import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Card } from "@/components/ui/Card";
import { services } from "@/data/services";
import { useLocalized } from "@/hooks/useLocalized";

export function Services({ limit }: { limit?: number }) {
  const { t } = useTranslation();
  const { pick } = useLocalized();
  const list = limit ? services.slice(0, limit) : services;

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={t("services.eyebrow")}
          title={t("services.title")}
          subtitle={t("services.subtitle")}
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08, ease: "easeOut" }}
              >
                <Card className="group h-full p-7 transition-colors hover:border-copper-400/50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-frost-500/10 text-frost-600 dark:bg-frost-400/10 dark:text-frost-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-navy-900 dark:text-white">
                    {pick(service.title)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy-500 dark:text-frost-200/60">
                    {pick(service.description)}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {service.features.map((f, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-navy-600 dark:text-frost-200/70">
                        <span className="h-1 w-1 rounded-full bg-copper-500" />
                        {pick(f)}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-copper-600 opacity-0 transition-opacity group-hover:opacity-100 dark:text-copper-400">
                    {t("services.learnMore")}
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
