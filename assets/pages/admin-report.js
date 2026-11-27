/* Single article report (A-STATS-07) */
const tx = (a, e) => P.lang === "ar" ? a : e;
function cur() { return P.article(location.hash.slice(1)) || P.article("media-law-what-changes"); }
P.page({
  kind: "admin", page: "admin-report", title: () => P.t("report"),
  render() {
    const a = cur();
    return `<div class="toolbar"><select class="input" id="pick" style="width:100%;max-width:560px">${P.D.articles.map(x => `<option value="${x.slug}" ${x === a ? "selected" : ""}>${P.esc(P.L(x.title) || x.title.ar)}</option>`).join("")}</select>
        <a class="btn sm" href="article.html#${a.slug}">${P.icon("eye")} ${P.t("viewSite")}</a></div>
      <section class="panel"><div class="row">${P.typeLabel(a)}<span class="pill">${P.fmtDate(a.date, true)}</span>${a.en ? `<span class="pill brand">عربي + English</span>` : `<span class="pill warn">${tx("ناقص ترجمة", "Missing translation")}</span>`}</div>
        <h2 style="font-size:1.3rem">${P.esc(P.L(a.title) || a.title.ar)}</h2></section>
      <div class="kpis">${[[tx("مشاهدات", "Views"), P.num(a.views), 18.2], [tx("مستخدمون", "Users"), P.num(Math.round(a.views * .72)), 15.1], [tx("وقت التفاعل", "Engagement"), "3:12", 14.0], [tx("قرأ 75%", "Read 75%"), "47%", 9.0], [tx("مشاركات", "Shares"), P.num(Math.round(a.views / 21)), 22.4], [tx("اشتراك واتساب", "WhatsApp joins"), P.num(Math.round(a.views / 60)), 6.3]]
        .map(([k, v, d]) => `<div class="kpi"><span class="k">${k}</span><span class="v">${v}</span><span class="d up">▲ ${P.pct(d)} ${tx("عن المتوسط", "vs median")}</span></div>`).join("")}</div>
      ${a.long ? `<section class="panel"><div class="panel-head"><h2>${tx("التسرّب حسب الفصل", "Chapter drop-off")}</h2><span class="pill brand">${tx("قراءة طويلة", "Long read")}</span></div>
        <div class="chart-box tall"><canvas id="chdrop"></canvas></div>
        <div class="kpis" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${[[tx("كمّلوا للآخر", "Finished"), "29%"], [tx("رجعوا كمّلوا من وين وقفوا", "Came back via resume"), P.num(1840)], [tx("أكثر فصل انشارك", "Most-shared chapter"), tx("الفصل 3", "Chapter 3")], [tx("ضغطات المصادر", "Source taps"), P.num(2310)]].map(([k, v]) => `<div class="kpi"><span class="k">${k}</span><span class="v" style="font-size:1.2rem">${v}</span></div>`).join("")}</div>
        <p class="small muted">${tx("أكبر نزول بين الفصل 3 والفصل 4 (البدل). جرّب تقدّم أهم معلومة في الفصل 4 أو تضيف رسم.", "Biggest drop between chapter 3 and 4 (the allowance). Try moving its key finding earlier or adding a chart.")} <a href="admin-longread.html">${tx("افتح المحرر", "Open editor")}</a></p></section>
      <section class="panel"><div class="panel-head"><h2>${tx("القراءات الطويلة مقابل المقالات القصيرة", "Long reads vs shorter pieces")}</h2></div>
        <div class="chart-box"><canvas id="longshort"></canvas></div>
        <div class="chart-box short"><canvas id="days30"></canvas></div></section>` : ""}
      <section class="panel"><div class="panel-head"><h2>${tx("المشاهدات في أول 72 ساعة مقارنة بمتوسط مقالاتك", "Views in the first 72 hours vs your median article")}</h2></div><div class="chart-box tall"><canvas id="hours"></canvas></div></section>
      <div class="charts half">
        <section class="panel"><div class="panel-head"><h2>${tx("عمق القراءة", "Scroll depth")}</h2></div><div class="chart-box"><canvas id="depth"></canvas></div></section>
        <section class="panel"><div class="panel-head"><h2>${tx("المشاركات حسب القناة", "Shares by channel")}</h2></div><div class="chart-box"><canvas id="shares"></canvas></div></section>
        <section class="panel"><div class="panel-head"><h2>${tx("مصادر هذا المقال", "Sources for this article")}</h2></div><div class="chart-box"><canvas id="src"></canvas></div></section>
        <section class="panel"><div class="panel-head"><h2>${tx("العربي مقابل الإنجليزي", "Arabic vs English")}</h2></div>${a.en ? `<div class="chart-box"><canvas id="lang"></canvas></div>` : `<div class="empty">${tx("ما فيه نسخة إنجليزي بعد", "No English version yet")}<br><a class="btn sm" href="admin-editor.html" style="margin-top:10px">${tx("أضف نسخة إنجليزي", "Add English version")}</a></div>`}</section>
      </div>`;
  },
  after() {
    C.destroyAll(); const c = C.colors();
    const h = Array.from({ length: 72 }, (_, i) => i);
    const curve = (peak, seed) => { const r = P.rng(seed); return h.map(i => Math.round(peak * Math.exp(-i / 14) * (1 + .5 * Math.sin(i / 24 * Math.PI * 2 - 2)) + r() * peak * .08)); };
    C.make("hours", "line", { labels: h.map(i => i + "h"), datasets: [
      { label: tx("هذا المقال", "This article"), data: curve(1400, 3), borderColor: c.brand, backgroundColor: c.brand + "18", fill: true, pointRadius: 0, tension: .3 },
      { label: tx("متوسط مقالاتك", "Your median"), data: curve(850, 9), borderColor: c.muted, borderDash: [4, 4], pointRadius: 0, tension: .3 }] });
    C.make("depth", "bar", { labels: ["25%", "50%", "75%", "100%"], datasets: [{ label: tx("نسبة القرّاء", "% of readers"), data: [88, 66, 47, 31], backgroundColor: [c.brand, c.brand + "CC", c.brand + "99", c.brand + "66"], borderRadius: 6 }] },
      { plugins: { legend: { display: false } }, scales: { y: { max: 100, ticks: { callback: v => v + "%", color: c.muted }, grid: { color: c.line } }, x: { grid: { display: false }, ticks: { color: c.muted } } } });
    C.make("shares", "bar", { labels: [tx("واتساب", "WhatsApp"), "X", tx("نسخ الرابط", "Copy link"), tx("قائمة الجهاز", "Share sheet")], datasets: [{ data: [62, 14, 15, 9], backgroundColor: c.series, borderRadius: 6 }] },
      { indexAxis: "y", plugins: { legend: { display: false } }, scales: { x: { ticks: { callback: v => v + "%", color: c.muted }, grid: { color: c.line } }, y: { grid: { display: false }, ticks: { color: c.muted } } } });
    C.make("src", "doughnut", { labels: [tx("واتساب", "WhatsApp"), "Google", "Snapchat", "X", tx("ذكاء اصطناعي", "AI"), tx("أخرى", "Other")], datasets: [{ data: [38, 21, 15, 10, 6, 10], backgroundColor: c.series, borderWidth: 0 }] }, { cutout: "60%", scales: {}, plugins: { legend: { position: "right", labels: { color: c.muted, boxWidth: 10 } } } });
    C.make("lang", "bar", { labels: [tx("مشاهدات", "Views"), tx("قرأ 75%", "Read 75%"), tx("مشاركات", "Shares")], datasets: [{ label: "عربي", data: [82, 49, 85], backgroundColor: c.brand, borderRadius: 4 }, { label: "English", data: [18, 41, 15], backgroundColor: c.sand, borderRadius: 4 }] },
      { scales: { y: { ticks: { callback: v => v + "%", color: c.muted }, grid: { color: c.line } }, x: { grid: { display: false }, ticks: { color: c.muted } } } });
    if (a.long) {
      const L = window.LONGREAD, names = L.chapters.map((ch, i) => `${i + 1}. ${P.L(ch.title).split(":")[0]}`);
      C.make("chdrop", "bar", { labels: names, datasets: [{ type: "line", label: tx("وصلوا للفصل %", "Reached chapter %"), data: [100, 81, 68, 44, 37, 31], borderColor: c.brand, backgroundColor: c.brand + "22", fill: true, tension: .25, pointRadius: 4, yAxisID: "y" },
        { type: "bar", label: tx("دقايق في الفصل", "Minutes in chapter"), data: [2.6, 3.1, 4.2, 1.9, 1.4, 2.2], backgroundColor: c.sand + "AA", borderRadius: 4, yAxisID: "y2" }] },
        { scales: { x: { grid: { display: false }, ticks: { color: c.muted, font: { size: 10 } } }, y: { max: 100, position: P.lang === "ar" ? "right" : "left", ticks: { callback: v => v + "%", color: c.muted }, grid: { color: c.line } }, y2: { position: P.lang === "ar" ? "left" : "right", grid: { display: false }, ticks: { color: c.muted } } } });
      C.make("longshort", "bar", { labels: [tx("وقت التفاعل (د)", "Engagement (min)"), tx("أكملوا %", "Completion %"), tx("مشاركات/1000", "Shares/1,000"), tx("اشتراك واتساب/1000", "WhatsApp/1,000"), tx("زيارات ذكاء اصطناعي/1000", "AI visits/1,000")],
        datasets: [{ label: tx("قراءات طويلة", "Long reads"), data: [9.4, 29, 64, 21, 38], backgroundColor: c.sand, borderRadius: 4 }, { label: tx("مقالات أقصر", "Shorter pieces"), data: [2.1, 52, 31, 9, 11], backgroundColor: c.brand, borderRadius: 4 }] },
        { scales: { x: { grid: { display: false }, ticks: { color: c.muted, font: { size: 10 } } }, y: { grid: { color: c.line }, ticks: { color: c.muted } } } });
      const d30 = Array.from({ length: 30 }, (_, i) => i + 1);
      C.make("days30", "line", { labels: d30.map(d => tx(`يوم ${d}`, `Day ${d}`)), datasets: [
        { label: tx("قراءات طويلة", "Long reads"), data: d30.map(d => Math.round(4200 * Math.exp(-d / 12) + 380)), borderColor: c.sand, pointRadius: 0, tension: .3 },
        { label: tx("مقالات أقصر", "Shorter pieces"), data: d30.map(d => Math.round(5200 * Math.exp(-d / 2.5) + 60)), borderColor: c.brand, pointRadius: 0, tension: .3 }] },
        { plugins: { title: { display: true, text: tx("المشاهدات في أول 30 يوم", "Views over the first 30 days"), color: c.muted, font: { family: "IBM Plex Sans Arabic", size: 12 } } } });
    }
    document.getElementById("pick").onchange = e => { location.hash = e.target.value; };
  }
});
