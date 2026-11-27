/* Analytics overview (F-J16): toolbar, summary, KPIs, traffic with publish markers, sources, audience, heatmap, top content, funnel */
const S = { range: 28, compare: "prev", lang: "all" };
const ar = () => P.lang === "ar";
const tx = (a, e) => ar() ? a : e;

function toolbar() {
  const ranges = [[7, tx("7 أيام", "7 days")], [28, tx("28 يوم", "28 days")], [90, tx("90 يوم", "90 days")], [365, tx("12 شهر", "12 months")]];
  return `<div class="toolbar" role="group">
    <div class="seg">${ranges.map(([v, l]) => `<button data-range="${v}" aria-pressed="${S.range === v}">${l}</button>`).join("")}</div>
    <select class="input" style="width:auto;min-height:38px" id="cmp" aria-label="compare">
      <option value="prev" ${S.compare === "prev" ? "selected" : ""}>${tx("مقارنة بالفترة السابقة", "vs previous period")}</option>
      <option value="year" ${S.compare === "year" ? "selected" : ""}>${tx("مقارنة بنفس الفترة السنة الماضية", "vs same period last year")}</option></select>
    <div class="seg">${[["all", tx("كل اللغات", "All")], ["ar", "عربي"], ["en", "English"]].map(([v, l]) => `<button data-lang="${v}" aria-pressed="${S.lang === v}">${l}</button>`).join("")}</div>
    <span class="pill ok" style="margin-inline-start:auto">● GA4 ${tx("متصل", "connected")} · ${tx("آخر مزامنة 10:40", "synced 10:40")}</span>
  </div>`;
}

function data() {
  const n = Math.min(S.range, 90), k = S.lang === "all" ? 1 : S.lang === "ar" ? .78 : .22, scale = S.range / 28;
  const users = P.series(n, 2600 * k, 900 * k, 11 + S.range, .25);
  const views = users.map(v => Math.round(v * 1.9));
  const prev = P.series(n, 2200 * k, 800 * k, 99 + S.range, .1);
  const sum = a => a.reduce((x, y) => x + y, 0);
  return { n, k, scale, users, views, prev, U: sum(users), V: sum(views), PU: sum(prev) };
}

