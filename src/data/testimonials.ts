import type { TestimonialItem } from "@/types";

export const testimonials: TestimonialItem[] = [
  {
    id: "t1",
    name: { en: "Ahmed Youssef", ar: "أحمد يوسف" },
    role: { en: "Villa owner, New Cairo", ar: "صاحب فيلا، القاهرة الجديدة" },
    quote: {
      en: "They calculated the right unit sizes for every room — no more hot spots. Installation was clean and on time.",
      ar: "حسبوا المقاس الصحيح لكل غرفة، ومفيش نقط سخونة تاني. التركيب كان نظيف وفي الميعاد.",
    },
    rating: 5,
  },
  {
    id: "t2",
    name: { en: "Mona Kamal", ar: "منى كمال" },
    role: { en: "Operations Manager, retail chain", ar: "مديرة عمليات، سلسلة محلات" },
    quote: {
      en: "Their maintenance contract cut our emergency callouts by half. Reliable and easy to reach.",
      ar: "عقد الصيانة معاهم قلل أعطال الطوارئ للنص. فريق موثوق وسهل التواصل معاه.",
    },
    rating: 5,
  },
  {
    id: "t3",
    name: { en: "Karim El-Sayed", ar: "كريم السيد" },
    role: { en: "Factory manager, 10th of Ramadan", ar: "مدير مصنع، مدينة العاشر من رمضان" },
    quote: {
      en: "The chiller system they designed handles our full production line without a single overheating incident.",
      ar: "نظام الشيلر اللي صمموه بيشغل خط الإنتاج بالكامل من غير أي مشكلة سخونة.",
    },
    rating: 4,
  },
];
