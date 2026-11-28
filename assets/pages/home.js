/* Home page: breaking → since last visit → brief → latest → files → opinion → sections → most read → WhatsApp (R-HOME-01) */
P.page({
  kind: "public", page: "home", title: () => P.t("home"),
  render() {
    const D = P.D;
    const list = D.articles.filter(P.inLang).filter(a => a.type !== "breaking");
    const lead = list.find(a => a.lead) || list[0];
    const rest = list.filter(a => a !== lead);
    const meta = a => `${P.fmtDate(a.date)} · ${P.t("minRead", a.read)}`;
    const row = a => `<a class="a-row" href="article.html#${a.slug}"><div>${P.typeLabel(a)}<h3>${P.esc(P.L(a.title))}</h3><div class="meta">${meta(a)}</div></div>${P.pic(a, "", "")}</a>`;
    const opinion = list.filter(a => a.type === "opinion" || a.type === "analysis");
    const mostRead = [...list].sort((a, b) => b.views - a.views).slice(0, 5);
    const visited = P.store.get("visited", "");
    const show = k => (P.site.home.find(b => b.k === k) || {}).show !== false;
    const blocks = {
      latest: `<section class="block"><div class="section-head"><h2>${P.t("latest")}</h2></div>
        <div class="grid-2"><div class="card-list">${rest.slice(0, 3).map(row).join("")}</div><div class="card-list">${rest.slice(3, 6).map(row).join("")}</div></div>
        <div style="margin-top:12px"><button class="btn" id="more">${P.t("more")}</button></div></section>`,
      ad: P.ad("home"),
      files: `<section class="block"><div class="section-head"><h2>${P.t("activeFiles")}</h2><a href="files.html">${P.t("allFiles")}</a></div>
        <div class="files-strip">${D.files.filter(f => f.active).map(f => `<a class="file-card" href="file.html#${f.slug}">
          ${P.pic(f, "wide", "border-radius:8px")}<h3>${P.esc(P.L(f.name))}</h3>
          <p class="now"><b style="color:var(--brand)">${P.t("where")}</b> ${P.esc(P.L(f.now))}</p>
          <div class="progress-dots">${Array.from({ length: 5 }, (_, i) => `<i class="${i < 3 ? "on" : ""}"></i>`).join("")}</div>
          <span class="muted small">${P.t("updates", f.updates)} · ${P.fmtDate(f.updated)}</span></a>`).join("")}</div></section>`,
      opinion: `<section class="block"><div class="section-head"><h2>${P.t("opinionAnalysis")}</h2><a href="opinion.html">${P.t("opinion")}</a></div>
        <div class="grid-3">${opinion.slice(0, 3).map(a => `<a class="a-card" href="article.html#${a.slug}">${P.pic(a, "", "")}${P.typeLabel(a)}<h3>${P.esc(P.L(a.title))}</h3><span class="meta">${meta(a)}</span></a>`).join("")}</div></section>`,
      longreads: (() => { const L = P.D.articles.find(x => x.long); return L ? `<section class="block"><div class="section-head"><h2>${P.t("longReads")}</h2></div>
        <a class="long-card" href="longread.html">${P.pic(L, "", "")}<div class="body">
          <span class="label" style="color:var(--sand)">${P.typeName(L.type)} · ${P.lang === "ar" ? "الجزء 1 من 3" : "Part 1 of 3"}</span>
          <h3>${P.esc(P.L(L.title))}</h3><p class="muted">${P.esc(P.L(L.sub))}</p>
          <span class="small muted">${P.t("minRead", L.read)} · ${P.lang === "ar" ? "6 فصول · 6 مصادر" : "6 chapters · 6 sources"}</span>
          <span class="btn primary sm" style="justify-self:start">${P.lang === "ar" ? "ابدأ القراءة" : "Start reading"}</span></div></a></section>` : ""; })(),
      press: window.PRESS ? `<section class="block"><div class="section-head"><h2>${P.t("press")}</h2><a href="press.html">${P.lang === "ar" ? "كل العناوين" : "All headlines"}</a></div>
        <p class="press-note" style="margin-bottom:8px">${P.lang === "ar" ? "أخبار حقيقية من مصادرها، مع رابط للأصل." : "Real news from its sources, linked to the original."}</p>
        <div class="grid-2">${window.pressList(window.PRESS.slice(0, 3))}${window.pressList(window.PRESS.slice(3, 6))}</div></section>` : "",
      mostread: `<div class="grid-2 block" style="align-items:start">
        <section class="most-read"><div class="section-head"><h2>${P.t("mostRead")}</h2></div>
          <ol>${mostRead.map(a => `<li><a href="article.html#${a.slug}">${P.esc(P.L(a.title))}</a></li>`).join("")}</ol></section>
        <section class="stack"><div class="wa-cta"><h3>${P.t("waTitle")}</h3><p>${P.t("waText")}</p><a class="btn" href="#">${P.icon("wa")} ${P.t("waBtn")}</a></div>
          <div class="stack"><div class="section-head"><h2>${P.t("sections")}</h2></div>
          <div class="chips">${D.sections.map(s => `<a class="chip" style="display:inline-flex;align-items:center;text-decoration:none" href="opinion.html#${s.slug}">${P.L(s.name)}</a>`).join("")}</div></div></section>
      </div>`
    };
    return `<div class="wrap">
      ${visited ? `<div class="since" style="margin-bottom:16px">${P.icon("eye")}<span><b>${P.t("since")}:</b> ${P.t("sinceText")}</span></div>` : ""}
      <div class="home-top" ${show("brief") ? "" : 'style="grid-template-columns:1fr"'}>
      <a class="lead" href="article.html#${lead.slug}">
          ${P.pic(lead, "wide", "")}
          ${P.typeLabel(lead)}<h2>${P.esc(P.L(lead.title))}</h2><p class="sub">${P.esc(P.L(lead.sub))}</p>
          <span class="muted small">${meta(lead)}</span></a>
        ${show("brief") ? `<section class="brief-card" aria-labelledby="bt">
          <div class="row" style="justify-content:space-between"><h2 id="bt" style="font-size:1.15rem">${P.t("todayBrief")}</h2><span class="pill">${P.fmtDate(D.brief.date)}</span></div>
          ${P.player({ src: "brief", kind: "brief" })}
          <ol>${D.brief.items.map(i => `<li>${P.esc(P.L(i.what))}</li>`).join("")}</ol>
          <a class="btn" href="brief.html">${P.t("brief")} ${P.icon("arrow", "flip")}</a>
        </section>` : ""}
      </div>
      ${P.site.home.filter(b => b.k !== "brief" && b.show && blocks[b.k] !== undefined).map(b => blocks[b.k]).join("\n")}
    </div>`;
  },
  after() {
    P.store.set("visited", "1");
    document.getElementById("more")?.addEventListener("click", e => { e.target.textContent = "…"; setTimeout(() => P.toast(P.lang === "ar" ? "?page=2 · نموذج" : "?page=2 · prototype"), 300); setTimeout(() => e.target.textContent = P.t("more"), 600); });
  }
});
