import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Star, Quote } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Card } from "@/components/ui/Card";
import { testimonials } from "@/data/testimonials";
import { useLocalized } from "@/hooks/useLocalized";

export function Testimonials() {
  const { t } = useTranslation();
  const { pick } = useLocalized();

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={t("testimonials.eyebrow")} title={t("testimonials.title")} align="center" />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.45, delay: i * 0.1, ease: "easeOut" }}
            >
              <Card className="h-full p-7">
                <Quote className="h-6 w-6 text-copper-400/60" />
                <p className="mt-4 text-sm leading-relaxed text-navy-600 dark:text-frost-200/80">
                  {pick(item.quote)}
                </p>
                <div className="mt-5 flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${idx < item.rating ? "fill-copper-500 text-copper-500" : "text-navy-200 dark:text-navy-700"}`}
                    />
                  ))}
                </div>
                <div className="mt-4 border-t border-navy-200/60 pt-4 dark:border-navy-700/60">
                  <p className="font-semibold text-navy-900 dark:text-white">{pick(item.name)}</p>
                  <p className="text-xs text-navy-500 dark:text-frost-200/50">{pick(item.role)}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
