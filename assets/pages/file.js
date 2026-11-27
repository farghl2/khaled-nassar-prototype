/* Story file page (F-R06): where things stand, key questions, timeline, all articles, follow */
function currentFile() { return P.file(location.hash.slice(1)) || P.D.files[0]; }
P.page({
  kind: "public", page: "files", title: () => P.L(currentFile().name),
  render() {
    const f = currentFile(); const L = P.L;
    const arts = P.D.articles.filter(a => a.file === f.slug && P.inLang(a));
    const following = P.store.get("follow-" + f.slug, "") === "1";
    return `<div class="wrap read stack" style="gap:22px">
      <header class="stack"><span class="label">${P.t("files")}</span><h1 style="font-size:clamp(1.6rem,5vw,2.3rem)">${P.esc(L(f.name))}</h1>
        ${P.pic(f, "wide", "")}
        <div class="row"><button class="btn ${following ? "" : "primary"}" id="follow" aria-pressed="${following}">${following ? P.icon("check") + P.t("following") : P.t("follow")}</button>
        <button class="btn" id="ask">${P.t("ask")}</button><span class="muted small">${P.t("updates", f.updates)}</span></div></header>
      <section class="blk what" style="margin:0"><h2>${P.t("where")}</h2><p style="font-size:1.1rem;font-weight:600">${P.esc(L(f.now))}</p><span class="small muted">${P.t("lastUpdate")}: ${P.fmtDate(f.updated)}</span></section>
      ${f.questions.length ? `<section class="stack"><h2 style="font-size:1.2rem">${P.t("keyQ")}</h2>
        ${f.questions.map((q, i) => `<details class="q" ${i === 0 ? "open" : ""}><summary>${P.esc(L(q.q))}</summary><div class="ans"><p>${P.esc(L(q.a))}</p>
        <a class="small" href="article.html#${q.art}" style="color:var(--brand);font-weight:600">${P.lang === "ar" ? "المصدر: المقال الكامل" : "Source: full article"}</a></div></details>`).join("")}</section>` : ""}
      <section class="stack"><h2 style="font-size:1.2rem">${P.t("timeline")}</h2>
        <div class="timeline">${f.timeline.map(e => `<div class="tl-item ${e.key ? "key" : ""}"><time>${P.fmtDate(e.d)}</time>${e.art ? `<a href="article.html#${e.art}">${P.esc(L(e.t))}</a>` : `<span>${P.esc(L(e.t))}</span>`}</div>`).join("")}</div></section>
      <section class="stack"><h2 style="font-size:1.2rem">${P.t("allInFile")}</h2>
        <div class="card-list">${arts.map(a => `<a class="a-row" href="article.html#${a.slug}"><div>${P.typeLabel({ ...a, file: null })}<h3>${P.esc(L(a.title))}</h3><div class="meta">${P.fmtDate(a.date)}</div></div>${P.pic(a, "", "")}</a>`).join("") || `<p class="empty">—</p>`}</div></section>
    </div>`;
  },
  after() {
    const f = currentFile();
    document.getElementById("follow").addEventListener("click", () => { const on = P.store.get("follow-" + f.slug, "") === "1"; P.store.set("follow-" + f.slug, on ? "" : "1"); P.rerender(); if (!on) P.toast(P.lang === "ar" ? "بتشوف تحديثات الملف في «من آخر مرة جيت»" : "File updates will show in “Since your last visit”"); });
    document.getElementById("ask").addEventListener("click", () => { const m = P.modal(`<h2>${P.t("ask")}</h2><textarea class="input" id="q"></textarea><div class="row"><button class="btn primary" id="s">${P.lang === "ar" ? "أرسل" : "Send"}</button><button class="btn" data-close>${P.t("close")}</button></div>`); m.querySelector("#s").onclick = () => { m.remove(); P.toast(P.t("gotQ")); }; });
  }
});
