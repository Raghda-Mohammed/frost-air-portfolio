import type { StatItem } from "@/types";

export const stats: StatItem[] = [
  { id: "installs", value: 4200, suffix: "+", label: { en: "Units installed", ar: "جهاز تم تركيبه" } },
  { id: "years", value: 14, suffix: "", label: { en: "Years of service", ar: "سنة خبرة" } },
  { id: "response", value: 45, suffix: "min", label: { en: "Avg. response time", ar: "متوسط زمن الاستجابة" } },
  { id: "rating", value: 4.9, suffix: "/5", label: { en: "Average rating", ar: "متوسط التقييم" } },
];
