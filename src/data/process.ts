import type { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    id: "consult",
    step: 1,
    title: { en: "Consultation", ar: "الاستشارة" },
    description: {
      en: "We visit your space, measure the room, and calculate the exact cooling load you need.",
      ar: "نزور المكان، نقيس المساحة، ونحسب الحمل الحراري المطلوب بدقة.",
    },
  },
  {
    id: "proposal",
    step: 2,
    title: { en: "Proposal", ar: "العرض" },
    description: {
      en: "You receive a clear quote: unit specs, piping route, and a fixed price — no surprises.",
      ar: "تحصل على عرض واضح: مواصفات الجهاز، مسار المواسير، وسعر ثابت بدون مفاجآت.",
    },
  },
  {
    id: "install",
    step: 3,
    title: { en: "Installation", ar: "التركيب" },
    description: {
      en: "Certified technicians install and pressure-test the system on the agreed date.",
      ar: "فنيون معتمدون يقومون بالتركيب واختبار الضغط في الموعد المتفق عليه.",
    },
  },
  {
    id: "handover",
    step: 4,
    title: { en: "Handover & Care", ar: "التسليم والمتابعة" },
    description: {
      en: "We walk you through the system and schedule your first free maintenance check.",
      ar: "نشرح لك طريقة استخدام الجهاز ونحدد موعد أول زيارة صيانة مجانية.",
    },
  },
];
