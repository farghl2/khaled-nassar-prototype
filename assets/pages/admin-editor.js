/* New article (F-J02, A-ART-12, A-FORM-01).
   Desktop: writing area + settings panel of collapsible cards. Phone: Write / Settings / SEO tabs + sticky actions. */
const tx = (a, e) => P.lang === "ar" ? a : e;
const slugify = s => s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-");
const A = {
  tab: "write", showErr: false,
  lang: "ar", type: "analysis", section: "local-politics", file: "media-law", when: "now", sponsored: false, sponsor: "",
  title: "قانون الإعلام الجديد: ماذا يتغير على المنصات الرقمية؟", sub: "",
  points: ["القانون يتطلب ترخيصًا للخدمات الإخبارية المنتظمة", ""],
  blocks: [], sources: [{ d: "نص القانون في الجريدة الرسمية", u: "" }],
  tags: ["وزارة الإعلام"], img: "", caption: "", credit: "",
  slug: "", meta: "", saved: tx("محفوظ قبل ثوانٍ", "Saved a few seconds ago")
};
const BLOCKS = {
  why: ["💡", () => P.t("why"), () => tx("ليش الخبر يهم القارئ", "Why the reader should care")],
  take: ["✎", () => P.t("take"), () => tx("رأيك، بشكل منفصل وواضح", "Your view, clearly separate")],
  image: ["🖼", () => tx("صورة", "Image"), () => tx("صورة مع تعليق ومصدر", "Image with caption and credit")],
  video: ["▶", () => tx("فيديو", "Video"), () => tx("رابط يوتيوب أو X أو إنستجرام", "YouTube, X or Instagram link")],
  quote: ["❝", () => tx("اقتباس بارز", "Pull quote"), () => tx("جملة مهمة وقائلها", "A key line and who said it")],
  table: ["▦", () => tx("جدول", "Table"), () => tx("الصق من الإكسل", "Paste from a spreadsheet")]
};
const filled = s => String(s || "").trim().length > 0;