P.page({
  kind: "admin", page: "admin", title: () => P.t("overview"),
  render() {
    const d = data(); const up = (d.U - d.PU) / d.PU * 100;
    const kpis = [
      [tx("المستخدمون", "Users"), P.num(d.U), up, "k1"],
      [tx("المشاهدات", "Views"), P.num(d.V), up + 3.1, "k2"],
      [tx("متوسط وقت التفاعل", "Avg engagement"), "2:48", 6.4, "k3"],
      [tx("قرّاء يرجعون أسبوعيًا", "Weekly returning users"), P.num(Math.round(4100 * d.k)), 12.8, "k4", true],
      [tx("متابعو قناة الواتساب", "WhatsApp followers"), P.num(Math.round(18450 * d.k)), 4.2, "k5"],
      [tx("مقالات منشورة", "Articles published"), P.num(Math.round(34 * d.scale)), -5.0, "k6"]
    ];
    const sources = [[tx("واتساب", "WhatsApp"), 31], [tx("بحث جوجل", "Google Search"), 19], ["Snapchat", 14], ["Instagram", 11], ["X", 9], [tx("مباشر", "Direct"), 7], [tx("مساعدات الذكاء الاصطناعي", "AI assistants"), 4], ["Google News / Discover", 3], [tx("أخرى", "Other"), 2]];
    const top = [...P.D.articles].sort((a, b) => b.views - a.views).slice(0, 6);
    const maxV = top[0].views;
    return `${toolbar()}
      <div class="summary-line">${tx(`المشاهدات ${up >= 0 ? "زادت" : "نقصت"} ${Math.abs(up).toFixed(0)}% مقارنة بالفترة السابقة، وأغلب الزيادة من الواتساب.`, `Views are ${up >= 0 ? "up" : "down"} ${Math.abs(up).toFixed(0)}% vs the previous period, mostly from WhatsApp.`)}</div>
      <div class="kpis">${kpis.map(([k, v, dlt, id, main]) => `<div class="kpi ${main ? "main" : ""}"><span class="k">${k}${main ? " ★" : ""}</span><span class="v">${v}</span><span class="d ${dlt >= 0 ? "up" : "down"}">${dlt >= 0 ? "▲" : "▼"} ${P.pct(dlt)}</span><div style="height:34px"><canvas id="${id}"></canvas></div></div>`).join("")}</div>
      <div class="charts two">
        <section class="panel"><div class="panel-head"><h2>${tx("الزيارات مع النشر", "Traffic with publishing")}</h2>
          <div class="legend"><span><i style="background:var(--brand)"></i>${tx("المستخدمون", "Users")}</span><span><i style="background:var(--line)"></i>${tx("الفترة السابقة", "Previous")}</span><span><i style="background:var(--sand);border-radius:50%"></i>${tx("مقال منشور", "Article published")}</span><span><i style="background:var(--alert);border-radius:50%"></i>${tx("عاجل", "Breaking")}</span></div></div>
          <div class="chart-box tall"><canvas id="traffic"></canvas></div>
          <div class="src-note"><span>GA4</span><span>${tx("اضغط على نقطة النشر لتشوف المقال", "Tap a publish marker to see the article")}</span><a href="#" data-csv>CSV ↓</a></div></section>
        <section class="panel"><div class="panel-head"><h2>${tx("مصادر الزيارات", "Traffic sources")}</h2><a class="small" href="admin-ai.html">${tx("تفاصيل الذكاء الاصطناعي", "AI details")}</a></div>
          <div class="chart-box tall"><canvas id="sources"></canvas></div><div class="src-note"><span>GA4</span><a href="#" data-csv>CSV ↓</a></div></section>
      </div>
      <div class="charts half">
        <section class="panel"><div class="panel-head"><h2>${tx("العربي مقابل الإنجليزي", "Arabic vs English")}</h2></div><div class="chart-box short"><canvas id="langs"></canvas></div></section>
        <section class="panel"><div class="panel-head"><h2>${tx("الأجهزة", "Devices")}</h2></div><div class="chart-box short"><canvas id="devices"></canvas></div></section>
      </div>
      <section class="panel"><div class="panel-head"><h2>${tx("متى يقرأ جمهورك؟ (بتوقيت الكويت)", "When your audience reads (Kuwait time)")}</h2><span class="pill">${tx("ساعة × يوم", "hour × day")}</span></div>
        <div style="overflow-x:auto">${heatmap()}</div>
        <p class="small muted">${tx("الذروة: الأحد إلى الأربعاء بين 9 و11 مساءً.", "Peak: Sunday to Wednesday, 9–11 pm.")}</p></section>
      <div class="charts two">
        <section class="panel"><div class="panel-head"><h2>${tx("أفضل المقالات", "Top articles")}</h2><a class="small" href="admin-articles.html">${P.t("articles")}</a></div>
          <div class="table-wrap" style="border:0"><table class="data"><thead><tr><th>${tx("العنوان", "Headline")}</th><th class="num">${tx("مشاهدات", "Views")}</th><th class="num">${tx("قرأ 75%", "Read 75%")}</th><th class="num">${tx("مشاركات", "Shares")}</th></tr></thead>
          <tbody>${top.map((a, i) => `<tr><td class="title"><a href="admin-report.html#${a.slug}" style="text-decoration:none">${P.esc(P.L(a.title) || a.title.ar)}</a></td><td class="num"><div class="bar-cell" style="justify-content:flex-end"><i style="width:${Math.round(a.views / maxV * 60)}px"></i>${P.num(a.views)}</div></td><td class="num">${38 + (i * 7) % 25}%</td><td class="num">${P.num(Math.round(a.views / 22))}</td></tr>`).join("")}</tbody></table></div></section>
        <section class="panel"><div class="panel-head"><h2>${tx("تحويلات القرّاء", "Reader actions")}</h2></div>
          <div class="chart-box"><canvas id="funnel"></canvas></div>
          <ul class="check-list small"><li>${tx("ضغطات اشتراك الواتساب", "WhatsApp join clicks")}: <b class="num">${P.num(Math.round(1240 * d.k))}</b></li><li>${tx("ضغطات المشاركة", "Share clicks")}: <b class="num">${P.num(Math.round(3880 * d.k))}</b></li></ul></section>
      </div>
      <p class="src-note"><span>● GA4</span><span>● Search Console</span><span>● ${tx("قاعدة بيانات المنصة", "Platform database")}</span><span>● ${tx("إدخال يدوي: متابعو الواتساب", "Manual: WhatsApp followers")}</span><span>${P.t("sample")}</span></p>`;
  },
  after() {
    C.destroyAll(); const d = data(), c = C.colors();
    ["k1", "k2", "k3", "k4", "k5", "k6"].forEach((id, i) => C.spark(id, P.series(20, 100, 40, 5 + i, i === 5 ? -.1 : .3), i === 3 ? c.brand : c.muted));
    const days = C.days(d.n);
    const pubIdx = [3, 6, 9, 13, 16, 20, 23, 26].filter(i => i < d.n), brkIdx = [d.n - 1];
    const marker = (idx, col) => ({ type: "scatter", label: "", data: idx.map(i => ({ x: C.dayLabel(days[i]), y: d.users[i] })), backgroundColor: col, pointRadius: 5, pointHoverRadius: 8 });
    const tr = C.make("traffic", "line", { labels: days.map(C.dayLabel), datasets: [
      { label: tx("المستخدمون", "Users"), data: d.users, borderColor: c.brand, backgroundColor: c.brand + "18", fill: true, tension: .3, pointRadius: 0, borderWidth: 2 },
      { label: tx("الفترة السابقة", "Previous"), data: d.prev, borderColor: c.line, borderDash: [4, 4], pointRadius: 0, borderWidth: 1.5 },
      marker(pubIdx, c.sand), marker(brkIdx, c.alert)] }, { plugins: { legend: { display: false } } });
    if (tr) tr.options.onClick = (e, els) => { const el = els.find(x => x.datasetIndex >= 2); if (el) { const a = P.D.articles[el.index % P.D.articles.length]; P.toast(`${P.L(a.title) || a.title.ar} · ${P.num(a.views)}`); } };
    const src = [31, 19, 14, 11, 9, 7, 4, 3, 2];
    C.make("sources", "bar", { labels: [tx("واتساب", "WhatsApp"), tx("بحث جوجل", "Google"), "Snapchat", "Instagram", "X", tx("مباشر", "Direct"), tx("ذكاء اصطناعي", "AI assistants"), "News/Discover", tx("أخرى", "Other")],
      datasets: [{ label: "%", data: src, backgroundColor: src.map((_, i) => i === 6 ? c.sand : c.brand), borderRadius: 4 }] },
      { indexAxis: "y", plugins: { legend: { display: false } }, scales: { x: { grid: { color: c.line }, ticks: { color: c.muted, callback: v => v + "%" } }, y: { grid: { display: false }, ticks: { color: c.muted, font: { size: 11 } } } } });
    const donut = (id, labels, vals) => C.make(id, "doughnut", { labels, datasets: [{ data: vals, backgroundColor: c.series, borderWidth: 0 }] }, { cutout: "62%", scales: {}, plugins: { legend: { position: "right", rtl: P.lang === "ar", labels: { color: c.muted, boxWidth: 10 } } } });
    donut("langs", ["عربي", "English"], [78, 22]);
    donut("devices", [tx("موبايل", "Phone"), tx("ديسكتوب", "Desktop"), tx("تابلت", "Tablet")], [84, 13, 3]);
    C.make("funnel", "bar", { labels: [tx("شاف المقال", "Viewed"), tx("قرأ 75%", "Read 75%"), tx("شارك أو اشترك", "Shared or joined")], datasets: [{ data: [100, 46, 9], backgroundColor: [c.brand, c.brand + "AA", c.sand], borderRadius: 6 }] },
      { plugins: { legend: { display: false } }, scales: { y: { ticks: { callback: v => v + "%", color: c.muted }, grid: { color: c.line } }, x: { grid: { display: false }, ticks: { color: c.muted } } } });
    document.querySelectorAll("[data-range]").forEach(b => b.onclick = () => { S.range = +b.dataset.range; P.rerender(); });
    document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => { S.lang = b.dataset.lang; P.rerender(); });
    document.getElementById("cmp").onchange = e => { S.compare = e.target.value; P.rerender(); };
    document.querySelectorAll("[data-csv]").forEach(a => a.onclick = e => { e.preventDefault(); P.toast(tx("تصدير CSV · نموذج", "CSV export · prototype")); });
  }
});

function heatmap() {
  const days = ar() ? ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"] : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const r = P.rng(7); let html = `<div class="heat"><span class="lbl"></span>${Array.from({ length: 24 }, (_, h) => `<span class="lbl" style="justify-content:center">${h % 3 === 0 ? h : ""}</span>`).join("")}`;
  days.forEach((dn, di) => {
    html += `<span class="lbl">${dn}</span>`;
    for (let h = 0; h < 24; h++) {
      const curve = Math.max(0, Math.sin((h - 5) / 24 * Math.PI * 2 - .9)) * .6 + (h >= 20 && h <= 23 ? .4 : 0) + (h >= 7 && h <= 9 ? .25 : 0);
      const v = Math.min(1, curve * (di < 4 ? 1 : .75) + r() * .12);
      html += `<div title="${dn} ${h}:00" style="background:color-mix(in srgb,var(--brand) ${Math.round(8 + v * 88)}%,transparent)"></div>`;
    }
  });
  return html + "</div>";
}
