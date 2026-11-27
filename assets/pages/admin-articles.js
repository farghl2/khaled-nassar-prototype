/* Articles list (A-ART-10): filters, search, sort, status, missing translation */
const tx = (a, e) => P.lang === "ar" ? a : e;
const F = { q: "", status: "all", missing: false, sort: "date" };
const status = a => a.slug === "oil-budget-analysis" ? "scheduled" : a.slug === "digital-diwaniya" ? "draft" : "published";
P.page({
  kind: "admin", page: "admin-articles", title: () => P.t("articles"),
  render() {
    const st = { published: [tx("منشور", "Published"), "ok"], scheduled: [tx("مجدول", "Scheduled"), "brand"], draft: [tx("مسودة", "Draft"), ""] };
    let list = P.D.articles.filter(a => (F.status === "all" || status(a) === F.status) && (!F.missing || !a.en) && (P.L(a.title) || a.title.ar).toLowerCase().includes(F.q.toLowerCase()));
    list.sort((a, b) => F.sort === "views" ? b.views - a.views : b.date.localeCompare(a.date));
    return `<div class="toolbar">
        <input class="input" id="q" type="search" placeholder="${tx("دوّر بالعنوان…", "Search by headline…")}" value="${P.esc(F.q)}" style="flex:1 1 220px;width:auto">
        <div class="seg">${[["all", tx("الكل", "All")], ["published", tx("منشور", "Published")], ["scheduled", tx("مجدول", "Scheduled")], ["draft", tx("مسودة", "Draft")]].map(([k, l]) => `<button data-st="${k}" aria-pressed="${F.status === k}">${l}</button>`).join("")}</div>
        <button class="chip" id="miss" aria-pressed="${F.missing}">${tx("ناقص ترجمة", "Missing translation")}</button>
        <a class="btn primary sm" href="admin-editor.html">${P.icon("plus")} ${P.t("newArticle")}</a></div>
      <div class="table-wrap"><table class="data"><thead><tr><th>${tx("العنوان", "Headline")}</th><th>${tx("اللغة", "Language")}</th><th>${tx("الحالة", "Status")}</th><th data-sort="date">${tx("التاريخ", "Date")} ${F.sort === "date" ? "▼" : ""}</th><th class="num" data-sort="views">${tx("مشاهدات 7 أيام", "Views 7d")} ${F.sort === "views" ? "▼" : ""}</th><th></th></tr></thead>
      <tbody>${list.map(a => `<tr><td class="title">${P.typeLabel(a)}<br>${P.esc(P.L(a.title) || a.title.ar)}</td>
        <td>${a.en ? "AR · EN" : `AR <span class="pill warn">EN —</span>`}</td><td><span class="pill ${st[status(a)][1]}">${st[status(a)][0]}</span></td>
        <td class="num">${P.fmtDate(a.date)}</td><td class="num">${P.num(Math.round(a.views / 4))}</td>
        <td><div class="row" style="flex-wrap:nowrap"><a class="btn sm" href="admin-editor.html">${tx("تعديل", "Edit")}</a><a class="btn sm ghost" href="admin-report.html#${a.slug}">${P.icon("chart")}</a></div></td></tr>`).join("") || `<tr><td colspan="6"><div class="empty">${tx("ما فيه مقالات بهالفلتر", "No articles match these filters")}</div></td></tr>`}</tbody></table></div>`;
  },
  after() {
    const q = document.getElementById("q"); q.oninput = () => { F.q = q.value; P.rerender(); const n = document.getElementById("q"); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
    document.querySelectorAll("[data-st]").forEach(b => b.onclick = () => { F.status = b.dataset.st; P.rerender(); });
    document.getElementById("miss").onclick = () => { F.missing = !F.missing; P.rerender(); };
    document.querySelectorAll("[data-sort]").forEach(th => th.onclick = () => { F.sort = th.dataset.sort; P.rerender(); });
  }
});
