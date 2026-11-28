/* Settings hub and sections (A-SITE-01..08, F-J29..F-J32). Changes are saved in this browser and show on the public pages. */
const tx = (a, e) => P.lang === "ar" ? a : e;
const clone = o => JSON.parse(JSON.stringify(o));
const SECTIONS = [
  { k: "identity", perm: "siteIdentity", ic: "gear", t: () => tx("هوية الموقع والشكل", "Site identity and appearance"), keys: "name logo color theme icon favicon اسم شعار لون ثيم أيقونة" },
  { k: "about", perm: "siteAbout", ic: "eye", t: () => tx("صفحة عن الصحفي", "About page"), keys: "bio photo experience awards about نبذة صورة خبرات جوائز" },
  { k: "navigation", perm: "siteNav", ic: "menu", t: () => tx("القائمة والرئيسية", "Navigation and home page"), keys: "menu home blocks order قائمة رئيسية ترتيب" },
  { k: "pages", perm: "sitePages", ic: "doc", t: () => tx("صفحات الموقع", "Site pages"), keys: "privacy editorial corrections pages خصوصية سياسة صفحات" },
  { k: "seo", perm: "siteSeo", ic: "search", t: () => tx("محركات البحث (SEO)", "SEO"), keys: "seo meta title description sitemap redirect google bing ميتا وصف تحويل" },
  { k: "social", perm: "siteSocial", ic: "share", t: () => tx("الحسابات والمشاركة", "Social and sharing"), keys: "social whatsapp x instagram snapchat واتساب حسابات" },
  { k: "history", perm: null, ic: "chart", t: () => tx("سجل التغييرات", "Change history"), keys: "history undo restore سجل استرجاع" }
];
const LINKS = [
  { href: "admin-ads.html", perm: "adsManage", t: () => tx("الإعلانات والأماكن", "Ads and placements") },
  { href: "admin-ai.html", perm: "siteAi", t: () => tx("زواحف الذكاء الاصطناعي", "AI crawlers") },
  { href: "admin-team.html", perm: "people", t: () => tx("الفريق والصلاحيات", "Team and permissions") },
  { href: "#", perm: "siteIntegrations", t: () => tx("Google Analytics و Search Console", "Google Analytics and Search Console") }
];
const S = { q: "", draft: null, sec: null, dirty: false, err: false, confirm: null };
const sec = () => location.hash.slice(1);
const can = s => !s.perm || P.can(s.perm);
const color6 = ["#0E6B5C", "#1F4E8C", "#7A2E5C", "#9A4A12", "#2E2E2E", "#00796B"];
function contrast(hex) {
  const c = hex.replace("#", ""); if (!/^[0-9a-f]{6}$/i.test(c)) return 0;
  const l = [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  const L = .2126 * l[0] + .7152 * l[1] + .0722 * l[2]; return (1.05) / (L + .05);
}
function summary(k) {
  const s = P.site;
  return {
    identity: `${P.L(s.name)} · ${s.theme === "light" ? tx("فاتح", "Light") : s.theme === "dark" ? tx("داكن", "Dark") : tx("حسب الجهاز", "Device")}`,
    about: tx(`${s.about.sections.filter(x => x.show).length} أقسام ظاهرة`, `${s.about.sections.filter(x => x.show).length} sections shown`),
    navigation: tx(`${s.menu.filter(m => m.show).length} روابط · ${s.home.filter(h => h.show).length} بلوكات`, `${s.menu.filter(m => m.show).length} links · ${s.home.filter(h => h.show).length} blocks`),
    pages: tx(`${s.pages.length} صفحات`, `${s.pages.length} pages`),
    seo: s.seo.noindex ? tx("⚠ مخفي عن البحث", "⚠ Hidden from search") : tx("ظاهر في البحث", "Visible in search"),
    social: [s.social.x, s.social.instagram, s.social.snapchat].filter(Boolean).length + tx(" حسابات", " accounts"),
    history: tx(`${(s.history || []).length} تغيير`, `${(s.history || []).length} changes`)
  }[k];
}
function fld(id, label, control, o = {}) {
  const e = S.err && o.err;
  return `<div class="field ${e ? "has-err" : ""}"><div class="lab"><label for="${id}" class="${o.req ? "req" : ""}">${label}${o.opt ? ` <span class="opt">${tx("(اختياري)", "(optional)")}</span>` : ""}</label>${o.count || ""}</div>${control}${e ? `<span class="err" role="alert">⚠ ${o.err}</span>` : o.hint ? `<span class="hint">${o.hint}</span>` : ""}</div>`;
}
const cnt = (n, min, max) => `<span class="counter ${n === 0 ? "" : n < min || n > max ? "warn" : "ok"}">${n} / ${max}</span>`;
const both = (key, label, val, o = {}) => `<div class="grid-2" style="gap:12px">${["ar", "en"].map(l => fld(`${key}-${l}`, `${label} · ${l === "ar" ? "عربي" : "English"}`,
  o.area ? `<textarea class="input" id="${key}-${l}" data-bi="${key}" data-l="${l}" rows="${o.rows || 3}" dir="${l === "ar" ? "rtl" : "ltr"}">${P.esc(val[l] || "")}</textarea>` : `<input class="input" id="${key}-${l}" data-bi="${key}" data-l="${l}" dir="${l === "ar" ? "rtl" : "ltr"}" value="${P.esc(val[l] || "")}">`,
  { req: o.req, count: o.max ? cnt((val[l] || "").length, o.min || 0, o.max) : "", err: o.req && !(val[l] || "").trim() && tx("مطلوب", "Required") })).join("")}</div>`;
const updown = (attr, i, n) => `<span class="row" style="gap:2px;flex-wrap:nowrap"><button type="button" class="icon-btn" data-${attr}-up="${i}" aria-label="up" ${i ? "" : "disabled"}>▲</button><button type="button" class="icon-btn" data-${attr}-down="${i}" aria-label="down" ${i < n - 1 ? "" : "disabled"}>▼</button></span>`;

function hub() {
  const q = S.q.trim().toLowerCase();
  const items = SECTIONS.filter(can).filter(s => !q || (s.t() + " " + s.keys).toLowerCase().includes(q));
  return `<div class="field"><input class="input" id="sq" type="search" value="${P.esc(S.q)}" placeholder="${tx("دوّر في الإعدادات… (شعار، favicon، واتساب)", "Search settings… (logo, favicon, WhatsApp)")}" aria-label="${tx("بحث", "Search")}"></div>
    <div class="grid-2">${items.map(s => `<a class="panel" href="#${s.k}" style="text-decoration:none;gap:6px"><div class="row" style="justify-content:space-between"><b>${P.icon(s.ic)} ${s.t()}</b>${P.icon("arrow", "flip")}</div><span class="small muted">${summary(s.k)}</span></a>`).join("") || `<div class="empty">${tx("ما لقينا إعداد بهالاسم", "No setting matches")}</div>`}</div>
    ${!q ? `<div class="stack" style="gap:8px"><span class="small muted" style="font-weight:700">${tx("إعدادات ثانية", "More settings")}</span><div class="chips">${LINKS.filter(l => P.can(l.perm)).map(l => `<a class="chip" style="display:inline-flex;align-items:center;text-decoration:none" href="${l.href}">${l.t()}</a>`).join("")}</div></div>
      <p class="press-note">${tx("في النموذج، التغييرات تنحفظ في هذا المتصفح وتظهر فورًا في صفحات الموقع.", "In the prototype, changes are saved in this browser and show on the site pages straight away.")} <button type="button" class="btn sm ghost" data-reset>${tx("رجّع كل الإعدادات الأصلية", "Reset all settings")}</button></p>` : ""}`;
}
function identity(d) {
  const ok = contrast(d.color) >= 4.5;
  return `<section class="fcard"><div class="fhead">${tx("الاسم", "Name")}</div><div class="fbody">
      ${both("full", tx("اسم الموقع الكامل", "Full site name"), d.full, { req: true, max: 60 })}
      ${both("name", tx("الاسم في الهيدر", "Header name"), d.name, { req: true, max: 24 })}
      ${both("by", tx("السطر الثاني في الهيدر", "Header second line"), d.by, { max: 30 })}</div></section>
    <section class="fcard"><div class="fhead">${tx("الشعار والألوان", "Logo and colour")}</div><div class="fbody">
      <div class="row" style="gap:14px;align-items:center"><span class="brand"><span class="mark" style="background:${d.color};width:56px;height:56px;font-size:1.4rem">${P.L(P.D.journalist.initials)}</span></span>
        <div class="stack" style="gap:6px"><div class="dropzone" style="padding:12px" role="button" tabindex="0">${tx("ارفع شعار", "Upload a logo")} <span class="small">${tx("أو خلّ حرف الاسم", "or keep the letter mark")}</span></div>
        <span class="small muted">${tx("أيقونة الموقع (favicon) والهاتف تتولد منه:", "Site icon (favicon) and phone icon are made from it:")} <span class="mark" style="display:inline-grid;place-items:center;width:16px;height:16px;border-radius:4px;background:${d.color};color:#fff;font-size:10px">${P.L(P.D.journalist.initials)}</span> <span class="mark" style="display:inline-grid;place-items:center;width:32px;height:32px;border-radius:8px;background:${d.color};color:#fff">${P.L(P.D.journalist.initials)}</span></span></div></div>
      ${fld("color", tx("لون العلامة", "Brand colour"), `<div class="chips pick">${color6.map(c => `<button type="button" class="chip" data-color="${c}" aria-pressed="${d.color === c}" style="background:${c};color:#fff;border-color:transparent;min-width:44px" aria-label="${c}">${d.color === c ? "✓" : ""}</button>`).join("")}</div>
        <input class="input ltr" id="color" data-f="color" dir="ltr" value="${P.esc(d.color)}" style="max-width:160px">`, { hint: ok ? tx(`التباين ${contrast(d.color).toFixed(1)}:1 · مقروء`, `Contrast ${contrast(d.color).toFixed(1)}:1 · readable`) : "", err: !ok && tx(`التباين ${contrast(d.color).toFixed(1)}:1 · النص الأبيض صعب يتقرا. اختر لون أغمق.`, `Contrast ${contrast(d.color).toFixed(1)}:1 · white text would be hard to read. Pick a darker colour.`) })}
      ${fld("theme", tx("الثيم الافتراضي", "Default theme"), `<div class="chips pick">${[["light", tx("فاتح", "Light")], ["dark", tx("داكن", "Dark")], ["system", tx("حسب الجهاز", "Follow device")]].map(([v, l]) => `<button type="button" class="chip" data-theme-v="${v}" aria-pressed="${d.theme === v}">${l}</button>`).join("")}</div>`, { hint: tx("القارئ يقدر يغيّره من زر الثيم.", "Readers can still switch with the theme button.") })}
      ${fld("dlang", tx("اللغة الافتراضية", "Default language"), `<div class="chips pick">${[["ar", "عربي"], ["en", "English"]].map(([v, l]) => `<button type="button" class="chip" data-dlang="${v}" aria-pressed="${d.defaultLang === v}">${l}</button>`).join("")}</div>`)}
    </div></section>
    <section class="fcard"><div class="fhead">${tx("الفوتر", "Footer")}</div><div class="fbody">${both("statement", tx("جملة الرأي الشخصي", "Personal opinion statement"), d.statement, { req: true })}</div></section>
    <section class="fcard"><div class="fhead">${tx("معاينة", "Preview")}</div><div class="fbody">
      <div class="site-header" style="position:static;border:1px solid var(--line);border-radius:12px"><div class="bar" style="padding-inline:12px"><span class="brand"><span class="mark" style="background:${d.color}">${P.L(P.D.journalist.initials)}</span><span><span class="name">${P.esc(P.L(d.name))}</span><span class="tagline">${P.esc(P.L(d.by))}</span></span></span></div></div>
      <div class="a-row" style="border:1px solid var(--line);border-radius:12px;padding:12px"><div><span class="label" style="color:${d.color}">${P.typeName("analysis")}</span><h3>${P.esc(P.L(P.D.articles[1].title))}</h3></div>${P.pic(P.D.articles[1], "", "")}</div></div></section>`;
}
function about(d) {
  const secName = { bio: tx("النبذة والتخصصات", "Bio and specialities"), experience: tx("الخبرات والجوائز", "Experience and awards"), works: tx("أعمال دقّقتها", "Works I proofread"), reviews: tx("قالوا عنه", "What they say"), request: tx("اطلب تدقيق", "Request proofreading"), contact: tx("فورم التواصل", "Contact form") };
  return `<section class="fcard"><div class="fhead">${tx("الصورة والتعريف", "Photo and intro")}</div><div class="fbody">
      <div class="row" style="gap:14px">${P.avatar(88)}<div class="stack" style="gap:6px"><button type="button" class="btn sm">${tx("غيّر الصورة", "Change photo")}</button><span class="small muted">${tx("تُقص دائرة للأماكن الصغيرة وطولية لصفحة عن الصحفي.", "Cropped to a circle for small places and a portrait for the About page.")}</span></div></div>
      ${both("title", tx("المسمّى", "Title"), d.title, { req: true, max: 80 })}
      ${both("bio", tx("النبذة", "Bio"), d.bio, { req: true, area: true, rows: 5 })}
      ${fld("video", tx("رابط الفيديو التعريفي", "Intro video link"), `<input class="input ltr" id="video" data-f="video" dir="ltr" value="${P.esc(d.video)}">`, { opt: true })}</div></section>
    <section class="fcard"><div class="fhead">${tx("التخصصات", "Specialities")}</div><div class="fbody">
      ${["ar", "en"].map(l => fld(`spec-${l}`, l === "ar" ? "عربي" : "English", `<div class="tag-input">${(d.specialities[l] || []).map((t, i) => `<span class="tg">${P.esc(t)}<button type="button" data-rm-spec="${l}:${i}" aria-label="remove">×</button></span>`).join("")}<input id="spec-${l}" data-spec="${l}" dir="${l === "ar" ? "rtl" : "ltr"}" placeholder="${tx("أضف واضغط Enter", "Add and press Enter")}"></div>`)).join("")}</div></section>
    <section class="fcard"><div class="fhead">${tx("الخبرات", "Experience")}</div><div class="fbody">
      <div class="repeat">${d.experience.map((e, i) => `<div class="panel" style="padding:10px;gap:8px"><div class="grid-2" style="gap:8px">
        <input class="input" data-exp="${i}" data-ef="role" value="${P.esc(P.L(e.role))}" placeholder="${tx("المنصب", "Role")}" aria-label="${tx("المنصب", "Role")}">
        <input class="input" data-exp="${i}" data-ef="org" value="${P.esc(P.L(e.org))}" placeholder="${tx("الجهة", "Organisation")}" aria-label="${tx("الجهة", "Organisation")}"></div>
        <div class="row"><input class="input" style="width:100px" data-exp="${i}" data-ef="from" value="${P.esc(e.from)}" inputmode="numeric" aria-label="${tx("من", "From")}"> – <input class="input" style="width:100px" data-exp="${i}" data-ef="to" value="${P.esc(e.to)}" inputmode="numeric" aria-label="${tx("إلى", "To")}" placeholder="${tx("للحين", "Now")}">
        <button type="button" class="btn sm ghost" data-rm-exp="${i}" style="margin-inline-start:auto">${tx("احذف", "Remove")}</button></div></div>`).join("")}</div>
      <button type="button" class="btn sm add-row" data-add-exp>${P.icon("plus")} ${tx("أضف خبرة", "Add experience")}</button></div></section>
    <section class="fcard"><div class="fhead">${tx("أقسام الصفحة", "Page sections")}</div><div class="fbody">
      <div class="stack" style="gap:6px">${d.sections.map((x, i) => `<div class="work-row" style="grid-template-columns:auto 1fr auto"><input type="checkbox" data-sec-show="${i}" ${x.show ? "checked" : ""} aria-label="${secName[x.k]}"><b style="font-size:.9rem">${secName[x.k]}</b>${updown("sec", i, d.sections.length)}</div>`).join("")}</div>
      <a class="btn sm" href="about.html" target="_blank">${P.icon("eye")} ${tx("شوف الصفحة", "View the page")}</a></div></section>`;
}
function navigation(d) {
  const menuName = { home: P.t("home"), brief: P.t("brief"), files: P.t("files"), opinion: P.t("opinion"), longread: P.t("longReads"), press: P.t("press"), works: P.t("works"), about: P.t("about") };
  const blockName = { brief: P.t("todayBrief"), latest: P.t("latest"), ad: tx("بانر إعلاني", "Ad banner"), files: P.t("activeFiles"), opinion: P.t("opinionAnalysis"), longreads: P.t("longReads"), press: P.t("press"), mostread: P.t("mostRead") + " + " + P.t("waTitle") };
  return `<section class="fcard"><div class="fhead">${tx("روابط القائمة", "Menu links")}</div><div class="fbody"><div class="stack" style="gap:6px">
      ${d.menu.map((m, i) => `<div class="work-row" style="grid-template-columns:auto 1fr auto"><input type="checkbox" data-menu-show="${i}" ${m.show ? "checked" : ""} aria-label="${menuName[m.p]}"><b style="font-size:.9rem">${menuName[m.p]}</b>${updown("menu", i, d.menu.length)}</div>`).join("")}</div></div></section>
    <section class="fcard"><div class="fhead">${tx("بلوكات الصفحة الرئيسية", "Home page blocks")}</div><div class="fbody"><span class="hint">${tx("الخبر الرئيسي يظل دائمًا فوق.", "The lead story always stays at the top.")}</span><div class="stack" style="gap:6px">
      ${d.home.map((h, i) => `<div class="work-row" style="grid-template-columns:auto 1fr auto"><input type="checkbox" data-home-show="${i}" ${h.show ? "checked" : ""} aria-label="${blockName[h.k]}"><b style="font-size:.9rem">${blockName[h.k]}</b>${updown("home", i, d.home.length)}</div>`).join("")}</div>
      <a class="btn sm" href="home.html" target="_blank">${P.icon("eye")} ${tx("شوف الرئيسية", "View the home page")}</a></div></section>`;
}
function pages(d) {
  const nm = { editorial: P.t("editorial"), corrections: P.t("correctionsPolicy"), privacy: P.t("privacy"), contact: P.t("contact"), advertise: P.t("advertise") };
  const open = S.page;
  return `<section class="fcard"><div class="fhead">${tx("الصفحات", "Pages")}<button type="button" class="btn sm" data-add-page>${P.icon("plus")} ${tx("صفحة جديدة", "New page")}</button></div><div class="fbody"><div class="stack" style="gap:6px">
    ${d.map((p, i) => `<div class="work-row" style="grid-template-columns:1fr auto auto"><button type="button" style="all:unset;cursor:pointer;display:grid;min-height:44px;align-content:center" data-open-page="${i}"><b style="font-size:.9rem">${P.esc(nm[p.k] || p.title || p.k)}</b><span class="small muted">${tx("آخر تحديث", "Updated")} ${P.fmtDate(p.updated)}</span></button>${p.req ? `<span class="pill">${tx("مطلوبة", "Required")}</span>` : `<button type="button" class="btn sm ghost" data-rm-page="${i}">${tx("احذف", "Delete")}</button>`}<span>${P.icon("arrow", "flip")}</span></div>
      ${open === i ? `<div class="panel" style="gap:12px">${both("pg" + i, tx("العنوان", "Title"), { ar: nm[p.k] || p.title || "", en: nm[p.k] || p.title || "" })}${both("pgb" + i, tx("المحتوى", "Content"), { ar: tx("نص الصفحة…", "Page text…"), en: "Page text…" }, { area: true, rows: 5 })}
        <div class="row"><span class="small muted">/${P.lang}/${p.k}</span><button type="button" class="btn sm" data-preview-page>${P.icon("eye")} ${tx("معاينة", "Preview")}</button></div></div>` : ""}`).join("")}</div></div></section>`;
}
function seo(d) {
  const t = d.template.replace("{title}", P.L(P.D.articles[0].title));
  const img = P.D.images[d.ogImg];
  const redirLoops = d.redirects.map((r, i) => r.from === r.to || d.redirects.some((x, j) => j !== i && x.from === r.from));
  return `<section class="fcard"><div class="fhead">${tx("قالب العنوان", "Title template")}</div><div class="fbody">
      ${fld("tpl", tx("قالب عناوين المقالات", "Article title template"), `<input class="input" id="tpl" data-f="template" value="${P.esc(d.template)}" dir="auto">`, { req: true, hint: tx("استخدم {title} مكان عنوان المقال.", "Use {title} where the article headline goes."), err: !d.template.includes("{title}") && tx("لازم يحتوي {title}.", "Must contain {title}.") })}
      <div class="panel" style="padding:12px;gap:2px"><span class="small" style="color:var(--ok)" dir="ltr">example.com › ar › articles › …</span><b style="color:#1a0dab">${P.esc(t.slice(0, 70))}${t.length > 70 ? "…" : ""}</b><span class="small muted">${P.esc(P.L(d.defaultDesc || d.homeDesc).slice(0, 150))}</span></div></div></section>
    <section class="fcard"><div class="fhead">${tx("الصفحة الرئيسية", "Home page")}</div><div class="fbody">
      ${both("homeTitle", tx("العنوان", "Title"), d.homeTitle, { req: true, max: 60, min: 20 })}
      ${both("homeDesc", tx("الوصف", "Description"), d.homeDesc, { area: true, max: 160, min: 120, rows: 3 })}</div></section>
    <section class="fcard"><div class="fhead">${tx("صورة المشاركة الافتراضية", "Default share image")}</div><div class="fbody">
      <div class="thumb-pick">${["skyline", "kuwait-towers", "national-assembly", "souq"].map(k => `<button type="button" data-og="${k}" aria-pressed="${d.ogImg === k}" aria-label="${P.esc(P.L(P.D.images[k].alt))}"><img src="assets/img/${P.D.images[k].file}" alt="" loading="lazy"></button>`).join("")}</div>
      <div class="wa-preview" style="max-width:360px"><div class="card"><img src="assets/img/${img.file}" alt="" style="width:100%;aspect-ratio:1200/630;object-fit:cover"><b>${P.esc(P.L(d.homeTitle))}</b><span>${P.esc(P.L(d.homeDesc).slice(0, 90))}</span></div><span dir="ltr">example.com</span></div></div></section>
    <section class="fcard"><div class="fhead">${tx("التحقق والخرائط", "Verification and sitemaps")}</div><div class="fbody">
      <div class="grid-2" style="gap:12px">${fld("google", "Google Search Console", `<input class="input ltr" id="google" data-f="google" dir="ltr" value="${P.esc(d.google)}" placeholder="google-site-verification=…">`, { opt: true })}${fld("bing", "Bing Webmaster Tools", `<input class="input ltr" id="bing" data-f="bing" dir="ltr" value="${P.esc(d.bing)}" placeholder="msvalidate.01=…">`, { opt: true })}</div>
      <div class="stack" style="gap:6px"><span class="slug-preview">/sitemap.xml · /ar/news-sitemap.xml · /en/news-sitemap.xml</span><button type="button" class="btn sm" data-ping style="justify-self:start">${tx("أرسل الخرائط مرة ثانية (Google + IndexNow)", "Submit sitemaps again (Google + IndexNow)")}</button></div>
      ${fld("sameas", tx("روابط ملفات الصحفي (sameAs)", "Profile links (sameAs)"), `<textarea class="input ltr" id="sameas" data-f="sameAs" dir="ltr" rows="3">${P.esc(d.sameAs.join("\n"))}</textarea>`, { hint: tx("رابط في كل سطر. تُستخدم في بيانات جوجل والذكاء الاصطناعي.", "One link per line. Used in structured data for Google and AI.") })}</div></section>
    <section class="fcard"><div class="fhead">${tx("التحويلات (301)", "Redirects (301)")}</div><div class="fbody">
      <div class="stack" style="gap:6px">${d.redirects.map((r, i) => `<div class="repeat-row two" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr) 40px"><input class="input ltr" dir="ltr" data-rd="${i}" data-rf="from" value="${P.esc(r.from)}" aria-label="from"><input class="input ltr" dir="ltr" data-rd="${i}" data-rf="to" value="${P.esc(r.to)}" aria-label="to"><button type="button" class="rm" data-rm-rd="${i}" aria-label="remove">×</button>
        ${r.auto ? `<span class="small muted" style="grid-column:1/-1">${tx("أُضيف تلقائيًا بعد تغيير رابط", "Added automatically after a slug change")}</span>` : ""}${redirLoops[i] ? `<span class="err" style="grid-column:1/-1">⚠ ${tx("تحويل لنفسه أو مكرر", "Loop or duplicate")}</span>` : ""}</div>`).join("")}</div>
      <button type="button" class="btn sm add-row" data-add-rd>${P.icon("plus")} ${tx("أضف تحويل", "Add redirect")}</button></div></section>
    <section class="fcard" style="border-color:var(--alert)"><div class="fhead">${tx("إخفاء الموقع كله عن محركات البحث", "Hide the whole site from search engines")}</div><div class="fbody">
      <p class="small muted">${tx("للنسخة التجريبية فقط. يضيف noindex لكل الصفحات.", "For a staging copy only. Adds noindex to every page.")}</p>
      <label class="row"><input type="checkbox" data-noindex ${d.noindex ? "checked" : ""}> ${d.noindex ? tx("مخفي الحين", "Hidden now") : tx("ظاهر في البحث", "Visible in search")}</label></div></section>`;
}
function social(d) {
  const rows = [["x", "X"], ["instagram", "Instagram"], ["snapchat", "Snapchat"], ["youtube", "YouTube"], ["tiktok", "TikTok"]];
  return `<section class="fcard"><div class="fhead">${tx("الحسابات", "Accounts")}</div><div class="fbody"><div class="grid-2" style="gap:12px">
      ${rows.map(([k, n]) => fld("so-" + k, n, `<input class="input ltr" id="so-${k}" data-f="${k}" dir="ltr" value="${P.esc(d[k])}" placeholder="@handle">`, { opt: true })).join("")}</div></div></section>
    <section class="fcard"><div class="fhead">${tx("الواتساب", "WhatsApp")}</div><div class="fbody">
      ${fld("wa-ar", tx("رابط قناة العربي", "Arabic channel link"), `<input class="input ltr" id="wa-ar" data-f="waAr" dir="ltr" value="${P.esc(d.waAr)}">`, { req: true, err: !d.waAr.trim() && tx("مطلوب", "Required") })}
      ${fld("wa-en", tx("رابط قناة الإنجليزي", "English channel link"), `<input class="input ltr" id="wa-en" data-f="waEn" dir="ltr" value="${P.esc(d.waEn)}">`, { opt: true, hint: tx("لو فاضي نستخدم قناة العربي.", "If empty, the Arabic channel is used.") })}
      ${fld("wa-t", tx("قالب رسالة الواتساب", "WhatsApp post template"), `<textarea class="input" id="wa-t" data-f="waTemplate" rows="4" dir="auto">${P.esc(d.waTemplate)}</textarea>`, { hint: "{title} · {points} · {link}" })}</div></section>`;
}
function history() {
  const h = P.site.history || []; const name = Object.fromEntries(SECTIONS.map(s => [s.k === "navigation" ? "menu" : s.k, s.t()]));
  return h.length ? `<div class="stack" style="gap:8px">${h.map((e, i) => `<div class="work-row" style="grid-template-columns:1fr auto"><div class="stack" style="gap:2px"><b style="font-size:.9rem">${P.esc(e.label)}</b><span class="small muted">${P.esc(name[e.group] || e.group)} · ${P.esc(e.by)} · ${P.fmtDate(e.at, true)}</span></div>
      ${S.confirm === i ? `<span class="row"><button type="button" class="btn sm danger" data-restore-yes="${i}">${tx("رجّعه", "Restore")}</button><button type="button" class="btn sm" data-restore-no>${tx("لا", "No")}</button></span>` : `<button type="button" class="btn sm" data-restore="${i}">${tx("رجّع القيمة القديمة", "Restore old value")}</button>`}</div>`).join("")}</div>`
    : `<div class="empty">${tx("ما فيه تغييرات بعد. أي حفظ في الإعدادات يظهر هنا.", "No changes yet. Every settings save appears here.")}</div>`;
}
const GROUP = { identity: null, about: "about", navigation: null, pages: "pages", seo: "seo", social: "social" };
function draftFor(k) {
  const s = P.site;
  if (k === "identity") return clone({ name: s.name, by: s.by, full: s.full, color: s.color, theme: s.theme, defaultLang: s.defaultLang, statement: s.statement });
  if (k === "navigation") return clone({ menu: s.menu, home: s.home });
  return clone(s[GROUP[k]]);
}
function save() {
  const k = sec(), d = S.draft;
  if (k === "identity") { if (contrast(d.color) < 4.5 || !d.full.ar.trim() || !d.name.ar.trim()) { S.err = true; P.rerender(); return; }
    ["name", "by", "full", "color", "theme", "defaultLang", "statement"].forEach(f => { if (JSON.stringify(P.site[f]) !== JSON.stringify(d[f])) P.saveSite(f, tx("هوية الموقع: ", "Identity: ") + f, d[f]); }); }
  else if (k === "navigation") { P.saveSite("menu", tx("روابط القائمة", "Menu links"), d.menu); P.saveSite("home", tx("بلوكات الرئيسية", "Home blocks"), d.home); }
  else if (k === "seo" && !d.template.includes("{title}")) { S.err = true; P.rerender(); return; }
  else P.saveSite(GROUP[k], SECTIONS.find(s => s.k === k).t(), d);
  S.dirty = false; S.err = false; S.draft = draftFor(k); P.rerender(); P.toast(tx("انحفظ · الموقع تحدّث", "Saved · the site is updated"));
}