function checks() {
  const pts = A.points.filter(filled).length;
  const needSource = ["report", "investigation"].includes(A.type);
  return [
    { id: "f-title", tab: "write", ok: A.title.trim().length >= 20, l: tx("العنوان", "Headline") },
    { id: "f-p0", tab: "write", ok: pts >= 2, l: tx("نقطتين على الأقل في «شنو صار؟»", "At least 2 “What happened” points") },
    { id: "f-type", tab: "settings", ok: !!A.type, l: tx("النوع والقسم", "Type and section") },
    { id: "f-img", tab: "settings", ok: !!A.img && filled(A.credit), l: tx("الصورة الرئيسية ومصدرها", "Featured image and credit") },
    { id: "f-slug", tab: "seo", ok: A.slug.length >= 4, l: tx("الرابط بالإنجليزي", "English URL") },
    ...(needSource ? [{ id: "f-s0", tab: "write", ok: A.sources.some(s => /^https?:\/\//.test(s.u)), l: tx("مصدر برابط (إلزامي للتقرير والتحقيق)", "A source with a link (required for reports)") }] : []),
    ...(A.sponsored ? [{ id: "f-sponsor", tab: "settings", ok: filled(A.sponsor), l: tx("اسم الراعي", "Sponsor name") }] : [])
  ];
}
function counter(len, min, max) {
  const cls = len === 0 ? "" : len < min || len > max ? "warn" : "ok";
  return `<span class="counter ${cls}">${len} / ${max}</span>`;
}
function field({ id, label, req, opt, hint, err, count, control }) {
  const showE = A.showErr && err;
  return `<div class="field ${showE ? "has-err" : ""}"><div class="lab"><label for="${id}" class="${req ? "req" : ""}">${label}${opt ? ` <span class="opt">${tx("(اختياري)", "(optional)")}</span>` : ""}</label>${count || ""}</div>
    ${control}${showE ? `<span class="err" role="alert">⚠ ${err}</span>` : hint ? `<span class="hint">${hint}</span>` : ""}</div>`;
}
const chips = (name, opts, val) => `<div class="chips pick" role="radiogroup">${opts.map(([v, l]) => `<button type="button" class="chip" role="radio" data-chip="${name}" data-v="${v}" aria-pressed="${val === v}" aria-checked="${val === v}">${l}</button>`).join("")}</div>`;

function writePane() {
  const pts = A.points.filter(filled).length;
  return `<section class="fcard"><div class="fhead">${tx("المحتوى", "Content")}<span class="badge pill">${P.typeName(A.type)}</span></div><div class="fbody">
    ${field({ id: "f-title", label: tx("العنوان", "Headline"), req: true, count: counter(A.title.trim().length, 40, 90),
      hint: tx("سمِّ الموضوع بوضوح: مين، شنو، وين.", "Name the topic plainly: who, what, where."), err: A.title.trim().length < 20 && tx("اكتب عنوان واضح (20 حرف على الأقل).", "Write a clear headline (at least 20 characters)."),
      control: `<textarea class="input title-input" id="f-title" data-k="title" rows="2" dir="auto">${P.esc(A.title)}</textarea>` })}
    ${field({ id: "f-sub", label: tx("العنوان الفرعي", "Subheadline"), opt: true, count: counter(A.sub.length, 0, 140),
      control: `<input class="input" id="f-sub" data-k="sub" value="${P.esc(A.sub)}" dir="auto">` })}
    <div class="field ${A.showErr && pts < 2 ? "has-err" : ""}"><div class="lab"><label for="f-p0" class="req">${P.t("what")}</label><span class="counter ${pts >= 2 ? "ok" : ""}">${pts} / 4</span></div>
      <div class="repeat">${A.points.map((p, i) => `<div class="repeat-row"><span class="n">${i + 1}</span><input class="input" id="f-p${i}" data-point="${i}" value="${P.esc(p)}" dir="auto" placeholder="${tx("جملة وحدة واضحة", "One clear sentence")}">
        <button type="button" class="rm" data-rm-point="${i}" aria-label="${tx("احذف النقطة", "Remove point")}" ${A.points.length <= 2 ? "disabled" : ""}>×</button></div>`).join("")}</div>
      ${A.points.length < 4 ? `<button type="button" class="btn sm add-row" data-add-point>${P.icon("plus")} ${tx("أضف نقطة", "Add point")}</button>` : ""}
      ${A.showErr && pts < 2 ? `<span class="err" role="alert">⚠ ${tx("محتاج نقطتين على الأقل.", "Add at least 2 points.")}</span>` : `<span class="hint">${tx("من 2 إلى 4 نقاط. أول نقطة تجاوب السؤال الأساسي.", "2 to 4 points. The first one answers the main question.")}</span>`}</div>
    <div class="field"><div class="lab"><label for="f-body">${tx("نص المقال", "Article body")}</label><span class="counter" id="wc">${P.num(wordCount())} ${tx("كلمة", "words")}</span></div>
      <div class="tbar" role="toolbar" aria-label="${tx("تنسيق", "Formatting")}">
        ${[["H2", tx("عنوان", "Heading")], ["B", tx("عريض", "Bold")], ["I", tx("مائل", "Italic")], ["•", tx("قائمة", "List")], ["🔗", tx("رابط", "Link")], ["❝", tx("اقتباس", "Quote")]].map(([g, l]) => `<button type="button" title="${l}" aria-label="${l}">${g}</button>`).join("")}
        <button type="button" class="btn sm primary" data-add-block style="margin-inline-start:auto;min-height:36px">${P.icon("plus")} ${tx("أضف بلوك", "Add block")}</button></div>
      <div class="editable prose" id="f-body" contenteditable="true" aria-label="${tx("نص المقال", "Article body")}">${P.esc(A.body ?? tx("يمثّل القانون الجديد أول إطار موحّد يجمع الصحافة المطبوعة والإعلام المرئي والمسموع والإعلام الإلكتروني…", "The new law is the first single framework covering print, broadcast and electronic media…"))}</div></div>
    ${A.blocks.map((b, i) => `<div class="blk-card"><span class="pill brand">${BLOCKS[b.k][0]} ${BLOCKS[b.k][1]()}</span><button type="button" class="btn sm ghost" data-rm-block="${i}">${tx("احذف", "Remove")}</button>
      <textarea class="input" rows="2" data-block="${i}" dir="auto" placeholder="${BLOCKS[b.k][2]()}">${P.esc(b.v)}</textarea></div>`).join("")}
  </div></section>
  <section class="fcard"><div class="fhead">${P.t("how")}<span class="badge small muted">${["report", "investigation"].includes(A.type) ? tx("إلزامي لهذا النوع", "Required for this type") : tx("اختياري", "Optional")}</span></div><div class="fbody">
    <div class="repeat">${A.sources.map((s, i) => `<div class="repeat-row two"><span class="n">${i + 1}</span>
      <input class="input" id="f-s${i}" data-src="${i}" data-f="d" value="${P.esc(s.d)}" dir="auto" placeholder="${tx("وصف المصدر", "Source description")}" aria-label="${tx("وصف المصدر", "Source description")}">
      <input class="input ltr" data-src="${i}" data-f="u" value="${P.esc(s.u)}" dir="ltr" placeholder="https://" aria-label="${tx("الرابط", "Link")}">
      <button type="button" class="rm" data-rm-src="${i}" aria-label="${tx("احذف المصدر", "Remove source")}">×</button></div>`).join("")}</div>
    <button type="button" class="btn sm add-row" data-add-src>${P.icon("plus")} ${tx("أضف مصدر", "Add source")}</button></div></section>`;
}

function settingsPane() {
  const c = checks(), done = c.filter(x => x.ok).length;
  const imgs = ["skyline", "national-assembly", "residential", "highway", "refinery", "power-lines", "kuwait-towers", "souq"];
  return `<section class="fcard"><div class="fhead">${tx("جاهز للنشر؟", "Ready to publish?")}<span class="badge pill ${done === c.length ? "ok" : "warn"}">${done} / ${c.length}</span></div><div class="fbody">
      <div class="meter"><i style="width:${Math.round(done / c.length * 100)}%"></i></div>
      <ul class="ready">${c.map(x => `<li><button type="button" data-goto="${x.id}" data-tab="${x.tab}"><span class="st ${x.ok ? "pass" : "fail"}">${x.ok ? "✓" : "!"}</span>${x.l}</button></li>`).join("")}</ul></div></section>
    <details class="fcard" open><summary>${tx("النشر", "Publishing")}<span class="badge pill">${tx("مسودة", "Draft")}</span></summary><div class="fbody">
      ${field({ id: "f-lang", label: tx("اللغة", "Language"), req: true, control: chips("lang", [["ar", "عربي"], ["en", "English"]], A.lang) })}
      ${field({ id: "f-when", label: tx("متى؟", "When?"), control: chips("when", [["now", tx("انشر الحين", "Publish now")], ["later", tx("جدولة", "Schedule")]], A.when) + (A.when === "later" ? `<input class="input" type="datetime-local" value="2026-11-30T20:00" aria-label="${tx("وقت النشر", "Publish time")}">` : "") })}
      <label class="row"><input type="checkbox" id="f-spons" ${A.sponsored ? "checked" : ""}> ${tx("محتوى برعاية", "Sponsored content")}</label>
      ${A.sponsored ? field({ id: "f-sponsor", label: tx("اسم الراعي", "Sponsor name"), req: true, err: !filled(A.sponsor) && tx("اكتب اسم الجهة الراعية.", "Enter the sponsor's name."), control: `<input class="input" id="f-sponsor" data-k="sponsor" value="${P.esc(A.sponsor)}">` }) : ""}
    </div></details>
    <details class="fcard" open><summary>${tx("التصنيف", "Classification")}</summary><div class="fbody">
      ${field({ id: "f-type", label: tx("النوع", "Type"), req: true, control: chips("type", Object.keys(P.D.types).map(k => [k, P.typeName(k)]), A.type) })}
      ${field({ id: "f-section", label: tx("القسم", "Section"), req: true, control: chips("section", P.D.sections.map(s => [s.slug, P.L(s.name)]), A.section) })}
      ${field({ id: "f-file", label: tx("الملف", "Story file"), opt: true, control: `<select class="input" id="f-file" data-k="file"><option value="">${tx("بدون ملف", "No story file")}</option>${P.D.files.map(f => `<option value="${f.slug}" ${f.slug === A.file ? "selected" : ""}>${P.esc(P.L(f.name))}</option>`).join("")}</select>` })}
      ${field({ id: "f-tag", label: tx("الوسوم", "Tags"), opt: true, hint: tx("اكتب واضغط Enter. أشخاص، جهات، أماكن.", "Type and press Enter. People, organisations, places."),
        control: `<div class="tag-input">${A.tags.map((t, i) => `<span class="tg">${P.esc(t)}<button type="button" data-rm-tag="${i}" aria-label="${tx("احذف", "Remove")}">×</button></span>`).join("")}<input id="f-tag" dir="auto" placeholder="${tx("وسم جديد…", "New tag…")}"></div>` })}
    </div></details>
    <details class="fcard" open><summary>${tx("الصورة الرئيسية", "Featured image")}${A.img ? `<span class="badge pill ok">✓</span>` : ""}</summary><div class="fbody">
      <div class="field ${A.showErr && !A.img ? "has-err" : ""}" id="f-img" tabindex="-1">
        ${A.img ? P.pic({ img: A.img }, "", "") : `<div class="dropzone">${P.icon("plus")}<b>${tx("اختر صورة من المكتبة أو ارفع صورة", "Choose from the library or upload")}</b><span class="small">JPG, PNG · ${tx("حتى 10 ميجا", "up to 10 MB")}</span></div>`}
        <div class="thumb-pick">${imgs.map(k => `<button type="button" data-img="${k}" aria-pressed="${A.img === k}" aria-label="${P.esc(P.L(P.D.images[k].alt))}"><img src="assets/img/${P.D.images[k].file}" alt="" loading="lazy"></button>`).join("")}</div>
        ${A.showErr && !A.img ? `<span class="err" role="alert">⚠ ${tx("اختر صورة رئيسية.", "Choose a featured image.")}</span>` : ""}</div>
      ${A.img ? field({ id: "f-cap", label: tx("التعليق", "Caption"), opt: true, control: `<input class="input" id="f-cap" data-k="caption" value="${P.esc(A.caption)}" dir="auto">` }) +
        field({ id: "f-credit", label: tx("المصدر أو صاحب الحقوق", "Credit / rights holder"), req: true, err: !filled(A.credit) && tx("الصور لازم يكون لها مصدر.", "Images need a credit."), control: `<input class="input" id="f-credit" data-k="credit" value="${P.esc(A.credit)}" dir="auto">` }) : ""}
    </div></details>
    <details class="fcard"><summary>${tx("جاهزية للإجابة (AEO/GEO)", "Answer readiness (AEO/GEO)")}<span class="badge pill">${readiness()}</span></summary><div class="fbody">
      <p class="small muted">${tx("ما يمنع النشر، بس يساعد جوجل والذكاء الاصطناعي يستشهدوا فيك: عنوان واضح، نقاط، مصادر برابط، وسوم، ملف، ووصف ميتا.", "Never blocks publishing. Helps Google and AI cite you: clear headline, points, linked sources, tags, file and meta description.")}</p></div></details>
    <details class="fcard"><summary>${tx("الترجمة", "Translation")}</summary><div class="fbody"><p class="small muted">${tx("ما فيه نسخة إنجليزي بعد. الرابط نفسه بيستخدم للنسختين.", "No English version yet. Both versions share the same URL slug.")}</p><button type="button" class="btn sm">${P.icon("plus")} ${tx("أضف نسخة إنجليزي", "Add English version")}</button></div></details>`;
}
function readiness() {
  const r = [A.title.length > 25, A.points.filter(filled).length >= 2, A.sources.some(s => /^https?:\/\//.test(s.u)), A.tags.length > 0, !!A.file, A.meta.length >= 120, A.slug.length > 3];
  return `${r.filter(Boolean).length} / ${r.length}`;
}
function seoPane() {
  const url = `https://example.com/${A.lang}/articles/${A.slug || "…"}`;
  const meta = A.meta || A.sub || A.points.filter(filled).join(" · ");
  return `<section class="fcard"><div class="fhead">${tx("الرابط ومحركات البحث", "URL and search")}</div><div class="fbody">
    ${field({ id: "f-slug", label: tx("الرابط بالإنجليزي (slug)", "English URL (slug)"), req: true, count: counter(A.slug.length, 4, 70),
      hint: tx("حروف إنجليزية صغيرة وأرقام وشرطات. نفس الرابط للعربي والإنجليزي.", "Lowercase Latin letters, digits and hyphens. Shared by Arabic and English."),
      err: (A.slug.length < 4 && tx("اكتب رابط إنجليزي قصير يوصف المقال.", "Write a short English slug that describes the article.")) || (A.slug === "media-law-what-changes" && tx("الرابط مستخدم. جرّب media-law-what-changes-2", "Slug taken. Try media-law-what-changes-2")),
      control: `<input class="input ltr" id="f-slug" data-k="slug" dir="ltr" value="${P.esc(A.slug)}" placeholder="kuwait-media-law-explained"><div class="slug-preview">${P.esc(url)}</div>` })}
    ${A.slug === "media-law-what-changes" && !A.showErr ? `<span class="err">⚠ ${tx("الرابط مستخدم. جرّب media-law-what-changes-2", "Slug taken. Try media-law-what-changes-2")}</span>` : ""}
    ${field({ id: "f-meta", label: tx("وصف ميتا", "Meta description"), opt: true, count: counter(A.meta.length, 120, 160), hint: tx("لو تركته فاضي نستخدم العنوان الفرعي أو النقاط.", "If empty we use the subheadline or the points."),
      control: `<textarea class="input" id="f-meta" data-k="meta" rows="3" dir="auto">${P.esc(A.meta)}</textarea>` })}
    <div class="stack" style="gap:6px"><span class="small muted" style="font-weight:700">${tx("معاينة جوجل", "Google preview")}</span>
      <div class="panel" style="padding:12px;gap:2px"><span class="small" style="color:var(--ok)" dir="ltr">example.com › ${A.lang} › articles › ${P.esc(A.slug || "…")}</span><b style="color:#1a0dab">${P.esc(A.title)}</b><span class="small muted">${P.esc(meta.slice(0, 160))}</span></div></div>
    <div class="stack" style="gap:6px"><span class="small muted" style="font-weight:700">${tx("معاينة الواتساب", "WhatsApp preview")}</span>
      <div class="wa-preview"><div class="card">${A.img ? P.pic({ img: A.img }, "", "border-radius:0") : ""}<b>${P.esc(A.title)}</b><span>${P.esc(meta.slice(0, 90))}</span></div><span dir="ltr">${P.esc(url)}</span></div></div>
  </div></section>`;
}
const wide = () => matchMedia("(min-width:1100px)").matches;
let lastWide = null;
function wordCount() { return String(A.body ?? "يمثّل القانون الجديد أول إطار موحّد").trim().split(/\s+/).filter(Boolean).length; }

P.page({
  kind: "admin", page: "admin-editor", title: () => P.t("newArticle"),
  render() {
    const c = checks(), missing = c.filter(x => !x.ok).length;
    return `<div class="form-actions">
        <a class="btn sm ghost back" href="admin-articles.html">${P.icon("arrow", "flip")} ${P.t("articles")}</a>
        <span class="save-state"><i></i>${A.saved}</span>
        <button type="button" class="btn sm" id="preview">${P.icon("eye")} <span class="hide-sm">${tx("معاينة", "Preview")}</span></button>
        <button type="button" class="btn sm" id="draft">${tx("حفظ", "Save")}</button>
        <button type="button" class="btn sm primary" id="publish">${P.can("publish") ? tx("نشر", "Publish") : tx("أرسل للمراجعة", "Submit for review")}${missing ? ` <span class="pill" style="background:rgba(255,255,255,.25);color:inherit;padding:0 7px">${missing}</span>` : ""}</button></div>
      <div class="seg ed-tabs" role="tablist">${[["write", tx("الكتابة", "Write")], ["settings", tx("الإعدادات", "Settings")], ["seo", "SEO"]].map(([k, l]) => `<button role="tab" data-tab-btn="${k}" aria-pressed="${A.tab === k}">${l}${k === "settings" && missing ? ` <span class="pill warn" style="padding:0 6px">${missing}</span>` : ""}</button>`).join("")}</div>
      <div class="ed-grid">
        <div class="ed-pane" data-hidden="${A.tab !== "write"}">${writePane()}${wide() ? seoPane() : ""}</div>
        <div class="ed-pane ed-side" data-hidden="${A.tab === "write"}">${wide() ? settingsPane() : A.tab === "seo" ? seoPane() : settingsPane()}</div>
      </div>`;
  },
  after() {
    lastWide = wide(); window.onresize = () => { if (wide() !== lastWide) P.rerender(); };
    const rr = () => { const ae = document.activeElement, id = ae && ae.id, pos = ae && ae.selectionStart; P.rerender();
      if (id) { const n = document.getElementById(id); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { } } } };
    const autosave = () => { A.saved = tx("جاري الحفظ…", "Saving…"); clearTimeout(window._sv); window._sv = setTimeout(() => { A.saved = tx("محفوظ قبل ثوانٍ", "Saved a few seconds ago"); const s = document.querySelector(".save-state"); if (s) s.innerHTML = `<i></i>${A.saved}`; }, 900); };
    document.querySelectorAll("[data-k]").forEach(el => el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => { A[el.dataset.k] = el.dataset.k === "slug" ? slugify(el.value) : el.value; autosave(); rr(); }));
    document.querySelectorAll("[data-point]").forEach(el => el.oninput = () => { A.points[+el.dataset.point] = el.value; autosave(); rr(); });
    document.querySelectorAll("[data-rm-point]").forEach(b => b.onclick = () => { A.points.splice(+b.dataset.rmPoint, 1); rr(); });
    document.querySelector("[data-add-point]")?.addEventListener("click", () => { A.points.push(""); P.rerender(); document.getElementById("f-p" + (A.points.length - 1))?.focus(); });
    document.querySelectorAll("[data-src]").forEach(el => el.oninput = () => { A.sources[+el.dataset.src][el.dataset.f] = el.value; autosave(); rr(); });
    document.querySelectorAll("[data-rm-src]").forEach(b => b.onclick = () => { A.sources.splice(+b.dataset.rmSrc, 1); rr(); });
    document.querySelector("[data-add-src]")?.addEventListener("click", () => { A.sources.push({ d: "", u: "" }); P.rerender(); document.getElementById("f-s" + (A.sources.length - 1))?.focus(); });
    document.querySelectorAll("[data-chip]").forEach(b => b.onclick = () => { A[b.dataset.chip] = b.dataset.v; rr(); });
    document.querySelectorAll("[data-img]").forEach(b => b.onclick = () => { A.img = b.dataset.img; if (!A.credit) A.credit = P.D.images[A.img].author + " · Wikimedia Commons"; rr(); });
    document.querySelectorAll("[data-rm-tag]").forEach(b => b.onclick = () => { A.tags.splice(+b.dataset.rmTag, 1); rr(); });
    const tg = document.getElementById("f-tag"); if (tg) tg.onkeydown = e => { if (e.key === "Enter" && tg.value.trim()) { e.preventDefault(); A.tags.push(tg.value.trim()); P.rerender(); document.getElementById("f-tag").focus(); } };
    document.getElementById("f-spons").onchange = e => { A.sponsored = e.target.checked; rr(); };
    const body = document.getElementById("f-body"); body.oninput = () => { A.body = body.innerText; document.getElementById("wc").textContent = `${P.num(wordCount())} ${tx("كلمة", "words")}`; autosave(); };
    document.querySelectorAll("[data-block]").forEach(el => el.oninput = () => { A.blocks[+el.dataset.block].v = el.value; autosave(); });
    document.querySelectorAll("[data-rm-block]").forEach(b => b.onclick = () => { A.blocks.splice(+b.dataset.rmBlock, 1); P.rerender(); });
    document.querySelector("[data-add-block]").onclick = () => { const m = P.modal(`<div class="row" style="justify-content:space-between"><h2>${tx("أضف بلوك", "Add a block")}</h2><button class="icon-btn" data-close aria-label="${P.t("close")}">${P.icon("x")}</button></div>
      <div class="menu-list">${Object.entries(BLOCKS).map(([k, [ic, l, d]]) => `<button type="button" data-blk="${k}"><span class="ic">${ic}</span><span><b>${l()}</b><small>${d()}</small></span></button>`).join("")}</div>`);
      m.querySelectorAll("[data-blk]").forEach(b => b.onclick = () => { A.blocks.push({ k: b.dataset.blk, v: "" }); m.remove(); P.rerender(); document.querySelector(`[data-block="${A.blocks.length - 1}"]`)?.focus(); }); };
    document.querySelectorAll("[data-tab-btn]").forEach(b => b.onclick = () => { A.tab = b.dataset.tabBtn; P.rerender(); window.scrollTo(0, 0); });
    document.querySelectorAll("[data-goto]").forEach(b => b.onclick = () => goTo(b.dataset.goto, b.dataset.tab));
    document.getElementById("draft").onclick = () => P.toast(tx("انحفظت المسودة", "Draft saved"));
    document.getElementById("preview").onclick = previewModal;
    document.getElementById("publish").onclick = () => { const miss = checks().filter(x => !x.ok);
      if (miss.length) { A.showErr = true; P.rerender(); P.toast(tx(`ناقص ${miss.length} قبل النشر`, `${miss.length} missing before publishing`)); goTo(miss[0].id, miss[0].tab); return; }
      if (!P.can("publish")) { P.toast(tx("انرسل للمراجعة · المحررين وصلهم تنبيه", "Submitted for review · editors notified")); return; }
      publishFlow(); };
  }
});
function goTo(id, tab) {
  if (matchMedia("(max-width:1099px)").matches && A.tab !== tab) { A.tab = tab; P.rerender(); }
  const el = document.getElementById(id); if (!el) return;
  el.closest("details")?.setAttribute("open", "");
  el.scrollIntoView({ block: "center" }); el.focus({ preventScroll: true });
}
function previewModal() {
  P.modal(`<div class="row" style="justify-content:space-between"><h2>${tx("معاينة", "Preview")}</h2><button class="icon-btn" data-close aria-label="${P.t("close")}">${P.icon("x")}</button></div>
    <div class="phone-frame panel">${A.img ? P.pic({ img: A.img }, "", "") : ""}<span class="label opinion">${P.typeName(A.type)}</span><h2>${P.esc(A.title)}</h2>
    <div class="blk what" style="margin:0"><h2>${P.t("what")}</h2><ul>${A.points.filter(filled).map(x => `<li>${P.esc(x)}</li>`).join("")}</ul></div></div>
    <p class="small muted">${tx("رابط معاينة سري صالح 24 ساعة:", "Secret preview link, valid 24 hours:")}</p><div class="slug-preview">https://example.com/preview/8f3a…c21</div>`);
}
function publishFlow() {
  const qs = [[tx("هل فيه تصريح منسوب لسمو الأمير؟", "Does it attribute a statement to His Highness the Amir?"), "yes"], [tx("هل فيه مراسلات رسمية قبل إعلانها؟", "Official communications before release?"), "yes"], [tx("المعلومة من مصدرين أو مصدر رسمي؟", "Two sources or an official source?"), "no"], [tx("ممكن يُفهم كتحريض طائفي أو قبلي؟", "Could it read as sectarian or tribal incitement?"), "yes"], [tx("فيه اتهام لشخص بالاسم؟", "Accuses a named person?"), "yes"], [tx("محتوى ممول؟", "Sponsored?"), ""]];
  const m = P.modal(`<h2>${tx("قائمة الفحص قبل النشر", "Pre-publish checklist")}</h2><p class="small muted">${tx("جاوب على كل سؤال.", "Answer every question.")}</p>
    ${qs.map(([q], i) => `<fieldset class="field" style="border:0;padding:0;margin:0"><legend style="font-weight:600;font-size:.9rem;margin-bottom:6px">${i + 1}. ${q}</legend><div class="seg"><button type="button" data-q="${i}" data-v="yes">${tx("أيوه", "Yes")}</button><button type="button" data-q="${i}" data-v="no">${tx("لا", "No")}</button></div></fieldset>`).join("")}
    <div id="warn" class="blk correction" hidden style="margin:0"><b>${tx("انتبه", "Careful")}</b><span>${tx("جاوبت بإجابة حساسة. متأكد تبي تنشر؟", "One answer needs care. Publish anyway?")}</span></div>
    <div class="row"><button class="btn primary" id="go" disabled>${A.when === "later" ? tx("جدولة", "Schedule") : tx("نشر", "Publish")}</button><button class="btn" data-close>${P.t("close")}</button></div>`);
  const ans = {};
  m.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { ans[b.dataset.q] = b.dataset.v; m.querySelectorAll(`[data-q="${b.dataset.q}"]`).forEach(x => x.setAttribute("aria-pressed", x === b));
    const risky = qs.some(([, r], i) => r && ans[i] === r); m.querySelector("#warn").hidden = !risky;
    m.querySelector("#go").disabled = Object.keys(ans).length < qs.length; m.querySelector("#go").textContent = risky ? tx("أأكد النشر", "Confirm publish") : (A.when === "later" ? tx("جدولة", "Schedule") : tx("نشر", "Publish")); });
  m.querySelector("#go").onclick = () => { m.remove(); success(); };
}
function success() {
  const url = `https://example.com/${A.lang}/articles/${A.slug}`;
  const wa = `*${A.title}*\n\n${A.points.filter(filled).map(x => "• " + x).join("\n")}\n\n${url}?utm_source=whatsapp&utm_medium=channel&utm_campaign=${A.slug}`;
  const m = P.modal(`<div class="row"><span class="pill ok">✓ ${A.when === "later" ? tx("انجدول", "Scheduled") : tx("انتشر", "Published")}</span></div><h2>${tx("وزّع المقال", "Distribute it")}</h2>
    <div class="row" style="align-items:flex-start;gap:16px"><div class="card9"><span class="pill" style="background:rgba(255,255,255,.2);color:#fff;align-self:flex-start">${P.L(P.file(A.file)?.name) || ""}</span><span class="q">${P.esc(A.points.find(filled) || A.title)}</span><span class="by">${P.L(P.D.journalist.name)} · example.com</span></div>
      <div class="stack" style="flex:1;min-width:200px"><button class="btn sm">${tx("نزّل البطاقة 9:16", "Download 9:16 card")}</button><button class="btn sm">${tx("نزّل البطاقة الأفقية", "Download landscape card")}</button><span class="small muted">${tx("لسناب والحالة وإنستجرام", "For Snapchat, Status and Instagram")}</span></div></div>
    <div class="field"><label>${tx("نص قناة الواتساب", "WhatsApp channel text")}</label><div class="copy-box" dir="auto">${P.esc(wa)}</div><button class="btn primary sm" id="cp" style="justify-self:start">${P.t("copy")}</button></div>
    <button class="btn" data-close>${P.t("close")}</button>`);
  m.querySelector("#cp").onclick = () => { navigator.clipboard?.writeText(wa).catch(() => { }); P.toast(P.t("copied")); };
}
