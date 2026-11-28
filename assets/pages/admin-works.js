/* Proofreading works and reviews (F-J27, F-J28, A-WORK-01..03, A-FORM-01) */
const tx = (a, e) => P.lang === "ar" ? a : e;
const W = window.WORKS;
const S = { tab: "works", sel: null, form: null, err: false, confirmDel: false };
W.items.forEach(w => { if (w.visible === undefined) w.visible = true; });
W.reviews.forEach((r, i) => { if (r.visible === undefined) { r.visible = true; r.consent = true; } r.id = r.id || "r" + i; });
const blankWork = () => ({ id: "", hue: 210, year: 2026, lang: "ar", pages: "", kinds: [], featured: false, visible: true, link: "",
  title: { ar: "", en: "" }, author: { ar: "", en: "" }, publisher: { ar: "", en: "" }, genre: { ar: "كتاب", en: "Book" }, note: { ar: "", en: "" } });
const blankReview = () => ({ id: "", work: "", date: "2026-11-28", name: { ar: "", en: "" }, role: { ar: "", en: "" }, q: { ar: "", en: "" }, consent: false, visible: false });
const filled = s => String(s || "").trim().length > 0;
const L = o => o[P.lang] || o.ar || o.en || "";

function fld(id, label, control, { req, opt, err, hint, count } = {}) {
  const e = S.err && err;
  return `<div class="field ${e ? "has-err" : ""}"><div class="lab"><label for="${id}" class="${req ? "req" : ""}">${label}${opt ? ` <span class="opt">${tx("(اختياري)", "(optional)")}</span>` : ""}</label>${count || ""}</div>${control}${e ? `<span class="err" role="alert">⚠ ${err}</span>` : hint ? `<span class="hint">${hint}</span>` : ""}</div>`;
}
function workForm() {
  const f = S.form, isNew = !f.id;
  return `<div class="stack">
    <div class="row" style="justify-content:space-between"><h2 style="font-size:1.1rem">${isNew ? tx("عمل جديد", "New work") : tx("تعديل العمل", "Edit work")}</h2><button class="btn sm ghost" data-cancel>${tx("إلغاء", "Cancel")}</button></div>
    <section class="fcard"><div class="fhead">${tx("١. الكتاب", "1. The book")}</div><div class="fbody">
      ${fld("w-title", tx("العنوان", "Title"), `<input class="input" id="w-title" data-w="title" value="${P.esc(L(f.title))}" dir="auto">`, { req: true, err: !filled(L(f.title)) && tx("اكتب عنوان الكتاب.", "Enter the book title.") })}
      ${fld("w-author", tx("المؤلف", "Author"), `<input class="input" id="w-author" data-w="author" value="${P.esc(L(f.author))}" dir="auto">`, { req: true, err: !filled(L(f.author)) && tx("اكتب اسم المؤلف.", "Enter the author.") })}
      ${fld("w-pub", tx("الناشر", "Publisher"), `<input class="input" id="w-pub" data-w="publisher" value="${P.esc(L(f.publisher))}" dir="auto">`, { opt: true })}
      <div class="grid-2" style="gap:12px">
        ${fld("w-year", tx("سنة النشر", "Year"), `<input class="input" id="w-year" data-wf="year" inputmode="numeric" value="${f.year}">`, { req: true, err: !(+f.year > 1900 && +f.year < 2100) && tx("سنة غير صحيحة.", "Not a valid year.") })}
        ${fld("w-pages", tx("عدد الصفحات", "Pages"), `<input class="input" id="w-pages" data-wf="pages" inputmode="numeric" value="${f.pages || ""}">`, { opt: true })}</div>
      ${fld("w-lang", tx("لغة الكتاب", "Language"), `<div class="chips pick">${[["ar", "عربي"], ["en", "English"]].map(([v, l]) => `<button type="button" class="chip" data-wl="${v}" aria-pressed="${f.lang === v}">${l}</button>`).join("")}</div>`)}
    </div></section>
    <section class="fcard"><div class="fhead">${tx("٢. شغلي على الكتاب", "2. My work on it")}</div><div class="fbody">
      ${fld("w-kinds", tx("نوع الشغل", "Kind of work"), `<div class="chips pick" id="w-kinds" tabindex="-1">${Object.keys(W.kinds).map(k => `<button type="button" class="chip" data-wk="${k}" aria-pressed="${f.kinds.includes(k)}">${WU.kind(k)}</button>`).join("")}</div>`, { req: true, hint: tx("تقدر تختار أكثر من نوع.", "You can pick more than one."), err: !f.kinds.length && tx("اختر نوع واحد على الأقل.", "Pick at least one.") })}
      ${fld("w-note", tx("وش سويت بالضبط؟", "What exactly did you do?"), `<textarea class="input" id="w-note" data-w="note" rows="2" dir="auto">${P.esc(L(f.note))}</textarea>`, { opt: true, count: `<span class="counter">${L(f.note).length} / 160</span>` })}
    </div></section>
    <section class="fcard"><div class="fhead">${tx("٣. الغلاف", "3. Cover")}</div><div class="fbody">
      <div class="row" style="align-items:flex-start;gap:16px"><div class="cover-preview">${WU.cover({ ...f, title: { ar: L(f.title) || tx("عنوان الكتاب", "Book title"), en: L(f.title) || "Book title" }, author: { ar: L(f.author) || tx("المؤلف", "Author"), en: L(f.author) || "Author" } })}</div>
        <div class="stack" style="flex:1;min-width:180px"><div class="dropzone" role="button" tabindex="0">${P.icon("plus")}<b>${tx("ارفع صورة الغلاف", "Upload the cover")}</b><span class="small">${tx("أو اترك الغلاف المولّد", "or keep the generated cover")}</span></div>
          <div class="field"><span class="lab"><label>${tx("لون الغلاف المولّد", "Generated cover colour")}</label></span><div class="chips pick">${[210, 140, 32, 260, 10, 300].map(h => `<button type="button" class="chip" data-hue="${h}" aria-pressed="${f.hue === h}" style="background:hsl(${h} 45% 38%);color:#fff;border-color:transparent;min-width:44px" aria-label="${h}">${f.hue === h ? "✓" : ""}</button>`).join("")}</div></div></div></div>
    </div></section>
    <section class="fcard"><div class="fhead">${tx("٤. الرابط والعرض", "4. Link and display")}</div><div class="fbody">
      ${fld("w-link", tx("رابط الكتاب", "Book link"), `<input class="input ltr" id="w-link" data-wf="link" dir="ltr" placeholder="https://" value="${P.esc(f.link || "")}">`, { opt: true, hint: tx("وين ينباع أو صفحة الكتاب عند الناشر.", "Where it's sold, or the publisher's page."), err: filled(f.link) && !/^https?:\/\//.test(f.link) && tx("الرابط لازم يبدأ بـ https://", "The link must start with https://") })}
      <label class="row"><input type="checkbox" data-wb="visible" ${f.visible ? "checked" : ""}> ${tx("يظهر في الموقع", "Visible on the site")}</label>
      <label class="row"><input type="checkbox" data-wb="featured" ${f.featured ? "checked" : ""}> ${tx("مميّز (يظهر في صفحة عن الصحفي)", "Featured (shown on the About page)")}</label>
    </div></section>
    ${!isNew ? (S.confirmDel ? `<div class="blk correction" style="margin:0"><b>${tx("متأكد تحذف هذا العمل؟", "Delete this work?")}</b><span>${W.reviews.some(r => r.work === f.id) ? tx("فيه آراء مرتبطة فيه، بتظل بس بدون رابط للكتاب.", "Linked reviews stay but lose their book link.") : tx("ما تقدر ترجعه بعدين.", "This can't be undone.")}</span><div class="row"><button class="btn sm danger" data-del-yes>${tx("احذف", "Delete")}</button><button class="btn sm" data-del-no>${tx("لا", "No")}</button></div></div>`
      : `<button class="btn sm ghost" data-del style="color:var(--alert);justify-self:start">${tx("حذف العمل", "Delete work")}</button>`) : ""}
    <div class="form-actions"><span class="save-state"><i></i>${tx("المسودة محفوظة", "Draft kept")}</span><button class="btn sm" data-cancel>${tx("إلغاء", "Cancel")}</button><button class="btn sm primary" data-save-work>${tx("احفظ العمل", "Save work")}</button></div>
  </div>`;
}
function reviewForm() {
  const f = S.form, isNew = !f.id;
  return `<div class="stack">
    <div class="row" style="justify-content:space-between"><h2 style="font-size:1.1rem">${isNew ? tx("رأي جديد", "New review") : tx("تعديل الرأي", "Edit review")}</h2><button class="btn sm ghost" data-cancel>${tx("إلغاء", "Cancel")}</button></div>
    <section class="fcard"><div class="fhead">${tx("صاحب الرأي", "Who said it")}</div><div class="fbody">
      ${fld("r-name", tx("الاسم", "Name"), `<input class="input" id="r-name" data-r="name" value="${P.esc(L(f.name))}" dir="auto">`, { req: true, err: !filled(L(f.name)) && tx("اكتب الاسم.", "Enter the name.") })}
      ${fld("r-role", tx("الصفة", "Role"), `<input class="input" id="r-role" data-r="role" value="${P.esc(L(f.role))}" dir="auto" placeholder="${tx("روائي، ناشر، باحث…", "Novelist, publisher, researcher…")}">`, { opt: true })}
      ${fld("r-work", tx("الكتاب المرتبط", "Related book"), `<select class="input" id="r-work" data-rf="work"><option value="">${tx("بدون", "None")}</option>${W.items.map(w => `<option value="${w.id}" ${w.id === f.work ? "selected" : ""}>${P.esc(L(w.title))}</option>`).join("")}</select>`, { opt: true })}
    </div></section>
    <section class="fcard"><div class="fhead">${tx("الرأي", "The review")}</div><div class="fbody">
      ${fld("r-q", tx("النص", "Quote"), `<textarea class="input" id="r-q" data-r="q" rows="4" dir="auto">${P.esc(L(f.q))}</textarea>`, { req: true, count: `<span class="counter ${L(f.q).length > 280 ? "warn" : ""}">${L(f.q).length} / 280</span>`, err: !filled(L(f.q)) && tx("اكتب نص الرأي.", "Enter the quote.") })}
      ${fld("r-date", tx("التاريخ", "Date"), `<input class="input" id="r-date" data-rf="date" type="date" value="${f.date}">`)}
    </div></section>
    <section class="fcard"><div class="fhead">${tx("الموافقة والعرض", "Permission and display")}</div><div class="fbody">
      <div class="field ${S.err && f.visible && !f.consent ? "has-err" : ""}"><label class="row" style="align-items:flex-start"><input type="checkbox" id="r-consent" data-rb="consent" ${f.consent ? "checked" : ""}> <span>${tx("عندي موافقة صاحب الرأي على نشر اسمه وكلامه.", "I have this person's permission to publish their name and words.")}</span></label>
        ${S.err && f.visible && !f.consent ? `<span class="err" role="alert">⚠ ${tx("ما ينفع يظهر بدون موافقة. تقدر تحفظه مخفي.", "It can't be visible without permission. You can save it hidden.")}</span>` : ""}</div>
      ${fld("r-vis", tx("العرض", "Display"), `<div class="chips pick">${[[true, tx("ظاهر", "Visible")], [false, tx("مخفي", "Hidden")]].map(([v, l]) => `<button type="button" class="chip" data-rv="${v}" aria-pressed="${f.visible === v}" ${v && !f.consent ? 'title="needs permission"' : ""}>${l}</button>`).join("")}</div>`)}
    </div></section>
    <div class="form-actions"><button class="btn sm" data-cancel>${tx("إلغاء", "Cancel")}</button><button class="btn sm primary" data-save-review>${tx("احفظ الرأي", "Save review")}</button></div>
  </div>`;
}