P.page({
  kind: "admin", page: "admin-settings", title: () => { const s = SECTIONS.find(x => x.k === sec()); return s ? s.t() : P.t("settings"); },
  render() {
    const k = sec(), s = SECTIONS.find(x => x.k === k);
    if (!s) { S.sec = null; return hub(); }
    if (!can(s)) return `<a class="btn sm ghost" href="#">${P.icon("arrow", "flip")} ${P.t("settings")}</a><div class="empty">${tx("ما عندك صلاحية لهالقسم. اطلبها من صاحب المنصة.", "You don't have access to this section. Ask the owner.")}</div>`;
    if (S.sec !== k) { S.sec = k; S.draft = k === "history" ? null : draftFor(k); S.dirty = false; S.err = false; S.page = null; }
    const body = { identity, about, navigation, pages, seo, social }[k];
    return `<div class="row" style="justify-content:space-between"><a class="btn sm ghost" href="#" data-back>${P.icon("arrow", "flip")} ${P.t("settings")}</a>${S.dirty ? `<span class="pill warn">${tx("عندك تغييرات ما انحفظت", "You have unsaved changes")}</span>` : ""}</div>
      ${S.leave ? `<div class="blk correction" style="margin:0"><b>${tx("عندك تغييرات ما انحفظت", "You have unsaved changes")}</b><div class="row"><button class="btn sm primary" data-leave-save>${tx("احفظ", "Save")}</button><button class="btn sm" data-leave-discard>${tx("تجاهلها", "Discard")}</button><button class="btn sm ghost" data-leave-stay>${tx("ارجع", "Stay")}</button></div></div>` : ""}
      ${k === "history" ? history() : body(S.draft)}
      ${k !== "history" ? `<div class="form-actions"><span class="save-state">${S.dirty ? tx("تغييرات ما انحفظت", "Unsaved changes") : `<i></i>${tx("محفوظ", "Saved")}`}</span><button type="button" class="btn sm primary" data-save ${S.dirty ? "" : "disabled"}>${tx("احفظ", "Save")}</button></div>` : ""}`;
  },
  after() {
    const d = S.draft, dirty = () => { S.dirty = true; };
    const rr = () => { const ae = document.activeElement, id = ae && ae.id, pos = ae && ae.selectionStart; P.rerender(); if (id) { const n = document.getElementById(id); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { } } } };
    const sq = document.getElementById("sq"); if (sq) sq.oninput = () => { S.q = sq.value; rr(); };
    document.querySelector("[data-reset]")?.addEventListener("click", () => { P.resetSite(); P.rerender(); P.toast(tx("رجعت الإعدادات الأصلية", "Settings reset")); });
    document.querySelector("[data-back]")?.addEventListener("click", e => { if (S.dirty) { e.preventDefault(); S.leave = true; P.rerender(); } });
    document.querySelector("[data-leave-save]")?.addEventListener("click", () => { S.leave = false; save(); location.hash = ""; });
    document.querySelector("[data-leave-discard]")?.addEventListener("click", () => { S.leave = false; S.dirty = false; location.hash = ""; });
    document.querySelector("[data-leave-stay]")?.addEventListener("click", () => { S.leave = false; P.rerender(); });
    document.querySelector("[data-save]")?.addEventListener("click", save);
    if (!d) {
      document.querySelectorAll("[data-restore]").forEach(b => b.onclick = () => { S.confirm = +b.dataset.restore; P.rerender(); });
      document.querySelector("[data-restore-no]")?.addEventListener("click", () => { S.confirm = null; P.rerender(); });
      document.querySelectorAll("[data-restore-yes]").forEach(b => b.onclick = () => { P.restoreSite(+b.dataset.restoreYes); S.confirm = null; P.rerender(); P.toast(tx("رجعت القيمة القديمة", "Old value restored")); });
      return;
    }
    document.querySelectorAll("[data-bi]").forEach(el => el.oninput = () => { const tgt = sec() === "identity" || sec() === "seo" || sec() === "about" ? d : d; tgt[el.dataset.bi] = { ...(tgt[el.dataset.bi] || {}), [el.dataset.l]: el.value }; dirty(); rr(); });
    document.querySelectorAll("[data-f]").forEach(el => el.oninput = () => { d[el.dataset.f] = el.dataset.f === "sameAs" ? el.value.split("\n").map(x => x.trim()).filter(Boolean) : el.value; dirty(); rr(); });
    document.querySelectorAll("[data-color]").forEach(b => b.onclick = () => { d.color = b.dataset.color; dirty(); rr(); });
    document.querySelectorAll("[data-theme-v]").forEach(b => b.onclick = () => { d.theme = b.dataset.themeV; dirty(); rr(); });
    document.querySelectorAll("[data-dlang]").forEach(b => b.onclick = () => { d.defaultLang = b.dataset.dlang; dirty(); rr(); });
    // about
    document.querySelectorAll("[data-spec]").forEach(el => el.onkeydown = e => { if (e.key === "Enter" && el.value.trim()) { e.preventDefault(); (d.specialities[el.dataset.spec] = d.specialities[el.dataset.spec] || []).push(el.value.trim()); dirty(); P.rerender(); document.getElementById("spec-" + el.dataset.spec)?.focus(); } });
    document.querySelectorAll("[data-rm-spec]").forEach(b => b.onclick = () => { const [l, i] = b.dataset.rmSpec.split(":"); d.specialities[l].splice(+i, 1); dirty(); rr(); });
    document.querySelectorAll("[data-exp]").forEach(el => el.oninput = () => { const e = d.experience[+el.dataset.exp], f = el.dataset.ef; if (f === "role" || f === "org") e[f] = { ...e[f], [P.lang]: el.value }; else e[f] = el.value; dirty(); });
    document.querySelectorAll("[data-rm-exp]").forEach(b => b.onclick = () => { d.experience.splice(+b.dataset.rmExp, 1); dirty(); rr(); });
    document.querySelector("[data-add-exp]")?.addEventListener("click", () => { d.experience.unshift({ role: { ar: "", en: "" }, org: { ar: "", en: "" }, from: "2026", to: "" }); dirty(); rr(); });
    const list = (attr, arr) => {
      document.querySelectorAll(`[data-${attr}-show]`).forEach(c => c.onchange = () => { arr[+c.dataset[attr + "Show"]].show = c.checked; dirty(); rr(); });
      document.querySelectorAll(`[data-${attr}-up]`).forEach(b => b.onclick = () => { const i = +b.dataset[attr + "Up"]; [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; dirty(); rr(); });
      document.querySelectorAll(`[data-${attr}-down]`).forEach(b => b.onclick = () => { const i = +b.dataset[attr + "Down"]; [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; dirty(); rr(); });
    };
    if (sec() === "about") list("sec", d.sections);
    if (sec() === "navigation") { list("menu", d.menu); list("home", d.home); }
    // pages
    document.querySelectorAll("[data-open-page]").forEach(b => b.onclick = () => { S.page = S.page === +b.dataset.openPage ? null : +b.dataset.openPage; P.rerender(); });
    document.querySelectorAll("[data-rm-page]").forEach(b => b.onclick = () => { d.splice(+b.dataset.rmPage, 1); dirty(); rr(); });
    document.querySelector("[data-add-page]")?.addEventListener("click", () => { d.push({ k: "page-" + (d.length + 1), title: tx("صفحة جديدة", "New page"), req: false, updated: "2026-11-28" }); S.page = d.length - 1; dirty(); rr(); });
    document.querySelector("[data-preview-page]")?.addEventListener("click", () => P.toast(tx("معاينة الصفحة · نموذج", "Page preview · prototype")));
    // seo
    document.querySelectorAll("[data-og]").forEach(b => b.onclick = () => { d.ogImg = b.dataset.og; dirty(); rr(); });
    document.querySelectorAll("[data-rd]").forEach(el => el.oninput = () => { d.redirects[+el.dataset.rd][el.dataset.rf] = el.value; d.redirects[+el.dataset.rd].auto = false; dirty(); rr(); });
    document.querySelectorAll("[data-rm-rd]").forEach(b => b.onclick = () => { d.redirects.splice(+b.dataset.rmRd, 1); dirty(); rr(); });
    document.querySelector("[data-add-rd]")?.addEventListener("click", () => { d.redirects.push({ from: "/ar/", to: "/ar/", auto: false }); dirty(); rr(); });
    document.querySelector("[data-ping]")?.addEventListener("click", () => P.toast(tx("انرسلت الخرائط لجوجل و IndexNow", "Sitemaps sent to Google and IndexNow")));
    document.querySelector("[data-noindex]")?.addEventListener("change", e => { if (e.target.checked) { e.target.checked = false;
      const m = P.modal(`<h2>${tx("تخفي الموقع كله عن البحث؟", "Hide the whole site from search?")}</h2><p class="small">${tx("الموقع بيختفي من جوجل والذكاء الاصطناعي. اكتب اسم الموقع للتأكيد:", "The site will disappear from Google and AI answers. Type the site name to confirm:")} <b>${P.esc(P.L(P.site.name))}</b></p><input class="input" id="ni"><div class="row"><button class="btn danger" id="niok" disabled>${tx("أخفِ الموقع", "Hide the site")}</button><button class="btn" data-close>${P.t("close")}</button></div>`);
      m.querySelector("#ni").oninput = ev => m.querySelector("#niok").disabled = ev.target.value.trim() !== P.L(P.site.name);
      m.querySelector("#niok").onclick = () => { d.noindex = true; dirty(); m.remove(); P.rerender(); }; } else { d.noindex = false; dirty(); P.rerender(); } });
  }
});
