import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { CopperDivider } from "@/components/ui/CopperDivider";
import { useLocalized } from "@/hooks/useLocalized";

export function CTA() {
  const { t } = useTranslation();
  const { isRtl } = useLocalized();
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section className="relative overflow-hidden bg-navy-900 py-20">
      <CopperDivider className="absolute top-0 text-frost-400" />
      <Container className="text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-balance font-display text-3xl font-semibold text-white sm:text-4xl"
        >
          {t("cta.title")}
        </motion.h2>
        <p className="mx-auto mt-4 max-w-xl text-balance text-frost-200/70">{t("cta.subtitle")}</p>
        <div className="mt-8 flex justify-center">
          <Button to="/contact" icon={<Arrow className="h-4 w-4" />}>
            {t("cta.button")}
          </Button>
        </div>
      </Container>
      <CopperDivider className="absolute bottom-0 rotate-180 text-frost-400" />
    </section>
  );
}
