export const siteConfig = {
  name: { en: "Frost Air", ar: "فروست إير" },
  tagline: {
    en: "Precision cooling. Real comfort.",
    ar: "تبريد دقيق. راحة حقيقية.",
  },
  phone: "+201234567890",
  whatsapp: "201234567890",
  email: "info@frostair-example.com",
  address: {
    en: "12 Cooling St., New Cairo, Egypt",
    ar: "12 شارع التبريد، القاهرة الجديدة، مصر",
  },
  workingHours: {
    en: "Sat–Thu, 9:00 AM – 8:00 PM",
    ar: "السبت–الخميس، 9:00 ص – 8:00 م",
  },
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
  },
  // EmailJS credentials — replace with your own project's IDs (see .env.example)
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? "",
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "",
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? "",
  },
};
