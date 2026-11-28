/* Sample advertisers and campaigns. All organisations are fictional and every ad is labelled as an example. */
window.ADS = {
  advertisers: [
    { id: "ufuq", name: { ar: "الأفق للاتصالات", en: "Ufuq Telecom" }, sector: { ar: "اتصالات", en: "Telecom" }, contact: "Sara · sales@ufuq.example", hue: 205, from: "2026-11-01", to: "2027-01-31" },
    { id: "marsa", name: { ar: "مجموعة المرسى العقارية", en: "Marsa Real Estate Group" }, sector: { ar: "عقار", en: "Real estate" }, contact: "Fahad · ads@marsa.example", hue: 32, from: "2026-11-15", to: "2026-12-31" },
    { id: "bookfair", name: { ar: "معرض الكتاب السنوي", en: "Annual Book Fair" }, sector: { ar: "ثقافة", en: "Culture" }, contact: "info@bookfair.example", hue: 280, from: "2026-11-20", to: "2026-12-10" }
  ],
  campaigns: [
    { id: "c1", adv: "ufuq", name: { ar: "باقات الإنترنت المنزلي", en: "Home internet plans" }, places: ["home", "sidebar"], status: "running", start: "2026-11-10", end: "2026-12-31", langs: ["ar", "en"], priority: 2, cap: 3,
      head: { ar: "إنترنت أسرع لبيت كامل", en: "Faster internet for the whole home" }, cta: { ar: "اعرف الباقات", en: "See plans" }, imp: 48210, clicks: 612 },
    { id: "c2", adv: "marsa", name: { ar: "مشروع شقق الواجهة", en: "Waterfront apartments" }, places: ["inarticle"], status: "running", start: "2026-11-15", end: "2026-12-31", langs: ["ar"], priority: 1, cap: 2,
      head: { ar: "شقق على البحر بتقسيط مريح", en: "Seafront apartments, easy instalments" }, cta: { ar: "احجز زيارة", en: "Book a visit" }, imp: 21480, clicks: 233 },
    { id: "c3", adv: "bookfair", name: { ar: "رعاية الموجز", en: "Brief sponsorship" }, places: ["brief"], status: "running", start: "2026-11-20", end: "2026-12-10", langs: ["ar", "en"], priority: 1, cap: 0,
      head: { ar: "معرض الكتاب السنوي", en: "Annual Book Fair" }, cta: { ar: "", en: "" }, imp: 15320, clicks: 141 },
    { id: "c4", adv: "ufuq", name: { ar: "عرض نهاية السنة", en: "Year-end offer" }, places: ["home"], status: "scheduled", start: "2026-12-15", end: "2027-01-15", langs: ["ar", "en"], priority: 3, cap: 3,
      head: { ar: "عرض نهاية السنة", en: "Year-end offer" }, cta: { ar: "قريبًا", en: "Coming soon" }, imp: 0, clicks: 0 }
  ],
  placements: {
    home: { name: { ar: "بانر الرئيسية", en: "Home banner" }, size: "970×250 / 320×100", where: { ar: "تحت الهيدر في الرئيسية", en: "Under the header on the home page" } },
    inarticle: { name: { ar: "داخل المقال", en: "In-article" }, size: "300×250", where: { ar: "بعد الفقرة الثالثة", en: "After the 3rd paragraph" } },
    sidebar: { name: { ar: "الشريط الجانبي", en: "Sidebar" }, size: "300×600", where: { ar: "جنب المقال على الكمبيوتر", en: "Beside the article on desktop" } },
    brief: { name: { ar: "راعي الموجز", en: "Brief sponsor" }, size: { ar: "نص + شعار", en: "Text + logo" }, where: { ar: "آخر سطر في الموجز ونص الواتساب", en: "Last line of the brief and its WhatsApp text" } }
  }
};
