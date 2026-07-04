import { useTranslation } from "react-i18next";
import { Snowflake } from "lucide-react";
import { SEO } from "@/components/layout/SEO";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export function NotFound() {
  const { t } = useTranslation();

  return (
    <>
      <SEO title={t("notFound.title")} description={t("notFound.subtitle")} path="/404" />
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-copper-500/10 text-copper-500">
          <Snowflake className="h-8 w-8" />
        </div>
        <h1 className="mt-6 font-display text-3xl font-semibold text-navy-900 dark:text-white">
          {t("notFound.title")}
        </h1>
        <p className="mt-2 text-navy-500 dark:text-frost-200/60">{t("notFound.subtitle")}</p>
        <Button to="/" className="mt-8">
          {t("notFound.cta")}
        </Button>
      </Container>
    </>
  );
}
