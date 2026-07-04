import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { HashRouter } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { AppRouter } from "@/router/AppRouter";

function LanguageSync() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const lang = i18n.language.startsWith("ar") ? "ar" : "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [i18n.language]);

  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <LanguageSync />
        <AppRouter />
      </HashRouter>
    </ThemeProvider>
  );
}
