import { useEffect, useState } from "react";
import { NavLink as RouterNavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Snowflake } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import { useLocalized } from "@/hooks/useLocalized";

const links = [
  { key: "home", path: "/" },
  { key: "about", path: "/about" },
  { key: "services", path: "/services" },
  { key: "projects", path: "/projects" },
  { key: "contact", path: "/contact" },
];

export function Header() {
  const { t } = useTranslation();
  const { pick } = useLocalized();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-navy-200/60 bg-frost-50/85 backdrop-blur-lg dark:border-navy-800 dark:bg-navy-900/85"
          : "bg-transparent"
      }`}
    >
      <Container className="flex h-[4.5rem] items-center justify-between py-3.5">
        <RouterNavLink to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900 text-copper-400 dark:bg-frost-400/10">
            <Snowflake className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold text-navy-900 dark:text-white">
            {pick(siteConfig.name)}
          </span>
        </RouterNavLink>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <RouterNavLink
              key={link.key}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-copper-600 dark:text-copper-400"
                    : "text-navy-600 hover:text-copper-600 dark:text-frost-200/80 dark:hover:text-copper-400"
                }`
              }
            >
              {t(`nav.${link.key}`)}
            </RouterNavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSwitcher />
          <ThemeToggle />
          <Button to="/contact" className="ms-1">
            {t("nav.getQuote")}
          </Button>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-200 text-navy-700 dark:border-navy-700 dark:text-frost-200 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-navy-200/60 bg-frost-50 dark:border-navy-800 dark:bg-navy-900 lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {links.map((link) => (
                <RouterNavLink
                  key={link.key}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? "bg-copper-500/10 text-copper-600 dark:text-copper-400"
                        : "text-navy-600 dark:text-frost-200/80"
                    }`
                  }
                >
                  {t(`nav.${link.key}`)}
                </RouterNavLink>
              ))}
              <div className="mt-3 flex items-center gap-2">
                <LanguageSwitcher />
                <ThemeToggle />
                <Button to="/contact" className="flex-1" onClick={() => setOpen(false)}>
                  {t("nav.getQuote")}
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
