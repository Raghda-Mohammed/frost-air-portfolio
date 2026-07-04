# Frost Air — AC Company Portfolio

موقع بورتفوليو لشركة تكييفات، مبني بـ **React 19 + TypeScript + Tailwind CSS v4**، يدعم **الوضع الليلي**، **العربية/الإنجليزية (RTL/LTR)**، حركات **Framer Motion**، وفورم تواصل عبر **EmailJS**.

## التشغيل محليًا / Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## إعداد EmailJS (فورم التواصل)

1. أنشئ حساب على [emailjs.com](https://www.emailjs.com).
2. أضف Email Service وTemplate، والحقول المستخدمة في الفورم هي:
   `user_name`, `user_email`, `user_phone`, `service`, `message`.
3. انسخ `.env.example` إلى ملف جديد اسمه `.env` واملأ القيم:

```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

## هيكل المشروع / Project structure

```
src/
  components/
    layout/     # Header, Footer, SEO, theme & language toggles, container...
    sections/    # Hero, Services, Process, Projects, Testimonials, FAQ, CTA, Contact
    ui/          # Button, Card, Badge, ThermoDisplay (signature widget), etc.
  data/          # ← Edit these files to change site content (no code changes needed)
    site.ts        company info, phone, email, EmailJS ids
    services.ts     services grid
    process.ts       "how we work" steps
    stats.ts         homepage counters
    projects.ts      gallery / portfolio items
    testimonials.ts
    faq.ts
  i18n/
    locales/en.json  UI strings (English)
    locales/ar.json  UI strings (Arabic)
  context/       ThemeContext (dark mode)
  hooks/         useTheme, useLocalized, useCountUp
  layouts/       MainLayout (Header + page + Footer + WhatsApp button)
  pages/         Home, About, ServicesPage, ProjectsPage, ContactPage, NotFound
  router/        AppRouter (react-router-dom routes)
```

## أهم نقاط التعديل / Where to edit things

- **معلومات الشركة (اسم، هاتف، بريد، عنوان)** → `src/data/site.ts`
- **الخدمات** → `src/data/services.ts` (أضف/احذف عنصر من المصفوفة وسيظهر تلقائيًا)
- **المشاريع/الأعمال** → `src/data/projects.ts`
- **آراء العملاء** → `src/data/testimonials.ts`
- **نصوص الواجهة (أزرار، عناوين ثابتة)** → `src/i18n/locales/en.json` و `ar.json`
- **الألوان/الخطوط** → `src/index.css` داخل `@theme` (Tailwind v4 يُضبط بالكامل من ملف CSS)
- **اللغة الافتراضية** → `src/i18n/i18n.ts` (`fallbackLng`) و `index.html` (`lang`/`dir`)

## المزايا التقنية / Technical notes

- **Dark mode**: class-based (`ThemeContext` + `@custom-variant dark` في `index.css`), محفوظ في localStorage.
- **RTL/LTR**: يتغير `dir` و`lang` على `<html>` تلقائيًا مع تبديل اللغة؛ التنسيقات تستخدم `rtl:`/`ltr:` وخصائص Tailwind المنطقية (`ms-`, `me-`, `start-`, `end-`).
- **SEO**: مكوّن `SEO.tsx` مخصص (بدون مكتبات خارجية) يحدّث `title`/`meta description`/`canonical`/JSON-LD لكل صفحة، بالإضافة إلى `robots.txt` و`sitemap.xml` في `public/`.
- **الأداء**: عدّاد الأرقام والحرارة يعتمد على `IntersectionObserver` (عبر `framer-motion`'s `useInView`) فلا تشتغل الحركات إلا عند ظهور العنصر.
- **الصور**: بطاقات المشاريع تستخدم مكوّن `ProjectThumb` (تدرّج SVG مولّد) كبديل مؤقت — استبدله بصور حقيقية بسهولة داخل `Projects.tsx`.

## النشر / Deployment

المشروع عبارة عن Vite SPA عادي؛ يمكن نشره على Vercel, Netlify, أو أي استضافة static. تذكر إضافة متغيرات `VITE_EMAILJS_*` في إعدادات البيئة الخاصة بمنصة النشر.

### النشر على GitHub Pages

المشروع مُجهّز بالفعل للنشر على GitHub Pages:
- `vite.config.ts` يستخدم `base: "./"` (مسارات نسبية تعمل تحت أي اسم مستودع).
- التوجيه (`react-router-dom`) يستخدم `HashRouter` بدل `BrowserRouter` حتى تعمل الروابط الفرعية بدون إعداد إضافي على GitHub Pages.
- يوجد workflow جاهز في `.github/workflows/deploy.yml` يبني وينشر الموقع تلقائيًا عند كل `push` على `main`.

راجع الخطوات التفصيلية في الرسالة المرفقة معك.

