/* Long read (F-R14, F-R15): in short, contents, progress + time left, resume, chapter links, sources, rich blocks, focus, save, series */
const LR = window.LONGREAD;
const tx = (a, e) => P.lang === "ar" ? a : e;
const POS_KEY = "lr-pos-" + LR.slug;
const words = s => String(s).replace(/\[\[\d+\]\]/g, "").trim().split(/\s+/).filter(Boolean).length;
const wpm = () => P.lang === "ar" ? 170 : 220;
function chapterWords(c) { return c.blocks.reduce((n, b) => n + words(P.L(b.p || b.take || b.quote || {}) || ""), 0); }
function chapterMin(c) { return Math.max(1, Math.round(chapterWords(c) / wpm())); }
function totalMin() { return LR.chapters.reduce((n, c) => n + chapterMin(c), 0); }
const fnText = s => P.esc(s).replace(/\[\[(\d+)\]\]/g, (_, n) => `<button class="fn" data-fn="${n}" aria-label="${tx("المصدر", "Source")} ${n}">${n}</button>`);

function block(b) {
  if (b.p) return `<p>${fnText(P.L(b.p))}</p>`;
  if (b.quote) return `<blockquote class="pull"><q>${P.esc(P.L(b.quote))}</q><cite>— ${P.esc(P.L(b.by))}</cite></blockquote>`;
  if (b.take) return `<section class="blk take"><h2>${P.t("take")}</h2><p>${P.esc(P.L(b.take))}</p></section>`;
  if (b.table) { const t = b.table; return `<figure class="lr-table"><figcaption>${P.esc(P.L(t.caption))}</figcaption><div class="table-wrap"><table class="data"><thead><tr>${P.L(t.head).map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${P.L(t.rows).map(r => `<tr>${r.map((c, i) => `<td class="${i ? "num" : ""}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div></figure>`; }
  if (b.chart) { const c = b.chart, max = Math.max(...c.values); return `<figure class="lr-chart"><h3>${P.esc(P.L(c.title))}</h3>
      ${P.L(c.labels).map((l, i) => `<div class="hbar ${c.values[i] === max ? "hi" : ""}"><span>${l}</span><span class="t"><i style="width:${(c.values[i] / max * 100).toFixed(0)}%"></i><span class="v">${c.values[i]} ${P.L(c.unit)}</span></span></div>`).join("")}
      <figcaption>${P.esc(P.L(c.source))}</figcaption>
      <details><summary class="small" style="cursor:pointer;min-height:44px;display:flex;align-items:center">${tx("اعرض البيانات كجدول", "Show data as a table")}</summary><div class="table-wrap"><table class="data" style="min-width:0"><tbody>${P.L(c.labels).map((l, i) => `<tr><td>${l}</td><td class="num">${c.values[i]}</td></tr>`).join("")}</tbody></table></div></details></figure>`; }
  if (b.doc) { const d = b.doc; return `<div class="doc-card"><span class="ic">PDF</span><div class="stack" style="gap:6px"><b>${P.esc(P.L(d.title))}</b><span class="small muted">${P.fmtDate(d.date)} · ${d.pages} ${tx("صفحات", "pages")}</span><span class="small">${P.esc(P.L(d.note))}</span><button class="btn sm" data-doc style="justify-self:start">${tx("افتح المستند", "Open document")}</button></div></div>`; }
  return "";
}

P.page({
  kind: "public", page: "longread", hashRoute: false, title: () => P.L(LR.title),
  render() {
    const saved = P.store.get("saved-" + LR.slug, "") === "1";
    const total = totalMin();
    const file = P.file(LR.file);
    const toc = `<nav aria-label="${tx("الفصول", "Contents")}"><ol class="toc">${LR.chapters.map((c, i) => `<li><a href="#${c.id}" data-ch="${c.id}"><span class="n">${i + 1}</span><span>${P.esc(P.L(c.title))}</span><span class="m">${chapterMin(c)} ${tx("د", "min")}</span></a></li>`).join("")}<li><a href="#sources" data-ch="sources"><span class="n">·</span><span>${P.t("how")}</span><span class="m"></span></a></li></ol></nav>`;
    return `<div class="lr-progress" aria-hidden="true"><i id="prog"></i></div>
    <div class="lr-bar"><div class="wrap">
      <button class="btn sm lr-toc-btn" id="tocBtn">${P.icon("menu")} ${tx("الفصول", "Contents")}</button>
      <span class="where" id="where">${P.esc(P.L(LR.title))}</span>
      <span class="left num" id="left">${tx(`فاضل لك ${total} دقايق`, `${total} min left`)}</span>
      <button class="icon-btn" id="focusBtn" aria-label="${tx("وضع القراءة", "Focus mode")}">${P.icon("eye")}</button>
    </div></div>
    <div class="wrap">
      <header class="lr-hero read">
        <div class="series-bar" aria-label="${tx("السلسلة", "Series")}">${LR.series.parts.map(pt => pt.status === "published"
          ? `<span class="on">${tx(`الجزء ${pt.n} من ${LR.series.parts.length}`, `Part ${pt.n} of ${LR.series.parts.length}`)}</span>`
          : `<span class="soon">${pt.n} · ${tx("ينزل", "Coming")} ${P.fmtDate(pt.date)}</span>`).join("")}</div>
        ${file ? `<a class="part-of" href="file.html#${file.slug}">${P.icon("file")}<span>${P.t("partOf")} <b>${P.esc(P.L(file.name))}</b></span></a>` : ""}
        <span class="label breaking" style="color:var(--sand)">${P.typeName("investigation")} · ${P.L(LR.series.name)}</span>
        <h1>${P.esc(P.L(LR.title))}</h1>
        <p class="stand">${P.esc(P.L(LR.standfirst))}</p>
        <div class="byline">${P.avatar()}<div><a class="who" href="about.html">${P.L(P.D.journalist.name)}</a>
          <div class="when">${P.t("published")} ${P.fmtDate(LR.date, true)} · ${P.t("updated")} ${P.fmtDate(LR.updated, true)}</div></div></div>
        <div class="lr-meta"><span>${tx(`${total} دقيقة قراءة`, `${total} min read`)}</span><span>${tx(`${LR.chapters.length} فصول`, `${LR.chapters.length} chapters`)}</span><span>${tx(`${LR.sources.length} مصادر`, `${LR.sources.length} sources`)}</span></div>
      </header>
      <figure class="read">${P.pic(LR, "wide", "")}<figcaption>${tx("أرض قبل وصول الخدمات", "Land before services arrive")} · ${P.credit(LR)}</figcaption></figure>
      <div class="read stack" style="margin-top:18px">
        <section class="blk what"><h2>${tx("باختصار", "In short")}</h2><ul>${P.L(LR.inShort).map(x => `<li>${P.esc(x)}</li>`).join("")}</ul></section>
        <div class="row">
          <a class="btn primary" href="#${LR.chapters[0].id}" data-jump="${LR.chapters[0].id}">${tx("ابدأ القراءة", "Start reading")}</a>
          <button class="btn" id="saveBtn" aria-pressed="${saved}">${saved ? "✓ " + tx("محفوظ", "Saved") : tx("احفظه لبعدين", "Save for later")}</button>
        </div>
        <div class="audio audio-ch"><button class="play" aria-label="${P.t("listen")}">${P.icon("play")}</button><span class="wave" style="position:relative"><i></i>${LR.chapters.map((c, i) => i ? `<span class="tick" style="inset-inline-start:${(i / LR.chapters.length * 100).toFixed(0)}%"></span>` : "").join("")}</span><span class="small num">${total}:00</span></div>
      </div>
      <div class="lr-layout" style="margin-top:12px">
        <aside class="lr-aside"><p class="small muted" style="padding:0 10px 6px;font-weight:700">${tx("الفصول", "Contents")}</p>${toc}</aside>
        <article class="read prose" style="width:100%">
          ${LR.chapters.map((c, i) => `<section class="chapter" id="${c.id}" data-index="${i}">
            <header class="chapter-head"><div class="k"><span>${tx(`الفصل ${i + 1}`, `Chapter ${i + 1}`)} · ${chapterMin(c)} ${tx("دقايق", "min")}</span>
              <button class="icon-btn" data-share-ch="${c.id}" aria-label="${tx("شارك هالفصل", "Share this chapter")}">${P.icon("link")}</button></div>
              <h2>${P.esc(P.L(c.title))}</h2></header>
            ${c.blocks.map(block).join("")}</section>`).join("")}
          <section class="chapter lr-sources" id="sources"><header class="chapter-head"><h2>${P.t("how")}</h2></header>
            <ol>${LR.sources.map((s, i) => `<li id="src-${i + 1}">${P.esc(P.L(s))}${s.url ? ` · <a href="${s.url}">${tx("الرابط", "Link")}</a>` : ""}</li>`).join("")}</ol></section>
          <div class="lr-end">
            <div class="next-part"><span class="label">${tx("الجزء الجاي", "Next part")} · ${tx(`الجزء 2 من 3`, `Part 2 of 3`)}</span>
              <h3>${P.esc(P.L(LR.series.parts[1].title))}</h3><span class="muted small">${tx("ينزل", "Coming")} ${P.fmtDate(LR.series.parts[1].date)}</span>
              <button class="btn sm" id="followSeries" style="justify-self:start">${tx("تابع السلسلة", "Follow the series")}</button></div>
            <div class="wa-cta"><h3>${P.t("waTitle")}</h3><p>${P.t("waText")}</p><a class="btn" href="#">${P.icon("wa")} ${P.t("waBtn")}</a></div>
          </div>
        </article>
      </div>
    </div>
    <div class="share-bar" aria-label="${P.t("share")}">
      <a class="btn wa" href="#" data-share="wa">${P.icon("wa")}<span>${P.t("whatsapp")}</span></a>
      <a class="btn" href="#" data-share="x" aria-label="X"><b>X</b></a>
      <button class="btn" data-share="copy" aria-label="${P.t("copy")}">${P.icon("link")}</button>
      <button class="btn" data-share="native" aria-label="${P.t("share")}">${P.icon("share")}</button>
    </div>`;
  },
  after() {
    const chapters = [...document.querySelectorAll(".chapter[data-index]")];
    const article = document.querySelector("article.prose");
    const prog = document.getElementById("prog"), left = document.getElementById("left"), where = document.getElementById("where");
    const mins = LR.chapters.map(chapterMin), total = totalMin();
    let lastSave = 0;
    function onScroll() {
      const r = article.getBoundingClientRect(), h = article.offsetHeight - innerHeight * .6;
      const pct = Math.min(1, Math.max(0, -r.top / Math.max(1, h)));
      prog.style.width = (pct * 100).toFixed(1) + "%";
      let cur = -1; chapters.forEach((c, i) => { if (c.getBoundingClientRect().top < 160) cur = i; });
      const done = cur < 0 ? 0 : mins.slice(0, cur).reduce((a, b) => a + b, 0) + mins[cur] * Math.min(1, Math.max(0, (160 - chapters[cur].getBoundingClientRect().top) / chapters[cur].offsetHeight));
      const remain = Math.max(0, Math.round(total - done));
      left.textContent = remain ? tx(`فاضل لك ${remain} دقايق`, `${remain} min left`) : tx("خلصت ✓", "Finished ✓");
      where.textContent = cur >= 0 ? `${tx("الفصل", "Chapter")} ${cur + 1}: ${P.L(LR.chapters[cur].title)}` : P.L(LR.title);
      document.querySelectorAll(".toc a").forEach(a => { const i = LR.chapters.findIndex(c => c.id === a.dataset.ch); a.setAttribute("aria-current", i === cur ? "true" : "false"); a.classList.toggle("done", i >= 0 && i < cur); });
      if (Date.now() - lastSave > 800 && cur >= 0) { lastSave = Date.now(); if (pct > .97) P.store.set(POS_KEY, ""); else P.store.set(POS_KEY, JSON.stringify({ ch: cur, y: scrollY })); }
    }
    window.onscroll = onScroll; onScroll();

    const jump = id => { const el = document.getElementById(id); if (el) { el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); history.replaceState(null, "", "#" + id); } };
    document.querySelectorAll(".toc a, [data-jump]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); jump(a.dataset.ch || a.dataset.jump); document.querySelector(".modal-back")?.remove(); }));
    document.getElementById("tocBtn").onclick = () => { const m = P.modal(`<div class="row" style="justify-content:space-between"><h2>${tx("الفصول", "Contents")}</h2><button class="icon-btn" data-close aria-label="${P.t("close")}">${P.icon("x")}</button></div>${document.querySelector(".lr-aside nav").outerHTML}`);
      m.querySelectorAll(".toc a").forEach(a => a.addEventListener("click", e => { e.preventDefault(); m.remove(); jump(a.dataset.ch); })); };

    // footnotes
    document.querySelectorAll(".fn").forEach(b => b.onclick = () => { const n = +b.dataset.fn, s = LR.sources[n - 1];
      const m = P.modal(`<span class="label">${tx("المصدر", "Source")} ${n}</span><p style="font-weight:600">${P.esc(P.L(s))}</p>${s.url ? `<a class="btn sm" href="${s.url}">${tx("افتح المصدر", "Open source")}</a>` : `<span class="small muted">${tx("مقابلة، بدون رابط", "Interview, no link")}</span>`}
        <div class="row"><button class="btn sm" id="allSrc">${tx("كل المصادر", "All sources")}</button><button class="btn sm" data-close>${P.t("close")}</button></div>`);
      m.querySelector("#allSrc").onclick = () => { m.remove(); jump("sources"); }; });

    // chapter share
    document.querySelectorAll("[data-share-ch]").forEach(b => b.onclick = () => { const id = b.dataset.shareCh, url = `https://example.com/${P.lang}/articles/${LR.slug}#${id}`;
      const m = P.modal(`<h2>${tx("شارك هالفصل", "Share this chapter")}</h2><div class="slug-preview">${url}</div><div class="row"><a class="btn wa" href="#" style="background:#1F8F55;color:#fff;border-color:#1F8F55">${P.icon("wa")} ${P.t("whatsapp")}</a><button class="btn" id="cpy">${P.t("copy")}</button><button class="btn" data-close>${P.t("close")}</button></div>`);
      m.querySelector("#cpy").onclick = () => { navigator.clipboard?.writeText(url).catch(() => { }); m.remove(); P.toast(P.t("copied")); }; });

    // focus mode
    document.getElementById("focusBtn").onclick = () => { document.body.classList.add("focus"); const x = document.createElement("button"); x.className = "btn sm exit-focus"; x.textContent = tx("اطلع من وضع القراءة", "Exit focus"); x.onclick = () => { document.body.classList.remove("focus"); x.remove(); }; document.body.appendChild(x); };

    // save, series, doc, audio, share
    document.getElementById("saveBtn").onclick = () => { const on = P.store.get("saved-" + LR.slug, "") === "1"; P.store.set("saved-" + LR.slug, on ? "" : "1"); P.toast(on ? tx("انشال من المحفوظات", "Removed from saved") : tx("انحفظ، تقدر تقراه بدون نت", "Saved, available offline")); const y = scrollY; P.rerender(); scrollTo(0, y); };
    document.getElementById("followSeries").onclick = () => P.toast(tx("بتشوف الجزء الجاي في «من آخر مرة جيت»", "You'll see the next part in “Since your last visit”"));
    document.querySelectorAll("[data-doc]").forEach(b => b.onclick = () => P.toast(tx("فتح المستند · نموذج", "Opening document · prototype")));
    document.querySelectorAll(".audio .play").forEach(b => b.onclick = () => { const w = b.parentElement.querySelector(".wave i"); const on = w.style.width !== "22%"; w.style.width = on ? "22%" : "0"; b.innerHTML = P.icon(on ? "pause" : "play"); });
    document.querySelectorAll("[data-share]").forEach(b => b.onclick = e => { e.preventDefault(); P.toast(b.dataset.share === "copy" ? P.t("copied") : b.dataset.share === "wa" ? "WhatsApp ↗" : P.t("share")); });

    // entry: chapter anchor wins, else offer resume
    const anchor = location.hash.slice(1);
    if (anchor && document.getElementById(anchor)) setTimeout(() => document.getElementById(anchor).scrollIntoView(), 50);
    else { let pos = null; try { pos = JSON.parse(P.store.get(POS_KEY, "") || "null"); } catch (e) { }
      if (pos && pos.ch > 0 && !document.querySelector(".resume")) { const r = document.createElement("div"); r.className = "resume"; r.setAttribute("role", "status");
        r.innerHTML = `<span>${tx(`كمّل من وين وقفت: الفصل ${pos.ch + 1}`, `Continue from chapter ${pos.ch + 1}`)}</span><button class="btn sm go">${tx("كمّل", "Continue")}</button><button class="btn sm x" aria-label="${P.t("dismiss")}">${P.icon("x")}</button>`;
        r.querySelector(".go").onclick = () => { r.remove(); jump(LR.chapters[pos.ch].id); }; r.querySelector(".x").onclick = () => r.remove(); document.body.appendChild(r); } }
  }
});
