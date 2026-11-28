/* Sample proofreading portfolio and reviews. All titles, authors, publishers and reviews are fictional
   placeholders for the prototype and are labelled as examples on screen. */
window.WORKS = {
  kinds: {
    proof: { ar: "تدقيق لغوي", en: "Proofreading" },
    copy: { ar: "تحرير", en: "Copy editing" },
    fact: { ar: "تدقيق معلومات", en: "Fact-checking" },
    review: { ar: "مراجعة تحريرية", en: "Editorial review" }
  },
  items: [
    { id: "salt-memory", hue: 200, year: 2025, lang: "ar", pages: 312, featured: true, kinds: ["proof", "copy"],
      title: { ar: "ذاكرة الملح", en: "The Memory of Salt" }, author: { ar: "منى الصالح", en: "Mona Al-Saleh" },
      publisher: { ar: "دار الساحل للنشر", en: "Al-Sahel Publishing" }, genre: { ar: "رواية", en: "Novel" },
      note: { ar: "تدقيق لغوي كامل وتحرير الحوار بين اللهجة والفصحى.", en: "Full proofread and editing of dialogue between dialect and standard Arabic." } },
    { id: "gulf-after-oil", hue: 140, year: 2025, lang: "ar", pages: 248, featured: true, kinds: ["fact", "review"],
      title: { ar: "اقتصاد الخليج بعد النفط", en: "The Gulf Economy After Oil" }, author: { ar: "د. فيصل المطيري", en: "Dr. Faisal Al-Mutairi" },
      publisher: { ar: "مركز الدراسات الاقتصادية", en: "Centre for Economic Studies" }, genre: { ar: "دراسة", en: "Study" },
      note: { ar: "تدقيق الأرقام والمصادر في 11 فصلًا.", en: "Checked figures and sources across 11 chapters." } },
    { id: "fareej-tales", hue: 32, year: 2024, lang: "ar", pages: 176, featured: true, kinds: ["proof"],
      title: { ar: "حكايات من الفريج", en: "Tales from the Fareej" }, author: { ar: "عبدالله الكندري", en: "Abdullah Al-Kandari" },
      publisher: { ar: "منشورات البيت العتيق", en: "Old House Press" }, genre: { ar: "قصص", en: "Short stories" },
      note: { ar: "تدقيق لغوي مع الحفاظ على مفردات اللهجة الكويتية.", en: "Proofread while keeping Kuwaiti dialect vocabulary." } },
    { id: "digital-newsroom", hue: 260, year: 2024, lang: "ar", pages: 220, featured: true, kinds: ["copy", "review"],
      title: { ar: "دليل غرفة الأخبار الرقمية", en: "The Digital Newsroom Handbook" }, author: { ar: "نوال الرشيد", en: "Nawal Al-Rasheed" },
      publisher: { ar: "دار الساحل للنشر", en: "Al-Sahel Publishing" }, genre: { ar: "دليل مهني", en: "Professional guide" },
      note: { ar: "مراجعة تحريرية لبنية الكتاب وتوحيد المصطلحات.", en: "Editorial review of the structure and consistent terminology." } },
    { id: "sea-letters", hue: 190, year: 2023, lang: "en", pages: 198, kinds: ["proof", "copy"],
      title: { ar: "رسائل البحر", en: "Letters from the Sea" }, author: { ar: "سارة يوسف", en: "Sarah Youssef" },
      publisher: { ar: "هاربور بوكس", en: "Harbour Books" }, genre: { ar: "مذكرات", en: "Memoir" },
      note: { ar: "تدقيق وتحرير النسخة الإنجليزية.", en: "Proofread and copy-edited the English edition." } },
    { id: "parliament-years", hue: 10, year: 2023, lang: "ar", pages: 402, kinds: ["fact"],
      title: { ar: "سنوات البرلمان", en: "The Parliament Years" }, author: { ar: "يوسف الحربي", en: "Youssef Al-Harbi" },
      publisher: { ar: "مركز الدراسات الاقتصادية", en: "Centre for Economic Studies" }, genre: { ar: "تاريخ سياسي", en: "Political history" },
      note: { ar: "تدقيق التواريخ والأسماء والاقتباسات.", en: "Checked dates, names and quotations." } },
    { id: "pearl-divers", hue: 48, year: 2022, lang: "ar", pages: 154, kinds: ["proof"],
      title: { ar: "أبناء الغوص", en: "Sons of the Pearl Dive" }, author: { ar: "حمد العجمي", en: "Hamad Al-Ajmi" },
      publisher: { ar: "منشورات البيت العتيق", en: "Old House Press" }, genre: { ar: "شعر", en: "Poetry" },
      note: { ar: "تدقيق لغوي وضبط بالشكل.", en: "Proofread and fully vocalised." } },
    { id: "city-plans", hue: 300, year: 2022, lang: "ar", pages: 266, kinds: ["copy", "fact"],
      title: { ar: "مدن على الورق", en: "Cities on Paper" }, author: { ar: "م. ريم الفهد", en: "Eng. Reem Al-Fahad" },
      publisher: { ar: "دار الساحل للنشر", en: "Al-Sahel Publishing" }, genre: { ar: "عمارة وتخطيط", en: "Architecture and planning" },
      note: { ar: "تحرير وتدقيق معلومات المخططات التاريخية.", en: "Edited and checked historical planning details." } }
  ],
  reviews: [
    { work: "salt-memory", date: "2025-10-02", name: { ar: "منى الصالح", en: "Mona Al-Saleh" }, role: { ar: "روائية", en: "Novelist" },
      q: { ar: "خالد ما صحّح الأخطاء بس، فهم صوت الشخصيات وخلّى الحوار يتنفّس. الكتاب طلع أنظف وأقرب للقارئ.", en: "Khaled didn't just fix errors; he understood each character's voice and let the dialogue breathe. The book came out cleaner and closer to the reader." } },
    { work: "gulf-after-oil", date: "2025-06-14", name: { ar: "د. فيصل المطيري", en: "Dr. Faisal Al-Mutairi" }, role: { ar: "باحث اقتصادي", en: "Economic researcher" },
      q: { ar: "لقى أرقام متضاربة في ثلاثة فصول قبل الطباعة بأسبوع. دقة الصحفي وصبر المدقق في شخص واحد.", en: "He caught conflicting figures in three chapters a week before printing. A journalist's precision and a proofreader's patience in one person." } },
    { work: "digital-newsroom", date: "2024-12-01", name: { ar: "نوال الرشيد", en: "Nawal Al-Rasheed" }, role: { ar: "مؤلفة ومدرّبة صحافة", en: "Author and journalism trainer" },
      q: { ar: "ملاحظاته على بنية الكتاب غيّرت ترتيب الفصول للأحسن، والمصطلحات صارت موحّدة من أول صفحة لآخر صفحة.", en: "His notes on the structure reordered the chapters for the better, and the terminology is now consistent from first page to last." } },
    { work: "", date: "2024-09-20", name: { ar: "دار الساحل للنشر", en: "Al-Sahel Publishing" }, role: { ar: "ناشر", en: "Publisher" },
      q: { ar: "نعتمد عليه في الكتب اللي تحتاج دقة لغوية ومعلوماتية مع بعض، ويلتزم بالمواعيد دائمًا.", en: "We rely on him for books that need both language and fact accuracy, and he always meets deadlines." } }
  ]
};
