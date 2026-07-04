import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Phone, Mail, MapPin, Clock, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { useLocalized } from "@/hooks/useLocalized";

type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const { t } = useTranslation();
  const { pick } = useLocalized();
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    const { serviceId, templateId, publicKey } = siteConfig.emailjs;
    if (!serviceId || !templateId || !publicKey) {
      console.error(
        "EmailJS is not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY in your .env file."
      );
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, { publicKey });
      setStatus("success");
      formRef.current.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const infoItems = [
    { icon: Phone, label: t("contact.info.phone"), value: siteConfig.phone, href: `tel:${siteConfig.phone}`, dir: "ltr" as const },
    { icon: Mail, label: t("contact.info.email"), value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: MapPin, label: t("contact.info.address"), value: pick(siteConfig.address) },
    { icon: Clock, label: t("contact.info.hours"), value: pick(siteConfig.workingHours) },
  ];

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={t("contact.eyebrow")} title={t("contact.title")} subtitle={t("contact.subtitle")} align="center" />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <Card className="h-full space-y-6 p-7">
              {infoItems.map((item) => (
                <div key={item.label} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-copper-500/10 text-copper-600 dark:text-copper-400">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-navy-400 dark:text-frost-200/40">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a href={item.href} dir={item.dir} className="text-sm font-medium text-navy-800 hover:text-copper-600 dark:text-frost-100 dark:hover:text-copper-400">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-navy-800 dark:text-frost-100">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <Card className="p-7">
              <form ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-frost-200">
                    {t("contact.form.name")}
                  </label>
                  <input
                    id="name"
                    name="user_name"
                    required
                    placeholder={t("contact.form.namePlaceholder")}
                    className="w-full rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-800 outline-none transition-colors focus:border-copper-500 dark:border-navy-700 dark:bg-navy-800 dark:text-frost-100"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-frost-200">
                    {t("contact.form.phone")}
                  </label>
                  <input
                    id="phone"
                    name="user_phone"
                    type="tel"
                    required
                    dir="ltr"
                    placeholder={t("contact.form.phonePlaceholder")}
                    className="w-full rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-800 outline-none transition-colors focus:border-copper-500 dark:border-navy-700 dark:bg-navy-800 dark:text-frost-100"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-frost-200">
                    {t("contact.form.email")}
                  </label>
                  <input
                    id="email"
                    name="user_email"
                    type="email"
                    required
                    dir="ltr"
                    placeholder={t("contact.form.emailPlaceholder")}
                    className="w-full rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-800 outline-none transition-colors focus:border-copper-500 dark:border-navy-700 dark:bg-navy-800 dark:text-frost-100"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-frost-200">
                    {t("contact.form.service")}
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-800 outline-none transition-colors focus:border-copper-500 dark:border-navy-700 dark:bg-navy-800 dark:text-frost-100"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={pick(s.title)}>
                        {pick(s.title)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-frost-200">
                    {t("contact.form.message")}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder={t("contact.form.messagePlaceholder")}
                    className="w-full resize-none rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-800 outline-none transition-colors focus:border-copper-500 dark:border-navy-700 dark:bg-navy-800 dark:text-frost-100"
                  />
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-copper-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-copper-600 disabled:opacity-60 sm:w-auto"
                  >
                    {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                    {status === "sending" ? t("contact.form.sending") : t("contact.form.submit")}
                  </button>

                  {status === "success" && (
                    <p className="mt-3 flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> {t("contact.form.success")}
                    </p>
                  )}
                  {status === "error" && (
                    <p className="mt-3 flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
                      <AlertCircle className="h-4 w-4" /> {t("contact.form.error")}
                    </p>
                  )}
                </div>
              </form>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
