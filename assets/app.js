/* Prototype shell: language, theme, text size, header/footer, admin layout, helpers. */
(function () {
  const D = window.DATA;
  const store = {
    get(k, d) { try { const v = localStorage.getItem("proto-" + k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("proto-" + k, v); } catch (e) { } }
  };

  /* Interface copy. Arabic uses the Kuwaiti-dialect labels from appendix A of the user stories. */
  const dict = {
    ar: {
      proto: "نموذج أولي · المحتوى تجريبي", tagline: "رأي وتحليل من الكويت", home: "الرئيسية", sections: "الأقسام", brief: "الموجز",
      files: "الملفات", opinion: "الرأي", about: "عن الصحفي", search: "دوّر", menu: "القائمة", switchLang: "English",
      breaking: "عاجل", minAgo: (n) => `قبل ${n} د`, dismiss: "إخفاء", todayBrief: "موجز اليوم", minRead: (n) => `تقراه بـ ${n} دقايق`,
      since: "من آخر مرة جيت", sinceText: "تحديثين في ملف قانون الإعلام، وموجز اليوم نزل", latest: "آخر الأخبار", more: "شوف أكثر",
      activeFiles: "الملفات النشطة", allFiles: "كل الملفات", updates: (n) => `${n} تحديث`, opinionAnalysis: "رأي وتحليل",
      mostRead: "الأكثر قراءة", waTitle: "تابعني على الواتساب", waText: "موجز اليوم وكل جديد يوصلك على قناتي.", waBtn: "تابع القناة",
      statement: "منصة شخصية تعبّر عن رأي صاحبها", editorial: "السياسة التحريرية", corrections: "سجل التصحيحات", correctionsPolicy: "سياسة التصحيح",
      privacy: "الخصوصية", contact: "تواصل", advertise: "الإعلان والرعاية", rss: "RSS",
      consent: "نستخدم أدوات تحليل عشان نطوّر الموقع. توافق؟", accept: "أوافق", decline: "لا",
      what: "شنو صار؟", why: "ليش يهمك؟", take: "رأيي", how: "شلون عرفنا؟", correction: "تصحيح", updated: "تحدّث", published: "نُشر",
      partOf: "هذا جزء من ملف:", lastInFile: "آخر التحديثات في الملف", related: "مقالات مرتبطة", share: "شارك", copy: "انسخ الرابط", copied: "انتسخ الرابط",
      whatsapp: "واتساب", listen: "اسمع", textSize: "حجم الخط", dark: "الوضع الليلي", where: "وين وصلنا؟", keyQ: "أهم الأسئلة",
      timeline: "التسلسل الزمني", follow: "تابع الملف", following: "متابَع", ask: "اسألني", allInFile: "كل ما نُشر في الملف",
      live: "قاعد يصير الحين", keyOnly: "المهم بس", all: "الكل", newUpdates: (n) => `${n} تحديثات جديدة`, lastUpdate: "آخر تحديث",
      searchPh: "دوّر على خبر…", nothing: "ما لقينا شي", tryFiles: "جرّب الملفات النشطة:", results: (n) => `${n} نتيجة`,
      onlyAr: "هالمقال موجود بالعربي بس", onlyEn: "هالمقال موجود بالإنجليزي بس", sample: "بيانات تجريبية",
      protoMap: "خريطة النموذج", public: "الموقع العام", dashboard: "لوحة التحكم", close: "إغلاق",
      overview: "نظرة عامة", articles: "المقالات", newArticle: "مقال جديد", quick: "عاجل سريع", aiVis: "ظهور الذكاء الاصطناعي", report: "تقرير مقال",
      analytics: "التحليلات", content: "المحتوى", settings: "الإعدادات", viewSite: "شوف الموقع", longRead: "قراءة طويلة", longEditor: "محرر القراءة الطويلة", longReads: "قراءات طويلة", press: "من الصحافة الكويتية", works: "أعمال دقّقتها", worksAdmin: "أعمال التدقيق والآراء", adsAdmin: "الإعلانات", team: "الفريق والصلاحيات", business: "الأعمال", system: "النظام", more: "المزيد", adLabel: "إعلان", credits: "حقوق الصور", gotQ: "وصلنا سؤالك. إذا اخترناه، بتلقى الرد بالموجز أو بالملف."
    },
    en: {
      proto: "Prototype · sample content", tagline: "Opinion and analysis from Kuwait", home: "Home", sections: "Sections", brief: "Brief",
      files: "Story files", opinion: "Opinion", about: "About", search: "Search", menu: "Menu", switchLang: "عربي",
      breaking: "Breaking", minAgo: (n) => `${n} min ago`, dismiss: "Dismiss", todayBrief: "Today's brief", minRead: (n) => `${n} min read`,
      since: "Since your last visit", sinceText: "2 updates in the media law file, and today's brief is out", latest: "Latest", more: "Load more",
      activeFiles: "Active story files", allFiles: "All story files", updates: (n) => `${n} updates`, opinionAnalysis: "Opinion & analysis",
      mostRead: "Most read", waTitle: "Follow me on WhatsApp", waText: "Today's brief and every new piece, straight to my channel.", waBtn: "Follow the channel",
      statement: "A personal platform expressing the views of its owner", editorial: "Editorial policy", corrections: "Corrections log", correctionsPolicy: "Corrections policy",
      privacy: "Privacy", contact: "Contact", advertise: "Advertise", rss: "RSS",
      consent: "We use analytics to improve the site. OK with that?", accept: "Accept", decline: "Decline",
      what: "What happened", why: "Why it matters", take: "My take", how: "How we know", correction: "Correction", updated: "Updated", published: "Published",
      partOf: "Part of:", lastInFile: "Latest in this file", related: "Related", share: "Share", copy: "Copy link", copied: "Link copied",
      whatsapp: "WhatsApp", listen: "Listen", textSize: "Text size", dark: "Dark mode", where: "Where things stand", keyQ: "Key questions",
      timeline: "Timeline", follow: "Follow", following: "Following", ask: "Ask me", allInFile: "Everything in this file",
      live: "Happening now", keyOnly: "Key updates only", all: "All", newUpdates: (n) => `${n} new updates`, lastUpdate: "Last updated",
      searchPh: "Search articles…", nothing: "Nothing found", tryFiles: "Try the active story files:", results: (n) => `${n} results`,
      onlyAr: "This article is available in Arabic only", onlyEn: "This article is available in English only", sample: "Sample data",
      protoMap: "Prototype map", public: "Public site", dashboard: "Dashboard", close: "Close",
      overview: "Overview", articles: "Articles", newArticle: "New article", quick: "Quick breaking", aiVis: "AI visibility", report: "Article report",
      analytics: "Analytics", content: "Content", settings: "Settings", viewSite: "View site", longRead: "Long read", longEditor: "Long-read editor", longReads: "Long reads", press: "From the Kuwaiti press", works: "Works I proofread", worksAdmin: "Works & reviews", adsAdmin: "Ads", team: "Team & permissions", business: "Business", system: "System", more: "More", adLabel: "Advertisement", credits: "Photo credits", gotQ: "Got your question. If we pick it, the answer will appear in the brief or the story file."
    }
  };

  const ICONS = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>', play: '<path d="M7 5v14l12-7z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M8 5v14M16 5v14"/>', link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    wa: '<path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>',
    arrow: '<path d="M15 6l-6 6 6 6"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', doc: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/>',
    ai: '<path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
    home: '<path d="M3 11 12 4l9 7v9H5v-9"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    file: '<path d="M3 7h6l2 2h10v10H3z"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>', text: '<path d="M4 7V5h16v2M9 19h6M12 5v14"/>', check: '<path d="m5 12 5 5 9-10"/>'
  };
  const icon = (n, cls = "") => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;

  if (window.LONGREAD && !D.articles.some(a => a.slug === window.LONGREAD.slug)) {
    const L = window.LONGREAD;
    D.articles.unshift({ slug: L.slug, img: L.img, type: L.type, section: L.section, file: L.file, hue: L.hue, date: L.date, updated: L.updated, read: Math.round(L.chapters.reduce((n, c) => n + c.blocks.reduce((m, b) => m + String((b.p || b.take || b.quote || {}).ar || "").split(/\s+/).length, 0), 0) / 170), views: 21650, en: true, long: true,
      tags: { ar: ["الإسكان", "البنية التحتية"], en: ["Housing", "Infrastructure"] }, title: L.title, sub: L.standfirst, what: L.inShort, body: { ar: [], en: [] }, sources: { ar: [], en: [] } });
  }
  const P = window.P = {
    D, store, icon,
    get lang() { return store.get("lang", "ar") === "en" ? "en" : "ar"; },
    t(k, ...a) { const v = dict[P.lang][k]; return typeof v === "function" ? v(...a) : (v ?? k); },
    L(o) { if (!o) return ""; return o[P.lang] ?? ""; },
    other() { return P.lang === "ar" ? "en" : "ar"; },
    esc(s) { return String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); },
    fmtDate(iso, withTime) {
      const d = new Date(iso); const o = { day: "numeric", month: P.lang === "ar" ? "long" : "short", year: "numeric" };
      if (withTime) { o.hour = "numeric"; o.minute = "2-digit"; }
      return new Intl.DateTimeFormat(P.lang === "ar" ? "ar-KW-u-nu-latn" : "en-US", o).format(d);
    },
    num(n) { return new Intl.NumberFormat(P.lang === "ar" ? "ar-KW-u-nu-latn" : "en-US").format(n); },
    pct(n) { return (n > 0 ? "+" : "") + n.toFixed(1) + "%"; },
    article(slug) { return D.articles.find(a => a.slug === slug); },
    file(slug) { return D.files.find(f => f.slug === slug); },
    section(slug) { return D.sections.find(s => s.slug === slug); },
    typeName(t) { return P.L(D.types[t]); },
    inLang(a) { return P.lang === "ar" || a.en; },
    typeLabel(a) {
      const cls = a.type === "opinion" || a.type === "analysis" ? "opinion" : a.type === "breaking" ? "breaking" : "";
      return `<span class="label ${cls}">${P.typeName(a.type)}${a.file ? ` · ${P.esc(P.L(P.file(a.file).name))}` : ""}</span>`;
    },
    avatar(size = 44) {
      return `<img class="avatar" src="assets/img/journalist.jpg" width="${size}" height="${size}" alt="${P.esc(P.L(D.journalist.name))}" style="width:${size}px;height:${size}px" onerror="P.avatarFallback(this)">`;
    },
    avatarFallback(img) { const s = document.createElement("span"); s.className = "ph"; s.style.cssText = `--h:180;width:${img.width}px;height:${img.width}px;aspect-ratio:1;border-radius:50%;flex:none;display:block`; img.replaceWith(s); },
    pic(o, cls = "", style = "") {
      const im = o && o.img && D.images && D.images[o.img];
      if (!im) return `<div class="ph ${cls}" style="--h:${(o && o.hue) || 170};${style}"></div>`;
      return `<img class="ph-img ${cls}" src="assets/img/${im.file}" alt="${P.esc(P.L(im.alt))}" loading="lazy" style="${style}" title="${P.esc(im.author)} · ${im.license}">`;
    },
    credit(o) {
      const im = o && o.img && D.images && D.images[o.img];
      return im ? `${P.lang === "ar" ? "صورة" : "Photo"}: <bdi>${P.esc(im.author)}</bdi> · <a href="${im.page}" rel="noopener">${im.license}</a> · Wikimedia Commons` : (P.lang === "ar" ? "صورة توضيحية" : "Illustrative image");
    },
    /* Audio player: real audio file per language, progress you can tap to seek, and an info button. */
    player({ src, kind = "brief", ticks = [] }) {
      const file = `${src}-${P.lang}.mp3`;
      return `<div class="audio" data-player>
        <button class="play" aria-label="${P.t("listen")}">${icon("play")}</button>
        <span class="wave" role="slider" tabindex="0" aria-label="${P.lang === "ar" ? "مكان التشغيل" : "Playback position"}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i>${ticks.map(t => `<span class="tick" style="inset-inline-start:${t}%"></span>`).join("")}</span>
        <span class="small num t">--:--</span>
        <button class="icon-btn info-btn" data-audio-info="${kind}" aria-label="${P.lang === "ar" ? "شنو هذا؟" : "What is this?"}">${icon("info")}</button>
        <audio preload="metadata" src="assets/audio/${file}"></audio></div>`;
    },
    url(page, slug) { return slug ? `${page}.html#${slug}` : `${page}.html`; },
    toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); },
    modal(html) {
      const b = document.createElement("div"); b.className = "modal-back"; b.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
      b.addEventListener("click", e => { if (e.target === b || e.target.closest("[data-close]")) b.remove(); });
      document.body.appendChild(b); return b;
    },
    // seeded pseudo-random so sample charts look the same on every load
    rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; },
    series(n, base, swing, seed, trend = 0) { const r = P.rng(seed); return Array.from({ length: n }, (_, i) => Math.round(base * (1 + trend * i / n) + (r() - .4) * swing * (1 + (i % 7 === 4 || i % 7 === 5 ? .35 : 0)))); },
    css(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }
  };

  /* ---------------- SITE SETTINGS (A-SITE) ----------------
     Defaults come from the sample data; the journalist's changes are stored in this browser (prototype only). */
  const SITE_DEFAULTS = {
    name: D.platform, by: D.platformBy, full: D.platformFull, color: "#0E6B5C", theme: "light", defaultLang: "ar",
    statement: { ar: "منصة شخصية تعبّر عن رأي صاحبها", en: "A personal platform expressing the views of its owner" },
    about: {
      title: D.journalist.title, bio: D.journalist.bio, specialities: D.journalist.specialities, video: "https://youtube.com/",
      experience: [
        { role: { ar: "محرر الشؤون المحلية", en: "Local affairs editor" }, org: { ar: "صحيفة يومية", en: "A daily newspaper" }, from: "2016", to: "2024" },
        { role: { ar: "مراسل برلماني", en: "Parliamentary correspondent" }, org: { ar: "موقع إخباري", en: "A news website" }, from: "2010", to: "2016" }],
      awards: [{ name: { ar: "جائزة الصحافة الاستقصائية (مثال)", en: "Investigative journalism award (example)" }, year: "2022" }],
      sections: [{ k: "bio", show: true }, { k: "experience", show: true }, { k: "works", show: true }, { k: "reviews", show: true }, { k: "request", show: true }, { k: "contact", show: true }]
    },
    menu: [{ p: "home", show: true }, { p: "brief", show: true }, { p: "files", show: true }, { p: "opinion", show: true }, { p: "longread", show: false }, { p: "press", show: false }, { p: "works", show: false }, { p: "about", show: true }],
    home: [{ k: "brief", show: true }, { k: "latest", show: true }, { k: "ad", show: true }, { k: "files", show: true }, { k: "opinion", show: true }, { k: "longreads", show: true }, { k: "press", show: true }, { k: "mostread", show: true }],
    seo: { template: "{title} · آخر الأخبار مع خالد نصار", homeTitle: { ar: "آخر الأخبار مع خالد نصار", en: "Latest News with Khaled Nassar" },
      homeDesc: { ar: "أخبار وتحليلات من الكويت بصوت خالد نصار: الموجز اليومي، الملفات، والتحقيقات.", en: "News and analysis from Kuwait by Khaled Nassar: the daily brief, story files and investigations." },
      ogImg: "skyline", google: "", bing: "", noindex: false, sameAs: ["https://x.com/", "https://instagram.com/"],
      redirects: [{ from: "/ar/articles/media-law-changes", to: "/ar/articles/media-law-what-changes", auto: true }] },
    social: { x: "@khaled", instagram: "khaled", snapchat: "khaled", youtube: "", tiktok: "", waAr: "https://whatsapp.com/channel/…", waEn: "", waTemplate: "*{title}*\n\n{points}\n\n{link}" },
    pages: [{ k: "editorial", req: true, updated: "2026-11-20" }, { k: "corrections", req: true, updated: "2026-11-20" }, { k: "privacy", req: true, updated: "2026-11-25" }, { k: "contact", req: false, updated: "2026-11-01" }, { k: "advertise", req: false, updated: "2026-11-27" }],
    ads: { live: false, placements: { home: true, inarticle: true, sidebar: true, brief: true } },
    history: []
  };
  const isObj = o => o && typeof o === "object" && !Array.isArray(o);
  const merge = (a, b) => { const o = { ...a }; for (const k in b || {}) o[k] = isObj(a[k]) && isObj(b[k]) ? merge(a[k], b[k]) : b[k]; return o; };
  let saved = {}; try { saved = JSON.parse(store.get("site", "{}")) || {}; } catch (e) { saved = {}; }
  P.site = merge(SITE_DEFAULTS, saved);
  P.siteDefaults = SITE_DEFAULTS;
  P.saveSite = (group, label, next) => {
    const before = JSON.stringify(P.site[group]);
    P.site.history = [{ group, label, before, after: JSON.stringify(next), at: new Date().toISOString(), by: P.role().name }, ...(P.site.history || [])].slice(0, 50);
    P.site[group] = next; store.set("site", JSON.stringify(P.site));
  };
  P.restoreSite = i => { const h = P.site.history[i]; P.saveSite(h.group, (P.lang === "ar" ? "استرجاع: " : "Restore: ") + h.label, JSON.parse(h.before)); };
  P.resetSite = () => { store.set("site", "{}"); P.site = merge(SITE_DEFAULTS, {}); };

  /* ---------------- ROLES AND PERMISSIONS (A-USER) ---------------- */
  const PERMS = {
    content: ["draft", "editOwn", "editOthers", "publish", "breaking", "delete", "corrections", "translate", "longreads", "files", "brief", "live", "media"],
    audience: ["messages", "questions", "requests"],
    works: ["worksEdit", "reviewsEdit", "reviewsShow"],
    analytics: ["analytics", "export"],
    site: ["siteIdentity", "siteAbout", "siteNav", "sitePages", "siteSeo", "siteSocial", "siteAi", "siteIntegrations"],
    ads: ["adsManage", "adsApprove", "adsReports", "adsMoney"],
    people: ["people"]
  };
  const ALL = Object.values(PERMS).flat();
  const ROLES_DEFAULT = {
    owner: { name: { ar: "سوبر أدمن", en: "Super admin" }, perms: ALL, fixed: true },
    editor: { name: { ar: "محرر", en: "Editor" }, perms: [...PERMS.content, ...PERMS.audience, "analytics"] },
    writer: { name: { ar: "كاتب", en: "Writer" }, perms: ["draft", "editOwn", "media"] },
    social: { name: { ar: "سوشيال ميديا", en: "Social media" }, perms: ["analytics"] },
    analyst: { name: { ar: "محلل بيانات", en: "Analyst" }, perms: ["analytics", "export"] },
    proof: { name: { ar: "مساعد تدقيق", en: "Proofreading assistant" }, perms: ["worksEdit", "reviewsEdit", "requests"] },
    ads: { name: { ar: "مبيعات الإعلانات", en: "Ad sales" }, perms: ["adsManage", "adsReports"] }
  };
  let savedRoles = {}; try { savedRoles = JSON.parse(store.get("roles", "{}")) || {}; } catch (e) { }
  P.PERMS = PERMS; P.ROLES = { ...ROLES_DEFAULT, ...savedRoles };
  P.saveRoles = () => { const custom = {}; for (const k in P.ROLES) if (!ROLES_DEFAULT[k] || JSON.stringify(P.ROLES[k]) !== JSON.stringify(ROLES_DEFAULT[k])) custom[k] = P.ROLES[k]; store.set("roles", JSON.stringify(custom)); };
  P.role = () => { const k = store.get("viewas", "owner"); const r = P.ROLES[k] || P.ROLES.owner; return { key: P.ROLES[k] ? k : "owner", name: P.L(r.name), perms: r.perms }; };
  P.can = perm => P.role().perms.includes(perm);
  /* page → permission needed (any of) */
  const PAGE_PERMS = { "admin": ["analytics"], "admin-report": ["analytics"], "admin-ai": ["analytics", "siteAi"], "admin-articles": ["draft", "editOwn"], "admin-editor": ["draft", "editOwn"],
    "admin-longread": ["longreads"], "admin-quick": ["breaking"], "admin-works": ["worksEdit", "reviewsEdit"], "admin-ads": ["adsManage", "adsReports"],
    "admin-settings": PERMS.site, "admin-team": ["people"] };
  P.canPage = page => !PAGE_PERMS[page] || PAGE_PERMS[page].some(P.can);

  /* Ads (A-ADS-02, A-ADS-04): first-party, labelled, fixed size, house ad when nothing matches. */
  P.ad = place => {
    const A = window.ADS; if (!A || !P.site.ads.placements[place]) return "";
    const c = A.campaigns.filter(x => x.status === "running" && x.places.includes(place) && x.langs.includes(P.lang)).sort((a, b) => b.priority - a.priority)[0];
    const label = `<span class="ad-label">${P.t("adLabel")}${c ? ` · ${P.esc(P.L(A.advertisers.find(a => a.id === c.adv).name))}` : ""} · ${P.lang === "ar" ? "مثال" : "Example"}</span>`;
    if (place === "brief") return c ? `<div class="ad-sponsor"><span>${P.lang === "ar" ? "برعاية" : "Sponsored by"}</span><b>${P.esc(P.L(c.head))}</b><span class="ad-label">${P.lang === "ar" ? "مثال" : "Example"}</span></div>` : "";
    if (!c) return `<div class="ad-slot ad-${place}"><a class="ad-house" href="#">${icon("wa")} ${P.t("waTitle")}</a></div>`;
    const adv = A.advertisers.find(a => a.id === c.adv);
    return `<div class="ad-slot ad-${place}">${label}<a class="ad-creative" href="#" rel="sponsored noopener" target="_blank" style="--ah:${adv.hue}" data-ad="${c.id}">
      <span class="ad-brand">${P.esc(P.L(adv.name))}</span><span class="ad-head">${P.esc(P.L(c.head))}</span>${P.L(c.cta) ? `<span class="ad-cta">${P.esc(P.L(c.cta))}</span>` : ""}</a></div>`;
  };

  function applyDocLang() {
    document.documentElement.lang = P.lang;
    document.documentElement.dir = P.lang === "ar" ? "rtl" : "ltr";
    let th = store.get("theme", P.site.theme); if (th === "system") th = ""; if (th) document.documentElement.dataset.theme = th; else delete document.documentElement.dataset.theme;
    const dark = th === "dark" || (!th && matchMedia("(prefers-color-scheme: dark)").matches);
    if (P.site.color && !dark) { document.documentElement.style.setProperty("--brand", P.site.color); document.documentElement.style.setProperty("--brand-soft", `color-mix(in srgb, ${P.site.color} 12%, #fff)`); }
    else { document.documentElement.style.removeProperty("--brand"); document.documentElement.style.removeProperty("--brand-soft"); }
    document.documentElement.style.setProperty("--scale", store.get("scale", "1"));
  }

  function toggleTheme() {
    const isDark = document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    store.set("theme", isDark ? "light" : "dark"); applyDocLang(); P.rerender();
  }

  /* ---------------- PUBLIC SHELL ---------------- */
  function publicHeader(page) {
    const navKey = { home: "home", brief: "brief", files: "files", opinion: "opinion", longread: "longReads", press: "press", works: "works", about: "about" };
    const nav = P.site.menu.filter(m => m.show).map(m => [m.p, navKey[m.p] || m.p]);
    const isDark = document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    const b = D.breaking; const dismissed = store.get("dismiss-" + b.id, "") === "1";
    return `
    <div class="proto-ribbon">${P.t("proto")}</div>
    <header class="site-header"><div class="wrap bar">
      <button class="icon-btn menu-toggle" data-act="menu" aria-label="${P.t("menu")}">${icon("menu")}</button>
      <a class="brand" href="home.html" aria-label="${P.esc(P.L(P.site.full))}"><span class="mark">${P.L(D.journalist.initials)}</span><span><span class="name">${P.esc(P.L(P.site.name))}</span><span class="tagline">${P.esc(P.L(P.site.by))}</span></span></a>
      <nav class="main-nav" aria-label="main">${nav.map(([p, k]) => `<a href="${p}.html" ${p === page ? 'aria-current="page"' : ""}>${P.t(k)}</a>`).join("")}</nav>
      <a class="icon-btn" href="search.html" aria-label="${P.t("search")}">${icon("search")}</a>
      <button class="icon-btn" data-act="theme" aria-label="${P.t("dark")}">${icon(isDark ? "sun" : "moon")}</button>
      <button class="lang-btn" data-act="lang" lang="${P.other()}">${P.t("switchLang")}</button>
    </div></header>
    ${dismissed || page === "live" ? "" : `<div class="breaking-banner" role="region" aria-label="${P.t("breaking")}"><div class="wrap">
      <b>${P.t("breaking")}</b><a href="article.html#${b.slug}">${P.esc(P.L(b.t))}</a><span class="ago">${P.t("minAgo", b.minutesAgo)}</span>
      <button class="icon-btn" data-act="dismiss" aria-label="${P.t("dismiss")}">${icon("x")}</button></div></div>`}`;
  }

  function publicFooter() {
    return `<footer class="site-footer"><div class="wrap cols">
      <div class="stack"><a class="brand" href="home.html" style="padding:0"><span class="mark">${P.L(D.journalist.initials)}</span><span class="name" style="color:var(--ink)">${P.esc(P.L(P.site.full))}</span></a>
        <p class="statement">${P.esc(P.L(P.site.statement))}</p><p class="muted small">© 2026 · ${P.t("sample")}</p></div>
      <div><a href="about.html">${P.t("about")}</a><a href="#">${P.t("editorial")}</a><a href="#">${P.t("correctionsPolicy")}</a><a href="#">${P.t("corrections")}</a></div>
      <div><a href="#">${P.t("privacy")}</a><a href="#">${P.t("contact")}</a><a href="#">${P.t("advertise")}</a><a href="credits.html">${P.lang === "ar" ? "حقوق الصور" : "Photo credits"}</a><a href="#">${P.t("rss")}</a></div>
    </div></footer>`;
  }

  function drawer() {
    const b = document.createElement("div"); b.className = "drawer";
    b.innerHTML = `<div class="panel" role="dialog" aria-modal="true">
      <button class="icon-btn" data-close aria-label="${P.t("close")}">${icon("x")}</button>
      <a href="home.html">${P.t("home")}</a><a href="brief.html">${P.t("brief")}</a><a href="files.html">${P.t("files")}</a><a href="opinion.html">${P.t("opinion")}</a>
      <div class="sub">${P.t("sections")}</div>${D.sections.map(s => `<a href="opinion.html#${s.slug}">${P.L(s.name)}</a>`).join("")}
      <div class="sub">·</div><a href="about.html">${P.t("about")}</a><a href="search.html">${P.t("search")}</a></div>`;
    b.addEventListener("click", e => { if (e.target === b || e.target.closest("[data-close]")) b.remove(); });
    document.body.appendChild(b);
  }

  function consentBar() {
    if (store.get("consent", "")) return "";
    return `<div class="consent" role="region" aria-label="cookies"><p>${P.t("consent")}</p>
      <button class="btn sm" data-act="consent-no">${P.t("decline")}</button><button class="btn sm" data-act="consent-yes">${P.t("accept")}</button></div>`;
  }

  /* ---------------- ADMIN SHELL ---------------- */
  const ADMIN_NAV = [
    { grp: "analytics", items: [["admin", "overview", "chart"], ["admin-report", "report", "eye"], ["admin-ai", "aiVis", "ai"]] },
    { grp: "content", items: [["admin-articles", "articles", "doc"], ["admin-editor", "newArticle", "plus"], ["admin-longread", "longEditor", "text"], ["admin-quick", "quick", "bolt"], ["admin-works", "worksAdmin", "doc"]] },
    { grp: "business", items: [["admin-ads", "adsAdmin", "chart"]] },
    { grp: "system", items: [["admin-settings", "settings", "gear"], ["admin-team", "team", "eye"]] }
  ];
  function adminSide(page) {
    return `<aside class="side"><a class="brand" href="admin.html" style="padding:4px 8px 12px;color:var(--ink)"><span class="mark">${P.L(D.journalist.initials)}</span><span class="name">${P.t("dashboard")}</span></a>
      ${ADMIN_NAV.map(g => { const its = g.items.filter(([p]) => P.canPage(p)); return its.length ? `<div class="grp">${P.t(g.grp)}</div>${its.map(([p, k, ic]) => `<a href="${p}.html" ${p === page ? 'aria-current="page"' : ""}>${icon(ic)}${P.t(k)}</a>`).join("")}` : ""; }).join("")}
      <div class="grp">·</div><a href="home.html">${icon("home")}${P.t("viewSite")}</a></aside>`;
  }
  function adminBottom(page) {
    const items = [["admin", "overview", "chart"], ["admin-articles", "articles", "doc"], ["admin-quick", "quick", "bolt"], ["admin-editor", "newArticle", "plus"], ["admin-settings", "more", "gear"]].filter(([p]) => P.canPage(p) || p === "admin-settings");
    return `<nav class="bottom-nav" aria-label="dashboard">${items.map(([p, k, ic]) => `<a href="${p === "admin-settings" && !P.canPage(p) ? "#" : p + ".html"}" ${p === "admin-settings" ? 'data-act="more"' : ""} class="${p === "admin-quick" ? "hot" : ""}" ${p === page ? 'aria-current="page"' : ""}>${icon(ic)}<span>${P.t(k)}</span></a>`).join("")}</nav>`;
  }

  function moreMenu() {
    const all = ADMIN_NAV.flatMap(g => g.items).filter(([p]) => P.canPage(p));
    P.modal(`<div class="row" style="justify-content:space-between"><h2>${P.t("more")}</h2><button class="icon-btn" data-close aria-label="${P.t("close")}">${icon("x")}</button></div>
      <div class="menu-list">${all.map(([p, k, ic]) => `<a class="btn" style="justify-content:flex-start" href="${p}.html">${icon(ic)} ${P.t(k)}</a>`).join("")}<a class="btn" style="justify-content:flex-start" href="home.html">${icon("home")} ${P.t("viewSite")}</a></div>`);
  }
  function protoMap() {
    const pub = [["home", "home"], ["article", "articles"], ["longread", "longRead"], ["brief", "brief"], ["files", "files"], ["file", "files"], ["live", "live"], ["search", "search"], ["opinion", "opinion"], ["about", "about"], ["press", "press"], ["works", "works"], ["credits", "credits"]];
    const adm = [["admin", "overview"], ["admin-report", "report"], ["admin-ai", "aiVis"], ["admin-articles", "articles"], ["admin-editor", "newArticle"], ["admin-longread", "longEditor"], ["admin-quick", "quick"], ["admin-works", "worksAdmin"], ["admin-ads", "adsAdmin"], ["admin-settings", "settings"], ["admin-team", "team"]];
    const names = { article: P.lang === "ar" ? "صفحة مقال" : "Article page", file: P.lang === "ar" ? "صفحة ملف" : "Story file page" };
    P.modal(`<div class="row" style="justify-content:space-between"><h2>${P.t("protoMap")}</h2><button class="icon-btn" data-close aria-label="${P.t("close")}">${icon("x")}</button></div>
      <div class="proto-map stack"><strong>${P.t("public")}</strong><div class="grid">${pub.map(([p, k]) => `<a href="${p}.html"><span>${names[p] || P.t(k)}</span><span class="muted small">${p}.html</span></a>`).join("")}</div>
      <strong>${P.t("dashboard")}</strong><div class="grid">${adm.map(([p, k]) => `<a href="${p}.html"><span>${P.t(k)}</span><span class="muted small">${p}.html</span></a>`).join("")}</div></div>`);
  }

  const fmt = t => isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "--:--";
  function wirePlayers() {
    document.querySelectorAll("[data-player]").forEach(pl => {
      if (pl.dataset.wired) return; pl.dataset.wired = "1";
      const au = pl.querySelector("audio"), btn = pl.querySelector(".play"), bar = pl.querySelector(".wave"), fill = bar.querySelector("i"), t = pl.querySelector(".t");
      const show = () => { const pct = au.duration ? au.currentTime / au.duration * 100 : 0; fill.style.width = pct + "%"; bar.setAttribute("aria-valuenow", Math.round(pct));
        t.textContent = au.currentTime > 0 ? `${fmt(au.currentTime)} / ${fmt(au.duration)}` : fmt(au.duration); };
      au.addEventListener("loadedmetadata", show); au.addEventListener("timeupdate", show);
      au.addEventListener("play", () => { document.querySelectorAll("[data-player] audio").forEach(o => o !== au && o.pause()); btn.innerHTML = icon("pause"); });
      au.addEventListener("pause", () => btn.innerHTML = icon("play"));
      au.addEventListener("ended", () => { btn.innerHTML = icon("play"); });
      au.addEventListener("error", () => { t.textContent = P.lang === "ar" ? "غير متوفر" : "Unavailable"; btn.disabled = true; });
      btn.addEventListener("click", () => au.paused ? au.play().catch(() => { }) : au.pause());
      const seek = x => { const r = bar.getBoundingClientRect(); let f = (x - r.left) / r.width; if (document.documentElement.dir === "rtl") f = 1 - f; if (au.duration) au.currentTime = Math.min(1, Math.max(0, f)) * au.duration; };
      bar.addEventListener("click", e => seek(e.clientX));
      bar.addEventListener("keydown", e => { if (!au.duration) return; const back = document.documentElement.dir === "rtl" ? "ArrowRight" : "ArrowLeft"; if (e.key === back) au.currentTime -= 10; else if (e.key.startsWith("Arrow")) au.currentTime += 10; });
      show();
    });
  }
  const AUDIO_INFO = {
    brief: { ar: ["النسخة الصوتية للموجز", "هذا الموجز نفسه مسجّل بالصوت، تسمعه في دقايق قليلة وإنت سايق أو مشغول. نفس الملف ينرسل على قناة الواتساب.", "في هذا النموذج الصوت مولّد آليًا للتجربة. في النسخة الحقيقية يسجّله خالد نصار بصوته."],
             en: ["The audio brief", "The same brief, recorded as audio: listen in a few minutes while driving or busy. The same file goes out on the WhatsApp channel.", "In this prototype the voice is computer-generated for testing. In the real product Khaled Nassar records it in his own voice."] },
    article: { ar: ["استمع للمقال", "نسخة صوتية من المقال تقدر تسمعها بدل ما تقراه، وتكمل حتى لو نزلت في الصفحة.", "في هذا النموذج الصوت مولّد آليًا للتجربة. في النسخة الحقيقية يكون بصوت خالد نصار."],
               en: ["Listen to this article", "An audio version you can listen to instead of reading; it keeps playing while you scroll.", "In this prototype the voice is computer-generated for testing. In the real product it is Khaled Nassar's voice."] },
    longread: { ar: ["استمع للتحقيق بالفصول", "التحقيق كامل بالصوت. العلامات على الشريط هي بدايات الفصول، اضغط على أي مكان في الشريط عشان تنتقل له.", "في هذا النموذج الصوت مولّد آليًا للتجربة. في النسخة الحقيقية يكون بصوت خالد نصار."],
                en: ["Listen by chapter", "The whole investigation as audio. Marks on the bar are chapter starts; tap anywhere on the bar to jump there.", "In this prototype the voice is computer-generated for testing. In the real product it is Khaled Nassar's voice."] }
  };
  let current = null;
  P.rerender = () => current && current();

  P.page = function ({ kind, page, title, render, after, hashRoute = true }) {
    current = function () {
      applyDocLang();
      document.title = (typeof title === "function" ? title() : title) + " · " + P.L(P.site.full);
      const root = document.getElementById("app");
      if (kind === "admin") {
        root.innerHTML = `<div class="proto-ribbon">${P.t("proto")}</div><div class="admin">${adminSide(page)}<div style="min-width:0">
          ${P.site.seo.noindex ? `<div class="breaking-banner"><div class="wrap" style="justify-content:center"><b>SEO</b><span>${P.lang === "ar" ? "الموقع مخفي عن محركات البحث" : "The site is hidden from search engines"}</span></div></div>` : ""}
          <header class="topbar"><div class="bar"><h1>${typeof title === "function" ? title() : title}</h1>
          <label class="viewas small"><span>${P.lang === "ar" ? "اعرض كـ" : "View as"}</span><select data-viewas aria-label="view as">${Object.entries(P.ROLES).map(([k, r]) => `<option value="${k}" ${P.role().key === k ? "selected" : ""}>${P.esc(P.L(r.name))}</option>`).join("")}</select></label>
          <button class="icon-btn" data-act="theme" aria-label="${P.t("dark")}">${icon("moon")}</button>
          <button class="lang-btn" data-act="lang">${P.t("switchLang")}</button></div></header>
          <main class="admin-main" id="main">${P.canPage(page) ? render() : `<div class="empty stack" style="justify-items:center;gap:10px;margin-top:40px">${icon("eye")}<b>${P.lang === "ar" ? "ما عندك صلاحية لهالصفحة. اطلبها من صاحب المنصة." : "You don't have access to this. Ask the owner."}</b><span class="small">${P.lang === "ar" ? "دورك الحالي" : "Your role"}: ${P.esc(P.role().name)}</span></div>`}</main></div></div>${adminBottom(page)}
          <button class="proto-fab" data-act="map">${P.t("protoMap")}</button>`;
      } else {
        root.innerHTML = `${publicHeader(page)}<main class="site" id="main">${render()}</main>${publicFooter()}${consentBar()}
          <button class="proto-fab" data-act="map">${P.t("protoMap")}</button>`;
      }
      if (kind !== "admin" || P.canPage(page)) after && after();
      wirePlayers();
      document.querySelector("[data-viewas]")?.addEventListener("change", e => { store.set("viewas", e.target.value); P.rerender(); });
    };
    document.addEventListener("click", e => {
      const inf = e.target.closest("[data-audio-info]");
      if (inf) { const [h, body, note] = AUDIO_INFO[inf.dataset.audioInfo][P.lang];
        P.modal(`<div class="row" style="justify-content:space-between"><h2>${h}</h2><button class="icon-btn" data-close aria-label="${P.t("close")}">${icon("x")}</button></div><p>${body}</p><p class="press-note">${note}</p><button class="btn" data-close>${P.lang === "ar" ? "تمام" : "Got it"}</button>`); return; }
      const a = e.target.closest("[data-act]"); if (!a) return;
      const act = a.dataset.act;
      if (act === "lang") { store.set("lang", P.other()); P.rerender(); window.scrollTo(0, 0); }
      if (act === "theme") toggleTheme();
      if (act === "menu") drawer();
      if (act === "map") protoMap();
      if (act === "more") { e.preventDefault(); moreMenu(); }
      if (act === "dismiss") { store.set("dismiss-" + D.breaking.id, "1"); P.rerender(); }
      if (act === "consent-yes" || act === "consent-no") { store.set("consent", act === "consent-yes" ? "yes" : "no"); a.closest(".consent").remove(); }
    });
    if (hashRoute) window.addEventListener("hashchange", () => { P.rerender(); window.scrollTo(0, 0); });
    current();
  };
})();
