/* AI visibility (F-J24): AI assistant traffic, crawler activity, citation checks, crawler policy */
const tx = (a, e) => P.lang === "ar" ? a : e;
let tab = "traffic";
const BOTS = { answer: ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User", "Bingbot", "Applebot"], training: ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "Meta-ExternalAgent"] };
function policy(b) { return P.store.get("bot-" + b, BOTS.answer.includes(b) ? "1" : "1") === "1"; }
P.page({
  kind: "admin", page: "admin-ai", title: () => P.t("aiVis"),
  render() {
    const tabs = [["traffic", tx("زيارات من الذكاء الاصطناعي", "AI traffic")], ["crawlers", tx("الزواحف", "Crawlers")], ["citations", tx("الاستشهادات", "Citations")], ["policy", tx("سياسة الزواحف", "Crawler policy")]];
    return `<div class="seg" role="tablist" style="max-width:100%;overflow-x:auto">${tabs.map(([k, l]) => `<button role="tab" data-tab="${k}" aria-pressed="${tab === k}">${l}</button>`).join("")}</div>
      ${tab === "traffic" ? traffic() : tab === "crawlers" ? crawlers() : tab === "citations" ? citations() : policyView()}`;
  },
  after() {
    C.destroyAll(); const c = C.colors(); const days = C.days(28);
    document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { tab = b.dataset.tab; P.rerender(); });
    if (tab === "traffic") {
      const names = ["ChatGPT", "Perplexity", "Gemini", "Copilot", "Claude"];
      C.make("aiTraffic", "line", { labels: days.map(C.dayLabel), datasets: names.map((n, i) => ({ label: n, data: P.series(28, [60, 22, 14, 9, 7][i], [20, 9, 6, 4, 3][i], 40 + i, .6), borderColor: c.series[i], backgroundColor: c.series[i] + "30", fill: true, pointRadius: 0, tension: .3, borderWidth: 1.5 })) },
        { scales: { x: { grid: { display: false }, ticks: { color: c.muted, maxRotation: 0, autoSkipPadding: 12 } }, y: { stacked: true, grid: { color: c.line }, ticks: { color: c.muted } } } });
    }
    if (tab === "crawlers") {
      const bots = ["OAI-SearchBot", "PerplexityBot", "Claude-SearchBot", "Bingbot", "GPTBot", "ClaudeBot"];
      C.make("crawl", "bar", { labels: days.map(C.dayLabel), datasets: bots.map((b, i) => ({ label: b, data: P.series(28, [120, 80, 45, 300, 160, 90][i], [40, 30, 20, 80, 60, 30][i], 70 + i), backgroundColor: c.series[i] })) },
        { scales: { x: { stacked: true, grid: { display: false }, ticks: { color: c.muted, maxRotation: 0, autoSkipPadding: 12 } }, y: { stacked: true, grid: { color: c.line }, ticks: { color: c.muted } } } });
    }
    if (tab === "citations") {
      C.make("cite", "line", { labels: ["Jul", "Aug", "Sep", "Oct", "Nov"], datasets: ["ChatGPT", "Perplexity", "Gemini", "Copilot"].map((n, i) => ({ label: n, data: [[10, 15, 20, 30, 35], [20, 25, 35, 40, 50], [5, 5, 10, 15, 20], [5, 10, 10, 15, 25]][i], borderColor: c.series[i], pointRadius: 3, tension: .3 })) },
        { scales: { y: { max: 100, ticks: { callback: v => v + "%", color: c.muted }, grid: { color: c.line } }, x: { grid: { display: false }, ticks: { color: c.muted } } } });
      document.getElementById("addCheck").onclick = () => P.toast(tx("تم حفظ نتيجة الفحص · نموذج", "Check result saved · prototype"));
    }
    if (tab === "policy") {
      document.querySelectorAll("[data-bot]").forEach(i => i.onchange = () => { P.store.set("bot-" + i.dataset.bot, i.checked ? "1" : "0"); P.rerender(); });
      document.getElementById("chk").onclick = e => { e.target.textContent = "…"; setTimeout(() => { document.getElementById("chkres").hidden = false; e.target.textContent = tx("افحص", "Check"); }, 700); };
    }
  }
});
function traffic() {
  const pages = P.D.articles.slice(0, 5);
  return `<div class="kpis">${[[tx("مستخدمون من الذكاء الاصطناعي", "Users from AI assistants"), "3,284", 41.0], [tx("نسبتهم من كل الزيارات", "Share of all traffic"), "4.1%", 1.2], [tx("وقت التفاعل", "Engagement"), "3:40", 18.0]].map(([k, v, d]) => `<div class="kpi"><span class="k">${k}</span><span class="v">${v}</span><span class="d up">▲ ${P.pct(d)}</span></div>`).join("")}</div>
    <section class="panel"><div class="panel-head"><h2>${tx("المستخدمون حسب المساعد", "Users by assistant")}</h2><span class="pill">GA4 · ${tx("مجموعة قنوات مخصصة", "custom channel group")}</span></div><div class="chart-box tall"><canvas id="aiTraffic"></canvas></div>
      <p class="small muted">${tx("ملاحظة: زيارات AI Overviews وAI Mode من جوجل تُحسب ضمن بحث جوجل ولا يمكن فصلها.", "Note: Google AI Overviews and AI Mode traffic counts as Google Search and can't be separated.")}</p></section>
    <section class="panel"><div class="panel-head"><h2>${tx("الصفحات اللي يدخلها الناس من الذكاء الاصطناعي", "Landing pages from AI assistants")}</h2></div>
      <div class="table-wrap" style="border:0"><table class="data"><thead><tr><th>${tx("الصفحة", "Page")}</th><th class="num">ChatGPT</th><th class="num">Perplexity</th><th class="num">Gemini</th></tr></thead><tbody>
      ${pages.map((a, i) => `<tr><td class="title">${P.esc(P.L(a.title) || a.title.ar)}</td><td class="num">${P.num(420 - i * 70)}</td><td class="num">${P.num(160 - i * 25)}</td><td class="num">${P.num(90 - i * 14)}</td></tr>`).join("")}
      <tr><td class="title">${tx("ملف: قانون تنظيم الإعلام · أهم الأسئلة", "File: media law · Key questions")}</td><td class="num">512</td><td class="num">230</td><td class="num">118</td></tr></tbody></table></div></section>`;
}
function crawlers() {
  return `<section class="panel"><div class="panel-head"><h2>${tx("زيارات الزواحف يوميًا", "Crawler visits per day")}</h2><span class="pill">${tx("سجلات السيرفر · GA4 لا يرى البوتات", "Server logs · GA4 doesn't see bots")}</span></div><div class="chart-box tall"><canvas id="crawl"></canvas></div></section>
    <div class="charts half">
      <section class="panel"><div class="panel-head"><h2>${tx("مقالات ما زارها أي بوت إجابة بعد 48 ساعة", "Articles not visited by an answer bot after 48h")}</h2><span class="pill warn">1</span></div>
        <div class="card-list"><div class="a-row" style="grid-template-columns:1fr auto"><div><h3>${P.esc(P.L(P.D.articles[5].title) || P.D.articles[5].title.ar)}</h3><div class="meta">${tx("IndexNow أُرسل · الجاهزية 4 من 7", "IndexNow sent · readiness 4 of 7")}</div></div><a class="btn sm" href="admin-editor.html">${tx("حسّن", "Improve")}</a></div></div></section>
      <section class="panel"><div class="panel-head"><h2>${tx("زيارات مرفوضة وغير موثقة", "Refused and unverified visits")}</h2></div>
        <ul class="check-list"><li><span class="st fail">!</span>${tx("Bytespider: 1,204 زيارة مرفوضة (غير مدرج في السياسة)", "Bytespider: 1,204 refused visits (not in policy)")}</li><li><span class="st fail">?</span>${tx("312 زيارة تدّعي أنها GPTBot من عناوين غير موثقة", "312 visits claiming GPTBot from unverified IPs")}</li></ul></section></div>`;
}
function citations() {
  const qs = [["شنو قانون الإعلام الجديد في الكويت؟", [1, 1, 0, 1]], ["What is Kuwait's new media law?", [1, 1, 1, 0]], ["ليش طابور الإسكان طويل في الكويت؟", [0, 1, 0, 0]], ["Where does the GCC railway stand in Kuwait?", [0, 0, 0, 0]]];
  const mark = v => v ? `<span class="pill ok">${tx("مذكور", "Cited")}</span>` : `<span class="pill">—</span>`;
  return `<section class="panel"><div class="panel-head"><h2>${tx("نسبة الاستشهاد حسب المساعد", "Citation rate by assistant")}</h2><span class="pill">${tx("فحص يدوي شهري", "Monthly manual check")}</span></div><div class="chart-box"><canvas id="cite"></canvas></div></section>
    <section class="panel"><div class="panel-head"><h2>${tx("الأسئلة المتابَعة · نوفمبر", "Tracked questions · November")}</h2><button class="btn sm primary" id="addCheck">${P.icon("plus")} ${tx("سجّل فحص", "Record check")}</button></div>
      <div class="table-wrap" style="border:0"><table class="data"><thead><tr><th>${tx("السؤال", "Question")}</th><th>ChatGPT</th><th>Perplexity</th><th>Gemini</th><th>Copilot</th></tr></thead>
      <tbody>${qs.map(([q, r]) => `<tr><td class="title"><bdi>${q}</bdi></td>${r.map(v => `<td>${mark(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
      <p class="small muted">${tx("غير مذكور في سؤال القطار ← أضف سؤالًا في «أهم الأسئلة» بالملف أو اكتب شرحًا.", "Not cited for the railway question → add a Key question to the file or write an explainer.")}</p></section>`;
}
function policyView() {
  const row = b => `<label class="row" style="justify-content:space-between;padding-block:8px;border-bottom:1px solid var(--line)"><bdi style="font-family:ui-monospace,monospace;font-size:.85rem">${b}</bdi><input type="checkbox" data-bot="${b}" ${policy(b) ? "checked" : ""} style="width:22px;height:22px"></label>`;
  const robots = [...BOTS.answer, ...BOTS.training].map(b => `User-agent: ${b}\n${policy(b) ? "Allow: /" : "Disallow: /"}`).join("\n\n") + "\n\nUser-agent: *\nDisallow: /admin\nSitemap: https://example.com/sitemap.xml";
  return `<div class="charts half">
    <section class="panel"><h2>${tx("بوتات الإجابة والبحث", "Answer and search bots")}</h2><p class="small muted">${tx("مسموحة افتراضيًا عشان تظهر في الإجابات.", "Allowed by default so you appear in answers.")}</p>${BOTS.answer.map(row).join("")}</section>
    <section class="panel"><h2>${tx("بوتات التدريب", "Training bots")}</h2><p class="small muted">${tx("قرارك: السماح قد يساعد اسمك يظهر، والمنع يبعد محتواك عن تدريب النماذج.", "Your call: allowing may help your name appear; blocking keeps content out of model training.")}</p>${BOTS.training.map(row).join("")}</section></div>
    <section class="panel"><div class="panel-head"><h2>robots.txt</h2><button class="btn sm" id="chk">${tx("افحص", "Check")}</button></div>
      <div id="chkres" hidden class="blk correction" style="margin:0"><b>${tx("تنبيه: Cloudflare يمنع بوتات الذكاء الاصطناعي", "Warning: Cloudflare is blocking AI bots")}</b><span>${tx("OAI-SearchBot وPerplexityBot ما وصلوا لصفحة الاختبار. عطّل «Block AI bots» في إعدادات Cloudflare.", "OAI-SearchBot and PerplexityBot couldn't reach the test page. Turn off “Block AI bots” in Cloudflare.")}</span></div>
      <pre class="slug-preview" style="max-height:240px;overflow:auto">${robots}</pre></section>`;
}
