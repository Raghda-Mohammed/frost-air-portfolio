import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { siteConfig } from "@/data/site";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
}

function setMeta(name: string, content: string, attr: "name" | "property" = "name") {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setJsonLd(id: string, data: Record<string, unknown>) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.id = id;
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

/** Updates document title/meta/JSON-LD on every route + language change. Mount once per page. */
export function SEO({ title, description, path = "/" }: SEOProps) {
  const { i18n } = useTranslation();

  useEffect(() => {
    const fullTitle = `${title} | ${siteConfig.name[i18n.language.startsWith("ar") ? "ar" : "en"]}`;
    document.title = fullTitle;
    setMeta("description", description);
    setMeta("og:title", fullTitle, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", window.location.href, "property");

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.href;

    setJsonLd("ld-local-business", {
      "@context": "https://schema.org",
      "@type": "HVACBusiness",
      name: siteConfig.name.en,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.en,
      },
    });
  }, [title, description, path, i18n.language]);

  return null;
}
