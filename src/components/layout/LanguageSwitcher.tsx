import { useTranslation } from "react-i18next";
import { Languages } from "lucide-react";

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const isAr = i18n.language.startsWith("ar");

  const switchLang = () => {
    i18n.changeLanguage(isAr ? "en" : "ar");
  };

  return (
    <button
      onClick={switchLang}
      aria-label={t("language.toggle")}
      title={t("language.toggle")}
      className="flex h-10 items-center gap-1.5 rounded-full border border-navy-200 px-3.5 text-sm font-semibold text-navy-700 transition-colors hover:border-copper-500 hover:text-copper-600 dark:border-navy-700 dark:text-frost-200 dark:hover:text-copper-400"
    >
      <Languages className="h-4 w-4" />
      {isAr ? "EN" : "عربي"}
    </button>
  );
}
