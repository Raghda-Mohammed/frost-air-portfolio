import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
}

export function SectionHeading({ eyebrow, title, subtitle, align = "start" }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`mx-auto max-w-2xl ${align === "center" ? "text-center" : "rtl:text-right ltr:text-left"}`}
    >
      <Badge>{eyebrow}</Badge>
      <h2 className="mt-4 text-balance font-display text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-balance text-base leading-relaxed text-navy-500 dark:text-frost-200/70">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
