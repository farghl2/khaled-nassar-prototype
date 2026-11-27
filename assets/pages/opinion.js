/* Opinion & analysis page, doubles as a section page when a section slug is in the hash (R-NAV-01, R-NAV-02) */
let typeFilter = "all";
P.page({
  kind: "public", page: "opinion", title: () => { const s = P.section(location.hash.slice(1)); return s ? P.L(s.name) : P.t("opinionAnalysis"); },
  render() {
    const sec = P.section(location.hash.slice(1));
    let list = P.D.articles.filter(P.inLang).filter(a => sec ? a.section === sec.slug : (a.type === "opinion" || a.type === "analysis"));
    if (sec && typeFilter !== "all") list = list.filter(a => typeFilter === "views" ? (a.type === "opinion" || a.type === "analysis") : a.type === typeFilter);
    return `<div class="wrap stack" style="gap:18px">
      <header class="stack"><span class="label">${sec ? P.t("sections") : P.t("opinion")}</span><h1>${sec ? P.L(sec.name) : P.t("opinionAnalysis")}</h1></header>
      ${sec ? `<div class="chips">${[["all", P.t("all")], ["news", P.typeName("news")], ["views", P.t("opinionAnalysis")], ["explainer", P.typeName("explainer")]].map(([k, l]) => `<button class="chip" aria-pressed="${typeFilter === k}" data-t="${k}">${l}</button>`).join("")}</div>` :
        `<div class="chips">${P.D.sections.map(s => `<a class="chip" style="display:inline-flex;align-items:center;text-decoration:none" href="opinion.html#${s.slug}">${P.L(s.name)}</a>`).join("")}</div>`}
      <div class="grid-3">${list.map(a => `<a class="a-card" href="article.html#${a.slug}">${P.pic(a, "", "")}${P.typeLabel(a)}<h3>${P.esc(P.L(a.title))}</h3><span class="meta">${P.fmtDate(a.date)} · ${P.t("minRead", a.read)}</span></a>`).join("") || `<p class="empty">—</p>`}</div>
    </div>`;
  },
  after() { document.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { typeFilter = b.dataset.t; P.rerender(); }); }
});
