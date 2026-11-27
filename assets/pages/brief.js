/* Daily brief (F-R05) */
P.page({
  kind: "public", page: "brief", title: () => P.t("todayBrief"),
  render() {
    const b = P.D.brief;
    const archive = ["2026-11-26", "2026-11-25", "2026-11-24", "2026-11-23"];
    return `<div class="wrap read stack" style="gap:20px">
      <header class="stack"><span class="label">${P.t("brief")} · ${P.fmtDate(b.date)}</span><h1 style="font-size:clamp(1.6rem,5vw,2.2rem)">${P.t("todayBrief")}</h1>
        <p class="muted">${P.lang === "ar" ? "أهم اللي صار اليوم في 3 دقايق، مع رأيي." : "The most important things today in 3 minutes, with my take."}</p>
        <div class="audio"><button class="play" aria-label="${P.t("listen")}">${P.icon("play")}</button><span class="wave"><i></i></span><span class="small num">${b.audio}</span></div></header>
      ${b.items.map((it, i) => { const a = P.article(it.art); return `<section class="panel" style="gap:10px">
        <span class="label">${i + 1} / ${b.items.length}</span>
        <div><b style="color:var(--brand)">${P.t("what")}</b><p style="font-size:1.1rem;font-weight:700;font-family:var(--display)">${P.esc(P.L(it.what))}</p></div>
        <div><b>${P.t("why")}</b><p>${P.esc(P.L(it.why))}</p></div>
        ${it.take ? `<div class="blk take" style="margin:0;padding:10px 14px"><b style="color:var(--sand)">${P.t("take")}</b><p>${P.esc(P.L(it.take))}</p></div>` : ""}
        ${a && P.inLang(a) ? `<a class="btn sm" href="article.html#${a.slug}" style="justify-self:start">${P.lang === "ar" ? "كمّل القراءة" : "Keep reading"} ${P.icon("arrow", "flip")}</a>` : ""}
      </section>`; }).join("")}
      <div class="wa-cta"><h3>${P.t("waTitle")}</h3><p>${P.t("waText")}</p><a class="btn" href="#">${P.icon("wa")} ${P.t("waBtn")}</a></div>
      <section class="stack"><h2 style="font-size:1.1rem">${P.lang === "ar" ? "موجزات سابقة" : "Previous briefs"}</h2>
        <div class="card-list">${archive.map(d => `<a class="a-row" style="grid-template-columns:1fr auto" href="#"><div><h3>${P.t("brief")} · ${P.fmtDate(d)}</h3></div><span class="muted">${P.icon("arrow", "flip")}</span></a>`).join("")}</div></section>
    </div>`;
  },
  after() { document.querySelectorAll(".audio .play").forEach(b => b.addEventListener("click", () => { const w = b.parentElement.querySelector(".wave i"); const on = w.style.width !== "70%"; w.style.width = on ? "70%" : "0"; b.innerHTML = P.icon(on ? "pause" : "play"); })); }
});
