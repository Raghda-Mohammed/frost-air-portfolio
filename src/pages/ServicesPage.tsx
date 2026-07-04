import { useTranslation } from "react-i18next";
import { SEO } from "@/components/layout/SEO";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

export function ServicesPage() {
  const { t } = useTranslation();

  return (
    <>
      <SEO title={t("services.title")} description={t("services.subtitle")} path="/services" />
      <div className="pt-8">
        <Services />
      </div>
      <Process />
      <FAQ />
      <CTA />
    </>
  );
}
