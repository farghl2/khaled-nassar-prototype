/* Search (F-R08) with Arabic normalisation */
let term = "";
const norm = s => String(s).toLowerCase().replace(/[ً-ْ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/(^|\s)ال/g, "$1");
P.page({
  kind: "public", page: "search", title: () => P.t("search"),
  render() {
    const q = norm(term.trim());
    const res = q.length < 2 ? null : P.D.articles.filter(P.inLang).filter(a => norm([P.L(a.title), P.L(a.sub), ...(P.L(a.what) || []), ...(P.L(a.tags) || [])].join(" ")).includes(q));
    return `<div class="wrap read stack" style="gap:18px">
      <h1>${P.t("search")}</h1>
      <form class="search-box" id="sf" role="search"><input class="input" id="q" type="search" placeholder="${P.t("searchPh")}" value="${P.esc(term)}" autocomplete="off"><button class="btn primary">${P.icon("search")}</button></form>
      <div class="chips">${["الإعلام", "الاسكان", "قطار", "media", "housing"].filter(x => P.lang === "ar" ? /[؀-ۿ]/.test(x) : !/[؀-ۿ]/.test(x)).map(x => `<button class="chip" data-q="${x}">${x}</button>`).join("")}</div>
      ${res === null ? `<p class="muted">${P.lang === "ar" ? "جرّب «الاعلام» بدون همزة، البحث يفهمها." : "Try “housing” or “media”."}</p>` :
        res.length ? `<p class="muted small">${P.t("results", res.length)}</p><div class="card-list">${res.map(a => `<a class="a-row" href="article.html#${a.slug}"><div>${P.typeLabel(a)}<h3>${P.esc(P.L(a.title))}</h3><div class="meta">${P.fmtDate(a.date)}</div></div>${P.pic(a, "", "")}</a>`).join("")}</div>` :
        `<div class="empty stack"><b>${P.t("nothing")}</b><span>${P.t("tryFiles")}</span><div class="chips" style="justify-content:center">${P.D.files.map(f => `<a class="chip" style="display:inline-flex;align-items:center;text-decoration:none" href="file.html#${f.slug}">${P.esc(P.L(f.name))}</a>`).join("")}</div></div>`}
    </div>`;
  },
  after() {
    const i = document.getElementById("q");
    document.getElementById("sf").onsubmit = e => { e.preventDefault(); term = i.value; P.rerender(); document.getElementById("q").focus(); };
    document.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { term = b.dataset.q; P.rerender(); });
  }
});