P.page({
  kind: "admin", page: "admin-works", title: () => tx("أعمال التدقيق والآراء", "Proofreading works & reviews"),
  render() {
    const tabs = `<div class="seg" role="tablist">${[["works", tx(`الأعمال (${W.items.length})`, `Works (${W.items.length})`)], ["reviews", tx(`الآراء (${W.reviews.length})`, `Reviews (${W.reviews.length})`)]].map(([k, l]) => `<button role="tab" data-tab="${k}" aria-pressed="${S.tab === k}">${l}</button>`).join("")}</div>`;
    const list = S.tab === "works"
      ? `<div class="row" style="justify-content:space-between"><span class="small muted">${tx("رتّب بالأسهم. المميّز يظهر في صفحة عن الصحفي.", "Reorder with the arrows. Featured works show on the About page.")}</span><button class="btn sm primary" data-new-work>${P.icon("plus")} ${tx("أضف عمل", "Add work")}</button></div>
        <div class="stack" style="gap:8px">${W.items.map((w, i) => `<div class="work-row" ${S.form && S.form.id === w.id ? 'aria-current="true"' : ""}>${WU.cover(w)}
          <button style="all:unset;cursor:pointer;display:grid;gap:2px;min-width:0;min-height:44px;align-content:center" data-edit-work="${w.id}"><b style="font-size:.92rem">${P.esc(L(w.title))}</b><span class="small muted">${P.esc(L(w.author))} · ${w.year} · ${w.kinds.map(WU.kind).join("، ")}</span>
            <span class="row" style="gap:4px">${w.featured ? `<span class="pill brand">${tx("مميّز", "Featured")}</span>` : ""}${w.visible ? "" : `<span class="pill">${tx("مخفي", "Hidden")}</span>`}</span></button>
          <span class="row" style="gap:2px;flex-wrap:nowrap"><button class="icon-btn" data-up="${i}" aria-label="up" ${i ? "" : "disabled"}>▲</button><button class="icon-btn" data-down="${i}" aria-label="down" ${i < W.items.length - 1 ? "" : "disabled"}>▼</button></span></div>`).join("")}</div>`
      : `<div class="row" style="justify-content:space-between"><button class="btn sm" data-ask-link>${P.icon("link")} ${tx("اطلب رأي برابط", "Ask for a review by link")} <span class="pill">${tx("مرحلة 2", "Phase 2")}</span></button><button class="btn sm primary" data-new-review>${P.icon("plus")} ${tx("أضف رأي", "Add review")}</button></div>
        <div class="stack" style="gap:8px">${W.reviews.map(r => `<button class="work-row" style="grid-template-columns:1fr auto;text-align:start;cursor:pointer;font:inherit;color:inherit" data-edit-review="${r.id}" ${S.form && S.form.id === r.id ? 'aria-current="true"' : ""}>
          <span class="stack" style="gap:2px;min-width:0"><b style="font-size:.92rem">${P.esc(L(r.name))}</b><span class="small muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">“${P.esc(L(r.q))}”</span></span>
          <span class="pill ${r.visible ? "ok" : ""}">${r.visible ? tx("ظاهر", "Visible") : tx("مخفي", "Hidden")}</span></button>`).join("")}</div>`;
    const formHtml = S.form ? (S.tab === "works" ? workForm() : reviewForm()) : `<div class="empty">${S.tab === "works" ? tx("اختر عمل لتعديله أو أضف عمل جديد.", "Pick a work to edit or add a new one.") : tx("اختر رأي لتعديله أو أضف رأي جديد.", "Pick a review to edit or add a new one.")}</div>`;
    const mobileForm = S.form && matchMedia("(max-width:1099px)").matches;
    return `${tabs}<div class="admin-split">${mobileForm ? "" : `<div class="stack">${list}</div>`}<div class="ed-side">${formHtml}</div></div>`;
  },
  after() {
    const rr = () => { const ae = document.activeElement, id = ae && ae.id, pos = ae && ae.selectionStart; P.rerender(); if (id) { const n = document.getElementById(id); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { } } } };
    const set = (o, k, v) => { o[k] = { ar: v, en: v }; };
    document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { S.tab = b.dataset.tab; S.form = null; S.err = false; P.rerender(); });
    document.querySelector("[data-new-work]")?.addEventListener("click", () => { S.form = blankWork(); S.err = false; S.confirmDel = false; P.rerender(); document.getElementById("w-title")?.focus(); });
    document.querySelector("[data-new-review]")?.addEventListener("click", () => { S.form = blankReview(); S.err = false; P.rerender(); document.getElementById("r-name")?.focus(); });
    document.querySelectorAll("[data-edit-work]").forEach(b => b.onclick = () => { S.form = JSON.parse(JSON.stringify(W.items.find(w => w.id === b.dataset.editWork))); S.err = false; S.confirmDel = false; P.rerender(); scrollTo(0, 0); });
    document.querySelectorAll("[data-edit-review]").forEach(b => b.onclick = () => { S.form = JSON.parse(JSON.stringify(W.reviews.find(r => r.id === b.dataset.editReview))); S.err = false; P.rerender(); scrollTo(0, 0); });
    const move = (i, d) => { const a = W.items; [a[i], a[i + d]] = [a[i + d], a[i]]; P.rerender(); };
    document.querySelectorAll("[data-up]").forEach(b => b.onclick = () => move(+b.dataset.up, -1));
    document.querySelectorAll("[data-down]").forEach(b => b.onclick = () => move(+b.dataset.down, 1));
    document.querySelectorAll("[data-cancel]").forEach(b => b.onclick = () => { S.form = null; S.err = false; P.rerender(); });
    // work form
    document.querySelectorAll("[data-w]").forEach(el => el.oninput = () => { set(S.form, el.dataset.w, el.value); rr(); });
    document.querySelectorAll("[data-wf]").forEach(el => el.oninput = () => { S.form[el.dataset.wf] = el.value; rr(); });
    document.querySelectorAll("[data-wl]").forEach(b => b.onclick = () => { S.form.lang = b.dataset.wl; rr(); });
    document.querySelectorAll("[data-wk]").forEach(b => b.onclick = () => { const k = b.dataset.wk, ks = S.form.kinds; S.form.kinds = ks.includes(k) ? ks.filter(x => x !== k) : [...ks, k]; rr(); });
    document.querySelectorAll("[data-hue]").forEach(b => b.onclick = () => { S.form.hue = +b.dataset.hue; rr(); });
    document.querySelectorAll("[data-wb]").forEach(el => el.onchange = () => { S.form[el.dataset.wb] = el.checked; rr(); });
    document.querySelector("[data-del]")?.addEventListener("click", () => { S.confirmDel = true; P.rerender(); });
    document.querySelector("[data-del-no]")?.addEventListener("click", () => { S.confirmDel = false; P.rerender(); });
    document.querySelector("[data-del-yes]")?.addEventListener("click", () => { const id = S.form.id; W.items.splice(W.items.findIndex(w => w.id === id), 1); W.reviews.forEach(r => { if (r.work === id) r.work = ""; }); S.form = null; P.rerender(); P.toast(tx("انحذف العمل", "Work deleted")); });
    document.querySelector("[data-save-work]")?.addEventListener("click", () => {
      const f = S.form, bad = [!filled(L(f.title)) && "w-title", !filled(L(f.author)) && "w-author", !(+f.year > 1900 && +f.year < 2100) && "w-year", !f.kinds.length && "w-kinds", filled(f.link) && !/^https?:\/\//.test(f.link) && "w-link"].filter(Boolean);
      if (bad.length) { S.err = true; P.rerender(); const el = document.getElementById(bad[0]); el?.scrollIntoView({ block: "center" }); el?.focus({ preventScroll: true }); return; }
      if (!f.id) { f.id = "w" + Date.now(); W.items.unshift(f); } else W.items[W.items.findIndex(w => w.id === f.id)] = f;
      S.form = null; S.err = false; P.rerender(); P.toast(tx("انحفظ العمل · بيظهر في صفحة عن الصحفي", "Work saved · it shows on the About page"));
    });
    // review form
    document.querySelectorAll("[data-r]").forEach(el => el.oninput = () => { set(S.form, el.dataset.r, el.value); rr(); });
    document.querySelectorAll("[data-rf]").forEach(el => el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => { S.form[el.dataset.rf] = el.value; rr(); }));
    document.querySelectorAll("[data-rb]").forEach(el => el.onchange = () => { S.form[el.dataset.rb] = el.checked; if (!el.checked) S.form.visible = false; rr(); });
    document.querySelectorAll("[data-rv]").forEach(b => b.onclick = () => { S.form.visible = b.dataset.rv === "true"; rr(); });
    document.querySelector("[data-save-review]")?.addEventListener("click", () => {
      const f = S.form, bad = [!filled(L(f.name)) && "r-name", !filled(L(f.q)) && "r-q", f.visible && !f.consent && "r-consent"].filter(Boolean);
      if (bad.length) { S.err = true; P.rerender(); const el = document.getElementById(bad[0]); el?.scrollIntoView({ block: "center" }); el?.focus({ preventScroll: true }); return; }
      if (!f.id) { f.id = "r" + Date.now(); W.reviews.unshift(f); } else W.reviews[W.reviews.findIndex(r => r.id === f.id)] = f;
      S.form = null; S.err = false; P.rerender(); P.toast(f.visible ? tx("انحفظ الرأي وبيظهر في الموقع", "Review saved and visible") : tx("انحفظ الرأي مخفي", "Review saved as hidden"));
    });
    document.querySelector("[data-ask-link]")?.addEventListener("click", () => P.modal(`<h2>${tx("اطلب رأي برابط", "Ask for a review by link")}</h2><p class="small">${tx("رابط خاص لكل كتاب، صالح 30 يوم. الرأي يوصل مخفي لين توافق عليه.", "A private link per book, valid 30 days. Reviews arrive hidden until you approve.")}</p>
      <div class="slug-preview">https://example.com/review/salt-memory/7Gk2…</div><div class="row"><button class="btn primary" data-close>${P.t("copy")}</button><button class="btn" data-close>${P.t("close")}</button></div>`));
  }
});
