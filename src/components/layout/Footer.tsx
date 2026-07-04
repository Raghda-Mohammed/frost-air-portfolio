import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Snowflake, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { useLocalized } from "@/hooks/useLocalized";

export function Footer() {
  const { t } = useTranslation();
  const { pick } = useLocalized();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-200/60 bg-white dark:border-navy-800 dark:bg-navy-950">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900 text-copper-400 dark:bg-frost-400/10">
              <Snowflake className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold text-navy-900 dark:text-white">
              {pick(siteConfig.name)}
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-navy-500 dark:text-frost-200/60">
            {t("footer.description")}
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a href={siteConfig.social.facebook} aria-label="Facebook" className="text-navy-400 hover:text-copper-500">
              <Facebook className="h-5 w-5" />
            </a>
            <a href={siteConfig.social.instagram} aria-label="Instagram" className="text-navy-400 hover:text-copper-500">
              <Instagram className="h-5 w-5" />
            </a>
            <a href={siteConfig.social.linkedin} aria-label="LinkedIn" className="text-navy-400 hover:text-copper-500">
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-navy-900 dark:text-white">
            {t("footer.quickLinks")}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-navy-500 dark:text-frost-200/60">
            {[
              { to: "/", label: t("nav.home") },
              { to: "/about", label: t("nav.about") },
              { to: "/services", label: t("nav.services") },
              { to: "/projects", label: t("nav.projects") },
              { to: "/contact", label: t("nav.contact") },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-copper-600 dark:hover:text-copper-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-navy-900 dark:text-white">
            {t("footer.servicesTitle")}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-navy-500 dark:text-frost-200/60">
            {services.slice(0, 5).map((s) => (
              <li key={s.id}>
                <Link to="/services" className="hover:text-copper-600 dark:hover:text-copper-400">
                  {pick(s.title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-navy-900 dark:text-white">
            {t("footer.contactTitle")}
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-navy-500 dark:text-frost-200/60">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-copper-500" />
              <a href={`tel:${siteConfig.phone}`} dir="ltr" className="hover:text-copper-600 dark:hover:text-copper-400">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-copper-500" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-copper-600 dark:hover:text-copper-400">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-500" />
              <span>{pick(siteConfig.address)}</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-navy-200/60 py-5 dark:border-navy-800">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-navy-400 sm:flex-row dark:text-frost-200/40">
          <span>
            © {year} {pick(siteConfig.name)}. {t("footer.rights")}
          </span>
        </Container>
      </div>
    </footer>
  );
}
