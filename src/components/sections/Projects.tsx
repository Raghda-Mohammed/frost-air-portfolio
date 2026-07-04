import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Card } from "@/components/ui/Card";
import { ProjectThumb } from "@/components/ui/ProjectThumb";
import { projects } from "@/data/projects";
import { useLocalized } from "@/hooks/useLocalized";

export function Projects({ limit }: { limit?: number }) {
  const { t } = useTranslation();
  const { pick } = useLocalized();
  const list = limit ? projects.slice(0, limit) : projects;

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={t("projects.eyebrow")} title={t("projects.title")} subtitle={t("projects.subtitle")} align="center" />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08, ease: "easeOut" }}
            >
              <Card className="overflow-hidden p-0">
                <div className="relative h-48 w-full overflow-hidden">
                  <ProjectThumb seed={project.image} className="h-full w-full" />
                  <div className="absolute inset-x-3 top-3 flex justify-between text-xs font-mono-display">
                    <span className="rounded-full bg-navy-950/70 px-2.5 py-1 text-frost-300">
                      {t("projects.before")} {project.tempBefore}°
                    </span>
                    <span className="rounded-full bg-navy-950/70 px-2.5 py-1 text-copper-400">
                      {t("projects.after")} {project.tempAfter}°
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-copper-600 dark:text-copper-400">
                    {pick(project.category)}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-navy-900 dark:text-white">
                    {pick(project.title)}
                  </h3>
                  <div className="mt-2 flex items-center gap-1.5 text-sm text-navy-500 dark:text-frost-200/60">
                    <MapPin className="h-3.5 w-3.5" />
                    {pick(project.location)}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
