import { useTranslation } from "react-i18next";
import { SEO } from "@/components/layout/SEO";
import { Contact } from "@/components/sections/Contact";

export function ContactPage() {
  const { t } = useTranslation();

  return (
    <>
      <SEO title={t("contact.title")} description={t("contact.subtitle")} path="/contact" />
      <div className="pt-8">
        <Contact />
      </div>
    </>
  );
}
