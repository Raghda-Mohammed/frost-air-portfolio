import { useTranslation } from "react-i18next";
import { SEO } from "@/components/layout/SEO";
import { Projects } from "@/components/sections/Projects";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";

export function ProjectsPage() {
  const { t } = useTranslation();

  return (
    <>
      <SEO title={t("projects.title")} description={t("projects.subtitle")} path="/projects" />
      <div className="pt-8">
        <Projects />
      </div>
      <Testimonials />
      <CTA />
    </>
  );
}
