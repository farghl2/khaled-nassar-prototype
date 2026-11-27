/* Article editor (F-J02): fields, English slug, answer-readiness, checklist, publish → distribute (F-J03) */
const tx = (a, e) => P.lang === "ar" ? a : e;
const A = { lang: "ar", title: "قانون الإعلام الجديد: ماذا يتغير على المنصات الرقمية؟", slug: "", section: "local-politics", type: "analysis", file: "media-law",
  what: "القانون يتطلب ترخيصًا للخدمات الإخبارية المنتظمة\nالمنصات الشخصية للرأي مستثناة", source: "", meta: "", tags: "وزارة الإعلام", sponsored: false };
const slugify = s => s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-");
function checks() {
  return [
    [tx("العنوان يسمّي الموضوع بوضوح", "Headline names the topic plainly"), A.title.length > 25],
    [tx("«شنو صار؟» معبّأ وأول نقطة تجاوب", "“What happened” filled; first point answers"), A.what.trim().length > 10],
    [tx("مصدر واحد على الأقل برابط", "At least one source with a link"), /https?:\/\//.test(A.source)],
    [tx("الأشخاص والجهات موسومة", "People and organisations tagged"), A.tags.trim().length > 0],
    [tx("مرتبط بملف", "Linked to a story file"), !!A.file],
    [tx("وصف ميتا مكتوب", "Meta description written"), A.meta.trim().length > 30],
    [tx("رابط إنجليزي (slug)", "English slug set"), A.slug.length > 3]
  ];
}
P.page({
  kind: "admin", page: "admin-editor", title: () => P.t("newArticle"),
  render() {
    const c = checks(), score = c.filter(x => x[1]).length;
    const opt = (arr, v, label) => arr.map(x => `<option value="${x[0]}" ${x[0] === v ? "selected" : ""}>${x[1]}</option>`).join("");
    return `<div class="row" style="justify-content:space-between"><span class="save-state"><i></i>${tx("محفوظ تلقائيًا قبل ثوانٍ", "Autosaved a few seconds ago")}</span>
        <div class="row"><button class="btn sm" id="preview">${P.icon("eye")} ${tx("معاينة", "Preview")}</button><button class="btn sm">${tx("حفظ كمسودة", "Save draft")}</button><button class="btn sm primary" id="publish">${tx("نشر…", "Publish…")}</button></div></div>
      <div class="editor-layout">
        <div class="editor-canvas">
          <div class="row"><select class="input" id="lang" style="width:auto">${opt([["ar", "عربي"], ["en", "English"]], A.lang)}</select>
            <select class="input" id="type" style="width:auto">${opt(Object.keys(P.D.types).map(k => [k, P.typeName(k)]), A.type)}</select>
            <select class="input" id="section" style="width:auto">${opt(P.D.sections.map(s => [s.slug, P.L(s.name)]), A.section)}</select>
            <select class="input" id="file" style="width:auto"><option value="">${tx("بدون ملف", "No story file")}</option>${opt(P.D.files.map(f => [f.slug, P.L(f.name)]), A.file)}</select></div>
          <input class="title-input" id="title" value="${P.esc(A.title)}" placeholder="${tx("العنوان", "Headline")}" dir="${A.lang === "ar" ? "rtl" : "ltr"}">
          <input class="input" placeholder="${tx("العنوان الفرعي", "Subheadline")}">
          <div class="ph wide" style="--h:172;display:grid;place-items:center"><span class="btn sm" style="position:relative;z-index:1">${tx("اختر صورة من المكتبة", "Choose from media library")}</span></div>
          <div class="blk what" style="margin:0"><h2>${P.t("what")}</h2><textarea class="input" id="what" rows="3">${P.esc(A.what)}</textarea><span class="hint small muted">${tx("نقطة في كل سطر · من 2 إلى 4", "One point per line · 2 to 4")}</span></div>
          <div class="tbar" role="toolbar">${["H2", "B", "I", "• ", "1.", "❝", "🔗", "🖼", "▶", "▦"].map(b => `<button type="button">${b}</button>`).join("")}
            <button type="button" style="color:var(--brand)">+ ${P.t("why")}</button><button type="button" style="color:var(--sand)">+ ${P.t("take")}</button></div>
          <div class="editable prose" contenteditable="true" aria-label="body">${tx("يمثّل القانون الجديد أول إطار موحّد يجمع الصحافة المطبوعة والإعلام المرئي والمسموع والإعلام الإلكتروني…", "The new law is the first single framework covering print, broadcast and electronic media…")}</div>
          <div class="blk how" style="margin:0"><h2>${P.t("how")}</h2><input class="input" id="source" placeholder="${tx("وصف المصدر + الرابط https://…", "Source description + link https://…")}" value="${P.esc(A.source)}"></div>
          <div class="field"><label for="tags">${tx("الوسوم (أشخاص، جهات، أماكن)", "Tags (people, organisations, places)")}</label><input class="input" id="tags" value="${P.esc(A.tags)}"></div>
          <details class="q" open><summary>SEO · ${tx("الرابط والوصف", "URL and description")}</summary><div class="ans stack">
            <div class="field"><label for="slug">${tx("الرابط بالإنجليزي (slug) · إلزامي", "English slug · required")}</label>
              <input class="input ltr" id="slug" value="${P.esc(A.slug)}" placeholder="kuwait-media-law-what-changes" dir="ltr">
              <span class="hint">${tx("حروف إنجليزية صغيرة وأرقام وشرطات بس. نفس الرابط للعربي والإنجليزي.", "Lowercase Latin letters, digits and hyphens only. Shared by Arabic and English.")}</span>
              <div class="slug-preview" id="slugprev">https://example.com/${A.lang}/articles/${A.slug || "…"}</div>
              ${A.slug === "media-law-what-changes" ? `<span class="err">${tx("الرابط مستخدم. جرّب media-law-what-changes-2", "Slug taken. Try media-law-what-changes-2")}</span>` : ""}</div>
            <div class="field"><label for="meta">${tx("وصف ميتا", "Meta description")}</label><textarea class="input" id="meta" rows="2">${P.esc(A.meta)}</textarea></div>
            <div class="panel" style="padding:12px;gap:4px"><span class="small muted">Google</span><b style="color:#1a0dab">${P.esc(A.title)}</b><span class="small" style="color:var(--ok)" dir="ltr">example.com › ${A.lang} › articles › ${A.slug || "…"}</span><span class="small muted">${P.esc(A.meta || "…")}</span></div>
          </div></details>
          <label class="row"><input type="checkbox" id="spons" ${A.sponsored ? "checked" : ""}> ${tx("محتوى برعاية", "Sponsored content")}</label>
        </div>
        <aside class="editor-side stack">
          <section class="panel"><div class="panel-head"><h2>${tx("جاهزية للإجابة (AEO/GEO)", "Answer readiness (AEO/GEO)")}</h2><span class="score num">${score}/${c.length}</span></div>
            <ul class="check-list">${c.map(([l, ok]) => `<li><span class="st ${ok ? "pass" : "fail"}">${ok ? "✓" : "!"}</span>${l}</li>`).join("")}</ul>
            <p class="small muted">${tx("ما يمنع النشر، بس يساعد محركات البحث والذكاء الاصطناعي تستشهد فيك.", "Never blocks publishing. Helps search and AI engines cite you.")}</p></section>
          <section class="panel"><h2>${tx("الترجمة", "Translation")}</h2><p class="small muted">${tx("ما فيه نسخة إنجليزي بعد.", "No English version yet.")}</p><button class="btn sm">${P.icon("plus")} ${tx("أضف نسخة إنجليزي", "Add English version")}</button></section>
        </aside>
      </div>`;
  },
  after() {
    const bind = (id, key, live) => { const el = document.getElementById(id); if (!el) return; el.addEventListener(live ? "input" : "change", () => {
      A[key] = el.type === "checkbox" ? el.checked : key === "slug" ? slugify(el.value) : el.value;
      const pos = el.selectionStart; P.rerender(); const n = document.getElementById(id); if (live && n && n.focus) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { } } }); };
    bind("title", "title", true); bind("what", "what", true); bind("source", "source", true); bind("tags", "tags", true); bind("meta", "meta", true); bind("slug", "slug", true);
    ["lang", "type", "section", "file"].forEach(id => bind(id, id)); bind("spons", "sponsored");
    document.getElementById("preview").onclick = () => P.modal(`<div class="row" style="justify-content:space-between"><h2>${tx("معاينة", "Preview")}</h2><div class="seg"><button aria-pressed="true">${tx("موبايل", "Phone")}</button><button>${tx("ديسكتوب", "Desktop")}</button></div></div>
      <div class="phone-frame panel"><span class="label opinion">${P.typeName(A.type)}</span><h2>${P.esc(A.title)}</h2><div class="blk what" style="margin:0"><h2>${P.t("what")}</h2><ul>${A.what.split("\n").filter(Boolean).map(x => `<li>${P.esc(x)}</li>`).join("")}</ul></div></div>
      <p class="small muted">${tx("رابط معاينة سري صالح 24 ساعة:", "Secret preview link, valid 24 hours:")}</p><div class="slug-preview">https://example.com/preview/8f3a…c21</div><button class="btn" data-close>${P.t("close")}</button>`);
    document.getElementById("publish").onclick = publishFlow;
  }
});
function publishFlow() {
  const missing = []; if (!A.title.trim()) missing.push(tx("العنوان", "Headline")); if (A.slug.length < 3) missing.push(tx("الرابط بالإنجليزي", "English slug"));
  if (missing.length) { P.modal(`<h2>${tx("ناقص قبل النشر", "Missing before publishing")}</h2><ul>${missing.map(m => `<li>${m}</li>`).join("")}</ul><button class="btn primary" data-close>${tx("تمام", "OK")}</button>`); return; }
  const qs = [[tx("هل فيه تصريح منسوب لسمو الأمير؟", "Does it attribute a statement to His Highness the Amir?"), true], [tx("هل فيه مراسلات رسمية قبل إعلانها؟", "Official communications before release?"), true], [tx("المعلومة من مصدرين أو مصدر رسمي؟", "Two sources or an official source?"), false], [tx("ممكن يُفهم كتحريض طائفي أو قبلي؟", "Could it read as sectarian or tribal incitement?"), true], [tx("فيه اتهام لشخص بالاسم؟", "Accuses a named person?"), true], [tx("محتوى ممول؟", "Sponsored?"), false]];
  const m = P.modal(`<h2>${tx("قائمة الفحص قبل النشر", "Pre-publish checklist")}</h2>
    ${qs.map(([q, risky], i) => `<fieldset class="field" style="border:0;padding:0;margin:0"><legend style="font-weight:600;font-size:.9rem">${q}</legend><div class="seg"><button type="button" data-q="${i}" data-v="yes">${tx("أيوه", "Yes")}</button><button type="button" data-q="${i}" data-v="no">${tx("لا", "No")}</button></div></fieldset>`).join("")}
    <div id="warn" class="blk correction" hidden style="margin:0"><b>${tx("انتبه", "Careful")}</b><span>${tx("جاوبت «أيوه» على سؤال حساس. متأكد تبي تنشر؟", "You answered “yes” to a sensitive question. Publish anyway?")}</span></div>
    <div class="row"><select class="input" id="when" style="width:auto"><option value="now">${tx("انشر الحين", "Publish now")}</option><option value="later">${tx("جدولة: الأحد 8:00 م", "Schedule: Sun 8:00 pm")}</option></select>
    <button class="btn primary" id="go" disabled>${tx("نشر", "Publish")}</button><button class="btn" data-close>${P.t("close")}</button></div>`);
  const ans = {};
  m.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { ans[b.dataset.q] = b.dataset.v; m.querySelectorAll(`[data-q="${b.dataset.q}"]`).forEach(x => x.setAttribute("aria-pressed", x === b));
    const risky = qs.some(([, r], i) => (r && ans[i] === "yes") || (!r && i === 2 && ans[i] === "no")); m.querySelector("#warn").hidden = !risky;
    m.querySelector("#go").disabled = Object.keys(ans).length < qs.length; m.querySelector("#go").textContent = risky ? tx("أأكد النشر", "Confirm publish") : tx("نشر", "Publish"); });
  m.querySelector("#go").onclick = () => { m.remove(); success(); };
}
function success() {
  const url = `https://example.com/${A.lang}/articles/${A.slug}`;
  const wa = `*${A.title}*\n\n${A.what.split("\n").filter(Boolean).map(x => "• " + x).join("\n")}\n\n${url}?utm_source=whatsapp&utm_medium=channel&utm_campaign=${A.slug}`;
  const m = P.modal(`<div class="row"><span class="pill ok">✓ ${tx("انتشر", "Published")}</span></div><h2>${tx("وزّع المقال", "Distribute it")}</h2>
    <div class="row" style="align-items:flex-start;gap:16px"><div class="card9"><span class="pill" style="background:rgba(255,255,255,.2);color:#fff;align-self:flex-start">${P.L(P.file(A.file)?.name) || ""}</span><span class="q">${P.esc(A.what.split("\n")[0])}</span><span class="by">${P.L(P.D.journalist.name)} · example.com</span></div>
      <div class="stack" style="flex:1;min-width:200px"><button class="btn sm">${tx("نزّل البطاقة 9:16", "Download 9:16 card")}</button><button class="btn sm">${tx("نزّل البطاقة الأفقية", "Download landscape card")}</button><span class="small muted">${tx("لسناب والحالة وإنستجرام", "For Snapchat, Status and Instagram")}</span></div></div>
    <div class="field"><label>${tx("نص قناة الواتساب", "WhatsApp channel text")}</label><div class="copy-box" dir="auto">${P.esc(wa)}</div><button class="btn primary sm" id="cp" style="justify-self:start">${P.t("copy")}</button></div>
    <button class="btn" data-close>${P.t("close")}</button>`);
  m.querySelector("#cp").onclick = () => { navigator.clipboard?.writeText(wa).catch(() => { }); P.toast(P.t("copied")); };
}
