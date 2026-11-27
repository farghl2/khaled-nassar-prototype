/* Article page (F-R01): answer first, labelled blocks, sources, correction, file strip, related, share bar. */
function currentArticle() { return P.article(location.hash.slice(1)) || P.article("media-law-what-changes"); }
P.page({
  kind: "public", page: "article", title: () => P.L(currentArticle().title) || P.t("home"),
  render() {
    const a = currentArticle();
    if (a.long) { location.replace("longread.html"); return ""; }
    if (!P.inLang(a)) {
      return `<div class="wrap read stack" style="padding-block:40px"><div class="since">${P.t("onlyAr")}</div>
        <p class="muted">${P.lang === "en" ? "Switch to Arabic to read it, or browse the latest English articles." : ""}</p>
        <div class="row"><button class="btn primary" data-act="lang">عربي</button><a class="btn" href="home.html">${P.t("home")}</a></div></div>`;
    }
    const f = a.file && P.file(a.file);
    const sec = P.section(a.section);
    const related = P.D.articles.filter(x => x !== a && P.inLang(x) && (x.file === a.file || x.section === a.section)).slice(0, 3);
    const L = (o) => P.L(o);
    return `<div class="wrap"><div class="article-layout">
      <div class="share-bar" aria-label="${P.t("share")}">
        <a class="btn wa" href="#" data-share="wa">${P.icon("wa")}<span>${P.t("whatsapp")}</span></a>
        <a class="btn" href="#" data-share="x" aria-label="X"><b>X</b></a>
        <button class="btn" data-share="copy" aria-label="${P.t("copy")}">${P.icon("link")}</button>
        <button class="btn" data-share="native" aria-label="${P.t("share")}">${P.icon("share")}</button>
      </div>
      <article class="read" style="width:100%">
        <header class="article-head">
          ${f ? `<a class="part-of" href="file.html#${f.slug}">${P.icon("file")}<span>${P.t("partOf")} <b>${P.esc(L(f.name))}</b></span></a>` : ""}
          <div class="row">${P.typeLabel({ ...a, file: null })}<span class="pill">${P.esc(L(sec.name))}</span></div>
          <h1>${P.esc(L(a.title))}</h1>
          ${L(a.sub) ? `<p class="sub">${P.esc(L(a.sub))}</p>` : ""}
          <div class="byline">${P.avatar()}<div><a class="who" href="about.html">${L(P.D.journalist.name)}</a>
            <div class="when">${P.t("published")} ${P.fmtDate(a.date, true)}${a.updated ? ` · ${P.t("updated")} ${P.fmtDate(a.updated, true)}` : ""} · ${P.t("minRead", a.read)}</div></div></div>
          <div class="row" style="justify-content:space-between">
            <div class="audio" style="flex:1;max-width:320px"><button class="play" aria-label="${P.t("listen")}">${P.icon("play")}</button><span class="wave"><i></i></span><span class="small num">4:30</span></div>
            <div class="reader-tools" aria-label="${P.t("textSize")}"><button class="icon-btn" data-size="-1" aria-label="A-"><b style="font-size:.8rem">A−</b></button><button class="icon-btn" data-size="1" aria-label="A+"><b>A+</b></button></div>
          </div>
        </header>
        <section class="blk what"><h2>${P.t("what")}</h2><ul>${(L(a.what) || []).map(x => `<li>${P.esc(x)}</li>`).join("")}</ul></section>
        <figure>${P.pic(a, "", "")}<figcaption>${P.credit(a)}</figcaption></figure>
        <div class="prose" style="margin-top:16px">${(L(a.body) || []).map(p => `<p>${P.esc(p)}</p>`).join("")}</div>
        ${L(a.why) ? `<section class="blk why"><h2>${P.t("why")}</h2><p class="prose" style="font-size:1.05rem">${P.esc(L(a.why))}</p></section>` : ""}
        ${L(a.take) ? `<section class="blk take"><h2>${P.t("take")}</h2><p class="prose" style="font-size:1.05rem">${P.esc(L(a.take))}</p></section>` : ""}
        ${(L(a.sources) || []).length ? `<section class="blk how"><h2>${P.t("how")}</h2><ol>${L(a.sources).map(s => `<li><a href="#">${P.esc(s)}</a></li>`).join("")}</ol></section>` : ""}
        <div class="wa-cta" style="margin-block:20px"><h3>${P.t("waTitle")}</h3><p>${P.t("waText")}</p><a class="btn" href="#">${P.icon("wa")} ${P.t("waBtn")}</a></div>
        <div class="chips" style="margin-block:12px">${(L(a.tags) || []).map(t => `<a class="chip" href="search.html" style="display:inline-flex;align-items:center;text-decoration:none">#${P.esc(t)}</a>`).join("")}</div>
        ${a.correction ? `<section class="blk correction"><h2>${P.t("correction")} · ${P.fmtDate(a.correction.d)}</h2><p>${P.esc(L(a.correction.t))}</p></section>` : ""}
        ${f ? `<section class="block"><div class="section-head"><h2>${P.t("lastInFile")}</h2><a href="file.html#${f.slug}">${P.esc(L(f.name))}</a></div>
          <div class="timeline">${f.timeline.slice(0, 3).map(e => `<div class="tl-item ${e.key ? "key" : ""}"><time>${P.fmtDate(e.d)}</time>${e.art ? `<a href="article.html#${e.art}">${P.esc(L(e.t))}</a>` : P.esc(L(e.t))}</div>`).join("")}</div>
          <button class="btn sm" data-ask style="margin-top:8px">${P.t("ask")}</button></section>` : ""}
        <section class="block"><div class="section-head"><h2>${P.t("related")}</h2></div>
          <div class="card-list">${related.map(x => `<a class="a-row" href="article.html#${x.slug}"><div>${P.typeLabel(x)}<h3>${P.esc(L(x.title))}</h3><div class="meta">${P.fmtDate(x.date)}</div></div>${P.pic(x, "", "")}</a>`).join("")}</div></section>
      </article>
      <aside class="stack" style="align-self:start;position:sticky;top:96px">
        <div class="aside-box"><div class="row">${P.avatar(56)}<div><b>${L(P.D.journalist.name)}</b><p class="small muted">${L(P.D.journalist.title)}</p></div></div><a class="btn sm" href="about.html">${P.t("about")}</a></div>
        <div class="aside-box most-read"><b>${P.t("mostRead")}</b><ol>${[...P.D.articles].filter(P.inLang).sort((x, y) => y.views - x.views).slice(0, 4).map(x => `<li><a href="article.html#${x.slug}" class="small">${P.esc(L(x.title))}</a></li>`).join("")}</ol></div>
      </aside>
    </div></div>`;
  },
  after() {
    const aside = document.querySelector(".article-layout > aside");
    const mq = matchMedia("(min-width:1024px)"); if (aside && !mq.matches) aside.hidden = true;
    document.querySelectorAll("[data-share]").forEach(b => b.addEventListener("click", e => { e.preventDefault();
      const k = b.dataset.share;
      if (k === "copy") { (navigator.clipboard?.writeText(location.href) || Promise.reject()).catch(() => { }); P.toast(P.t("copied")); }
      else P.toast(k === "wa" ? "WhatsApp ↗" : k === "x" ? "X ↗" : P.t("share")); }));
    document.querySelectorAll("[data-size]").forEach(b => b.addEventListener("click", () => {
      const s = Math.min(1.3, Math.max(.9, parseFloat(P.store.get("scale", "1")) + .1 * +b.dataset.size));
      P.store.set("scale", s.toFixed(1)); document.documentElement.style.setProperty("--scale", s.toFixed(1)); }));
    document.querySelectorAll(".audio .play").forEach(b => b.addEventListener("click", () => { const w = b.parentElement.querySelector(".wave i"); const on = w.style.width !== "45%"; w.style.width = on ? "45%" : "0"; b.innerHTML = P.icon(on ? "pause" : "play"); }));
    document.querySelector("[data-ask]")?.addEventListener("click", askModal);
  }
});
function askModal() {
  const m = P.modal(`<h2>${P.t("ask")}</h2><div class="field"><label for="q">${P.lang === "ar" ? "سؤالك" : "Your question"}</label><textarea class="input" id="q" maxlength="400"></textarea></div>
    <label class="row small"><input type="checkbox" id="showname"> ${P.lang === "ar" ? "عادي تنشرون اسمي مع السؤال" : "OK to show my name with the question"}</label>
    <div class="row"><button class="btn primary" id="send">${P.lang === "ar" ? "أرسل" : "Send"}</button><button class="btn" data-close>${P.t("close")}</button></div>`);
  m.querySelector("#send").addEventListener("click", () => { if (!m.querySelector("#q").value.trim()) { m.querySelector("#q").focus(); return; } m.remove(); P.toast(P.t("gotQ")); });
}
