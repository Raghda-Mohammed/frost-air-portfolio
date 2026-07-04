import { useTranslation } from "react-i18next";
import { SEO } from "@/components/layout/SEO";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";

export function Home() {
  const { t } = useTranslation();

  return (
    <>
      <SEO title={t("hero.title")} description={t("hero.subtitle")} path="/" />
      <Hero />
      <Stats />
      <Services limit={6} />
      <Process />
      <Projects limit={3} />
      <Testimonials />
      <CTA />
    </>
  );
}
