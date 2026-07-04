import { Snowflake, Wrench, ShieldCheck, Building2, Fan, Gauge } from "lucide-react";
import type { ServiceItem } from "@/types";

export const services: ServiceItem[] = [
  {
    id: "installation",
    icon: Snowflake,
    title: { en: "AC Installation", ar: "تركيب التكييفات" },
    description: {
      en: "Professional installation for split, window, and central units — sized correctly for your space.",
      ar: "تركيب احترافي لأجهزة التكييف السبليت والشباك والمركزي، بالحجم الصحيح المناسب لمساحتك.",
    },
    features: [
      { en: "Free load calculation", ar: "حساب الحمل الحراري مجانًا" },
      { en: "Certified technicians", ar: "فنيون معتمدون" },
      { en: "Clean copper piping work", ar: "تمديدات نحاس نظيفة واحترافية" },
    ],
  },
  {
    id: "maintenance",
    icon: Wrench,
    title: { en: "Maintenance & Repair", ar: "الصيانة والإصلاح" },
    description: {
      en: "Scheduled maintenance and fast emergency repairs to keep your system running efficiently.",
      ar: "صيانة دورية وإصلاحات سريعة في الطوارئ للحفاظ على كفاءة جهازك.",
    },
    features: [
      { en: "Gas refill & leak check", ar: "إعادة شحن الغاز وكشف التسريب" },
      { en: "Coil & filter cleaning", ar: "تنظيف المكثف والفلاتر" },
      { en: "Same-day emergency visits", ar: "زيارات طوارئ في نفس اليوم" },
    ],
  },
  {
    id: "maintenance-contracts",
    icon: ShieldCheck,
    title: { en: "Maintenance Contracts", ar: "عقود الصيانة" },
    description: {
      en: "Annual contracts with scheduled visits, priority support, and discounted spare parts.",
      ar: "عقود سنوية بزيارات مجدولة، دعم بالأولوية، وخصومات على قطع الغيار.",
    },
    features: [
      { en: "Quarterly inspection visits", ar: "زيارات فحص كل 3 أشهر" },
      { en: "Priority emergency response", ar: "أولوية في الاستجابة للطوارئ" },
      { en: "Discounted spare parts", ar: "خصومات على قطع الغيار" },
    ],
  },
  {
    id: "commercial",
    icon: Building2,
    title: { en: "Commercial HVAC", ar: "تكييف المنشآت التجارية" },
    description: {
      en: "Design and installation of central and VRF systems for offices, retail, and factories.",
      ar: "تصميم وتركيب أنظمة التكييف المركزي وVRF للمكاتب والمحلات والمصانع.",
    },
    features: [
      { en: "Custom system design", ar: "تصميم أنظمة مخصصة" },
      { en: "VRF & chiller systems", ar: "أنظمة VRF والشيلرات" },
      { en: "Energy-efficiency audits", ar: "تقييم كفاءة استهلاك الطاقة" },
    ],
  },
  {
    id: "duct-cleaning",
    icon: Fan,
    title: { en: "Duct Cleaning", ar: "تنظيف مجاري الهواء" },
    description: {
      en: "Deep cleaning of air ducts to improve air quality and system efficiency.",
      ar: "تنظيف عميق لمجاري الهواء لتحسين جودة الهواء وكفاءة الجهاز.",
    },
    features: [
      { en: "Air quality testing", ar: "فحص جودة الهواء" },
      { en: "Anti-bacterial treatment", ar: "معالجة مضادة للبكتيريا" },
      { en: "Odor elimination", ar: "إزالة الروائح" },
    ],
  },
  {
    id: "consultation",
    icon: Gauge,
    title: { en: "Efficiency Consulting", ar: "استشارات كفاءة الطاقة" },
    description: {
      en: "On-site assessment to reduce electricity bills without compromising comfort.",
      ar: "تقييم ميداني لتقليل فاتورة الكهرباء دون التأثير على الراحة الحرارية.",
    },
    features: [
      { en: "Thermal imaging survey", ar: "مسح بالتصوير الحراري" },
      { en: "Usage optimization plan", ar: "خطة لتحسين الاستهلاك" },
      { en: "ROI-based upgrade advice", ar: "توصيات ترقية مبنية على العائد" },
    ],
  },
];
