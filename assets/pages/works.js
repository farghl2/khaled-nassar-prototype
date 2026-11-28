/* All proofread works (R-WORK-01) with filters, reviews and request form */
let kindF = "all", langF = "all";
P.page({
  kind: "public", page: "about", title: () => P.lang === "ar" ? "أعمال دقّقتها" : "Works I proofread",
  render() {
    const W = window.WORKS, tx = (a, e) => P.lang === "ar" ? a : e;
    const list = W.items.filter(w => (kindF === "all" || w.kinds.includes(kindF)) && (langF === "all" || w.lang === langF)).sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.year - a.year);
    return `<div class="wrap stack" style="gap:18px">
      <header class="stack"><span class="label">${P.L(P.D.journalist.name)}</span><h1>${tx("أعمال دقّقتها", "Works I proofread")}</h1>
        <p class="muted">${tx("كتب دقّقتها لغويًا أو حرّرتها أو دقّقت معلوماتها.", "Books I proofread, copy-edited or fact-checked.")}</p>
        <div><button class="btn primary" data-request>${tx("اطلب تدقيق كتابك", "Request proofreading")}</button></div></header>
      <div class="stack" style="gap:8px"><div class="chips pick">${[["all", tx("الكل", "All")], ...Object.keys(W.kinds).map(k => [k, WU.kind(k)])].map(([k, l]) => `<button class="chip" data-kf="${k}" aria-pressed="${kindF === k}">${l}</button>`).join("")}</div>
        <div class="chips pick">${[["all", tx("كل اللغات", "All languages")], ["ar", "عربي"], ["en", "English"]].map(([k, l]) => `<button class="chip" data-lf="${k}" aria-pressed="${langF === k}">${l}</button>`).join("")}</div></div>
      <p class="small muted">${tx(`${list.length} عمل`, `${list.length} works`)}</p>
      ${list.length ? `<div class="works-grid">${list.map(WU.card).join("")}</div>` : `<div class="empty">${tx("ما فيه أعمال بهالفلتر", "No works match these filters")}</div>`}
      <p class="press-note">${tx("الكتب هنا أمثلة تجريبية تُستبدل بأعمال الصحفي الحقيقية.", "These books are examples, to be replaced with the journalist's real work.")}</p>
      <section class="stack" style="gap:14px"><h2 style="font-size:1.3rem">${tx("قالوا عنه", "What they say")}</h2>${WU.reviews(W.reviews)}</section>
    </div>`;
  },
  after() {
    document.querySelectorAll("[data-kf]").forEach(b => b.onclick = () => { kindF = b.dataset.kf; P.rerender(); });
    document.querySelectorAll("[data-lf]").forEach(b => b.onclick = () => { langF = b.dataset.lf; P.rerender(); });
    document.querySelectorAll("[data-request]").forEach(b => b.onclick = () => WU.requestModal());
  }
});
