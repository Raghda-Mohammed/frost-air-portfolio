import type { FaqItem } from "@/types";

export const faqs: FaqItem[] = [
  {
    id: "f1",
    question: { en: "How long does installation take?", ar: "التركيب بياخد وقت قد إيه؟" },
    answer: {
      en: "A standard split unit takes 2–4 hours. Central and VRF systems are scheduled after a site survey.",
      ar: "الوحدة السبليت العادية بتاخد من 2 لـ4 ساعات. الأنظمة المركزية وVRF بنحدد مدتها بعد المعاينة.",
    },
  },
  {
    id: "f2",
    question: { en: "Do you offer a warranty?", ar: "هل يوجد ضمان؟" },
    answer: {
      en: "Yes — 2 years on labor and installation, plus the manufacturer's warranty on the unit itself.",
      ar: "نعم، ضمان سنتين على التركيب والعمالة، بالإضافة لضمان الشركة المصنعة على الجهاز.",
    },
  },
  {
    id: "f3",
    question: { en: "How often should I service my AC?", ar: "كل قد إيه لازم أعمل صيانة؟" },
    answer: {
      en: "We recommend a check every 3–4 months for homes, and monthly for commercial/industrial systems.",
      ar: "بننصح بفحص كل 3–4 شهور للمنازل، وشهريًا للأنظمة التجارية والصناعية.",
    },
  },
  {
    id: "f4",
    question: { en: "Do you work with all AC brands?", ar: "بتشتغلوا على كل الماركات؟" },
    answer: {
      en: "Yes, our technicians are trained across all major residential and commercial AC brands.",
      ar: "نعم، فنيونا مدربون على كل الماركات الرئيسية المنزلية والتجارية.",
    },
  },
];
