import { useTranslation } from "react-i18next";
import type { LocalizedText } from "@/types";

export function useLocalized() {
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith("ar") ? "ar" : "en";

  const pick = (text: LocalizedText): string => text[lang];

  return { pick, lang, isRtl: lang === "ar" };
}
