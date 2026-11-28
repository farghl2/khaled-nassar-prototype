/* Ads manager (A-ADS-01..06, F-J36, F-J37). Sample advertisers are fictional. */
const tx = (a, e) => P.lang === "ar" ? a : e;
const AD = window.ADS;
const S = { tab: "campaigns", form: null, err: false, adv: null, report: "c1", checks: {} };
const stat = s => `<span class="pill ${{ running: "ok", scheduled: "brand", paused: "warn", draft: "", ended: "", pending: "warn" }[s]}">${{ running: tx("شغّالة", "Running"), scheduled: tx("مجدولة", "Scheduled"), paused: tx("موقوفة", "Paused"), draft: tx("مسودة", "Draft"), ended: tx("انتهت", "Ended"), pending: tx("تنتظر الاعتماد", "Awaiting approval") }[s]}</span>`;
const advName = id => P.L((AD.advertisers.find(a => a.id === id) || { name: { ar: "—", en: "—" } }).name);
const daysLeft = c => Math.round((new Date(c.end) - new Date("2026-11-28")) / 864e5);
const SIZES = { home: ["970×250", "320×100"], inarticle: ["300×250"], sidebar: ["300×600"], brief: [tx("شعار", "Logo")] };
const BLOCKED = [tx("قمار", "Gambling"), tx("كحول", "Alcohol"), tx("حملات سياسية", "Political campaigning"), tx("منتجات مالية غير مرخصة", "Unlicensed financial products")];
const blank = () => ({ id: "", adv: AD.advertisers[0].id, name: { ar: "", en: "" }, places: [], status: "draft", start: "2026-12-01", end: "2026-12-31", langs: ["ar"], devices: ["phone", "desktop"], priority: 1, cap: 3,
  head: { ar: "", en: "" }, cta: { ar: "", en: "" }, link: "", creatives: {}, imp: 0, clicks: 0 });

function campaignsTab() {
  if (S.form) return campaignForm();
  return `<div class="row" style="justify-content:space-between"><span class="small muted">${tx(`${AD.campaigns.filter(c => c.status === "running").length} حملات شغّالة`, `${AD.campaigns.filter(c => c.status === "running").length} running`)}</span>${P.can("adsManage") ? `<button class="btn sm primary" data-new>${P.icon("plus")} ${tx("حملة جديدة", "New campaign")}</button>` : ""}</div>
    <div class="table-wrap"><table class="data"><thead><tr><th>${tx("الحملة", "Campaign")}</th><th>${tx("المعلن", "Advertiser")}</th><th>${tx("الحالة", "Status")}</th><th>${tx("الأماكن", "Placements")}</th><th class="num">${tx("ظهور", "Impressions")}</th><th class="num">CTR</th><th>${tx("تنتهي", "Ends")}</th><th></th></tr></thead><tbody>
    ${AD.campaigns.map(c => `<tr><td class="title">${P.esc(P.L(c.name))}</td><td>${P.esc(advName(c.adv))}</td><td>${stat(c.status)}</td><td>${c.places.map(p => P.L(AD.placements[p].name)).join("، ")}</td>
      <td class="num">${P.num(c.imp)}</td><td class="num">${c.imp ? (c.clicks / c.imp * 100).toFixed(2) + "%" : "—"}</td><td>${P.fmtDate(c.end)}${c.status === "running" && daysLeft(c) <= 7 ? ` <span class="pill warn">${tx(`باقي ${daysLeft(c)} أيام`, `${daysLeft(c)} days left`)}</span>` : ""}</td>
      <td><div class="row" style="flex-wrap:nowrap">${P.can("adsManage") ? `<button class="btn sm" data-edit="${c.id}">${tx("تعديل", "Edit")}</button>` : ""}<button class="btn sm ghost" data-rep="${c.id}">${P.icon("chart")}</button></div></td></tr>`).join("")}</tbody></table></div>`;
}
function campaignForm() {
  const f = S.form, e = S.err;
  const errs = { name: !P.L(f.name).trim(), places: !f.places.length, link: !/^https?:\/\//.test(f.link || ""), head: !P.L(f.head).trim(), dates: f.end < f.start,
    creatives: f.places.some(p => p !== "brief" && SIZES[p].some(sz => !f.creatives[p + sz])) };
  const allChecks = ["label", "blocked", "imitate", "legal"].every(k => S.checks[k]);
  const field = (id, label, control, err, o = {}) => `<div class="field ${e && err ? "has-err" : ""}"><div class="lab"><label for="${id}" class="${o.req ? "req" : ""}">${label}${o.opt ? ` <span class="opt">${tx("(اختياري)", "(optional)")}</span>` : ""}</label></div>${control}${e && err ? `<span class="err">⚠ ${o.msg || tx("مطلوب", "Required")}</span>` : o.hint ? `<span class="hint">${o.hint}</span>` : ""}</div>`;
  const owner = P.can("adsApprove");
  return `<div class="row" style="justify-content:space-between"><h2 style="font-size:1.1rem">${f.id ? tx("تعديل الحملة", "Edit campaign") : tx("حملة جديدة", "New campaign")}</h2><button class="btn sm ghost" data-cancel>${tx("إلغاء", "Cancel")}</button></div>
    <div class="admin-split"><div class="stack">
      <section class="fcard"><div class="fhead">${tx("١. المعلن والحملة", "1. Advertiser and campaign")}</div><div class="fbody">
        ${field("c-adv", tx("المعلن", "Advertiser"), `<select class="input" id="c-adv" data-cf="adv">${AD.advertisers.map(a => `<option value="${a.id}" ${a.id === f.adv ? "selected" : ""}>${P.esc(P.L(a.name))}</option>`).join("")}</select>`, false, { req: true })}
        ${field("c-name", tx("اسم الحملة", "Campaign name"), `<input class="input" id="c-name" data-cb="name" value="${P.esc(P.L(f.name))}" dir="auto">`, errs.name, { req: true })}
        <div class="grid-2" style="gap:12px">${field("c-start", tx("من", "Start"), `<input class="input" id="c-start" type="date" data-cf="start" value="${f.start}">`, false, { req: true })}${field("c-end", tx("إلى", "End"), `<input class="input" id="c-end" type="date" data-cf="end" value="${f.end}">`, errs.dates, { req: true, msg: tx("النهاية قبل البداية", "End is before start") })}</div></div></section>
      <section class="fcard"><div class="fhead">${tx("٢. الأماكن والتصاميم", "2. Placements and creatives")}</div><div class="fbody">
        ${field("c-pl", tx("الأماكن", "Placements"), `<div class="chips pick" id="c-pl" tabindex="-1">${Object.entries(AD.placements).map(([k, p]) => `<button type="button" class="chip" data-place="${k}" aria-pressed="${f.places.includes(k)}" ${P.site.ads.placements[k] ? "" : "disabled title='off'"}>${P.L(p.name)}</button>`).join("")}</div>`, errs.places, { req: true, msg: tx("اختر مكان واحد على الأقل", "Pick at least one placement") })}
        ${f.places.filter(p => p !== "brief").map(p => SIZES[p].map(sz => `<div class="row" style="justify-content:space-between;border:1px dashed var(--line);border-radius:10px;padding:8px 10px">
          <span class="small"><b>${P.L(AD.placements[p].name)}</b> · ${sz}</span>${f.creatives[p + sz] ? `<span class="pill ok">✓ ${tx("مرفوع · 92 KB", "Uploaded · 92 KB")}</span>` : `<button type="button" class="btn sm" data-upload="${p + sz}">${tx("ارفع التصميم", "Upload creative")}</button>`}</div>`).join("")).join("")}
        ${e && errs.creatives ? `<span class="err">⚠ ${tx("ارفع تصميم لكل مقاس مطلوب (أقصى حجم 150 KB).", "Upload a creative for every required size (max 150 KB).")}</span>` : ""}
        ${field("c-head", tx("النص على الإعلان", "Ad text"), `<input class="input" id="c-head" data-cb="head" value="${P.esc(P.L(f.head))}" dir="auto">`, errs.head, { req: true, hint: tx("يظهر في المعاينة، وفي رعاية الموجز كاسم الراعي.", "Shown in the preview, and as the sponsor name in brief sponsorships.") })}
        ${field("c-cta", tx("زر الإعلان", "Button text"), `<input class="input" id="c-cta" data-cb="cta" value="${P.esc(P.L(f.cta))}" dir="auto">`, false, { opt: true })}
        ${field("c-link", tx("رابط الإعلان", "Landing link"), `<input class="input ltr" id="c-link" data-cf="link" dir="ltr" value="${P.esc(f.link || "")}" placeholder="https://">`, errs.link, { req: true, msg: tx("الرابط لازم يبدأ بـ https://", "Link must start with https://"), hint: tx("نضيف utm_source تلقائيًا لقياس الضغطات.", "utm_source is added automatically to measure clicks.") })}</div></section>
      <section class="fcard"><div class="fhead">${tx("٣. الاستهداف والعرض", "3. Targeting and delivery")}</div><div class="fbody">
        ${field("c-lang", tx("اللغة", "Language"), `<div class="chips pick">${[["ar", "عربي"], ["en", "English"]].map(([v, l]) => `<button type="button" class="chip" data-lang-t="${v}" aria-pressed="${f.langs.includes(v)}">${l}</button>`).join("")}</div>`, false)}
        ${field("c-dev", tx("الأجهزة", "Devices"), `<div class="chips pick">${[["phone", tx("موبايل", "Phone")], ["desktop", tx("كمبيوتر", "Desktop")]].map(([v, l]) => `<button type="button" class="chip" data-dev="${v}" aria-pressed="${f.devices.includes(v)}">${l}</button>`).join("")}</div>`, false)}
        <div class="grid-2" style="gap:12px">${field("c-pri", tx("الأولوية", "Priority"), `<input class="input" id="c-pri" type="number" min="1" max="5" data-cf="priority" value="${f.priority}">`, false, { hint: tx("الأعلى يظهر أول لما تتشارك الحملات نفس المكان.", "Higher wins when campaigns share a placement.") })}
          ${field("c-cap", tx("أقصى ظهور للقارئ يوميًا", "Max per reader per day"), `<input class="input" id="c-cap" type="number" min="0" data-cf="cap" value="${f.cap}">`, false, { hint: tx("0 = بدون حد. يُحسب على الجهاز بدون كوكيز.", "0 = no limit. Counted on the device, no cookies.") })}</div></div></section>
      <section class="fcard"><div class="fhead">${tx("٤. قائمة الاعتماد", "4. Approval checklist")}</div><div class="fbody">
        ${[["label", tx("الإعلان عليه كلمة «إعلان» واسم المعلن", "The ad shows “Advertisement” and the advertiser's name")], ["blocked", tx(`ليس من الفئات الممنوعة: ${BLOCKED.join("، ")}`, `Not a blocked category: ${BLOCKED.join(", ")}`)], ["imitate", tx("ما يشبه مقال ولا يستخدم اسم الصحفي أو صورته", "Doesn't imitate an article or use the journalist's name or photo")], ["legal", tx("المراجعة القانونية للإعلانات خلصت (T-LEGAL-03)", "Legal review for ads is done (T-LEGAL-03)")]].map(([k, l]) => `<label class="row" style="align-items:flex-start"><input type="checkbox" data-chk="${k}" ${S.checks[k] ? "checked" : ""}> <span class="small">${l}</span></label>`).join("")}
        ${!P.site.ads.live ? `<p class="press-note">${tx("الإعلانات مقفلة على الموقع الحقيقي لين تخلص المراجعة القانونية. تقدر تجهّز الحملات الحين.", "Ads stay off on the live site until the legal review is done. You can prepare campaigns now.")}</p>` : ""}</div></section>
    </div>
    <div class="ed-side stack"><section class="fcard"><div class="fhead">${tx("معاينة", "Preview")}</div><div class="fbody">
      ${f.places.length ? f.places.map(p => p === "brief" ? `<div class="ad-sponsor"><span>${tx("برعاية", "Sponsored by")}</span><b>${P.esc(P.L(f.head) || advName(f.adv))}</b></div>`
        : `<div class="ad-slot ad-${p}" style="margin:0"><span class="ad-label">${P.t("adLabel")} · ${P.esc(advName(f.adv))}</span><a class="ad-creative" style="--ah:${(AD.advertisers.find(a => a.id === f.adv) || {}).hue || 200};${p === "sidebar" ? "height:300px;width:150px" : ""}"><span class="ad-brand">${P.esc(advName(f.adv))}</span><span class="ad-head">${P.esc(P.L(f.head) || tx("نص الإعلان", "Ad text"))}</span>${P.L(f.cta) ? `<span class="ad-cta">${P.esc(P.L(f.cta))}</span>` : ""}</a><span class="small muted">${P.L(AD.placements[p].name)}</span></div>`).join("") : `<div class="empty">${tx("اختر مكان عشان تشوف المعاينة", "Pick a placement to see the preview")}</div>`}</div></section></div></div>
    <div class="form-actions"><span class="save-state">${allChecks ? tx("القائمة مكتملة", "Checklist complete") : tx("كمّل قائمة الاعتماد عشان تشغّل الحملة", "Complete the checklist to run the campaign")}</span>
      <button class="btn sm" data-save="draft">${tx("احفظ مسودة", "Save draft")}</button>
      <button class="btn sm primary" data-save="${owner ? "run" : "pending"}" ${allChecks ? "" : "disabled"}>${owner ? (f.start > "2026-11-28" ? tx("جدولة", "Schedule") : tx("شغّل الحملة", "Run campaign")) : tx("أرسل للاعتماد", "Send for approval")}</button></div>`;
}
function advertisersTab() {
  return `<div class="row" style="justify-content:space-between"><span class="small muted">${tx(`${AD.advertisers.length} معلنين`, `${AD.advertisers.length} advertisers`)}</span>${P.can("adsManage") ? `<button class="btn sm primary" data-new-adv>${P.icon("plus")} ${tx("معلن جديد", "New advertiser")}</button>` : ""}</div>
    ${S.adv ? `<section class="fcard"><div class="fhead">${tx("معلن جديد", "New advertiser")}</div><div class="fbody">
      <div class="field ${S.err && !S.adv.name ? "has-err" : ""}"><div class="lab"><label for="a-n" class="req">${tx("اسم الجهة", "Organisation name")}</label></div><input class="input" id="a-n" value="${P.esc(S.adv.name)}">${S.err && !S.adv.name ? `<span class="err">⚠ ${tx("مطلوب", "Required")}</span>` : ""}</div>
      <div class="grid-2" style="gap:12px"><div class="field"><div class="lab"><label for="a-s">${tx("القطاع", "Sector")}</label></div><input class="input" id="a-s" value="${P.esc(S.adv.sector)}"></div>
        <div class="field"><div class="lab"><label for="a-c">${tx("الشخص المسؤول والتواصل", "Contact person and details")}</label></div><input class="input" id="a-c" value="${P.esc(S.adv.contact)}"></div></div>
      <div class="dropzone" role="button" tabindex="0">${tx("شعار الجهة", "Organisation logo")}</div>
      <div class="row"><button class="btn primary" data-save-adv>${tx("احفظ", "Save")}</button><button class="btn" data-cancel-adv>${tx("إلغاء", "Cancel")}</button></div></div></section>` : ""}
    <div class="grid-2">${AD.advertisers.map(a => { const cs = AD.campaigns.filter(c => c.adv === a.id); return `<div class="panel"><div class="row" style="gap:10px"><span class="mark" style="width:44px;height:44px;border-radius:10px;display:grid;place-items:center;color:#fff;font-weight:700;background:hsl(${a.hue} 55% 32%)">${P.L(a.name).slice(0, 1)}</span>
      <div class="stack" style="gap:2px"><b>${P.esc(P.L(a.name))}</b><span class="small muted">${P.esc(P.L(a.sector))} · ${P.esc(a.contact)}</span></div></div>
      <span class="small">${tx("العقد", "Contract")}: ${P.fmtDate(a.from)} – ${P.fmtDate(a.to)}</span>
      <span class="small muted">${tx(`${cs.filter(c => c.status === "running").length} حملات شغّالة · ${P.num(cs.reduce((n, c) => n + c.imp, 0))} ظهور هذا الشهر`, `${cs.filter(c => c.status === "running").length} running · ${P.num(cs.reduce((n, c) => n + c.imp, 0))} impressions this month`)}</span></div>`; }).join("")}</div>`;
}
function placementsTab() {
  return `${!P.site.ads.live ? `<div class="blk correction" style="margin:0"><b>${tx("الإعلانات مقفلة على الموقع الحقيقي", "Ads are off on the live site")}</b><span>${tx("لين يراجع المحامي الإعلانات المدفوعة على منصة رأي شخصي (T-LEGAL-03). في النموذج تظهر كأمثلة.", "Until the lawyer reviews paid ads on a personal opinion platform (T-LEGAL-03). In the prototype they show as examples.")}</span></div>` : ""}
    <div class="stack" style="gap:8px">${Object.entries(AD.placements).map(([k, p]) => `<div class="work-row" style="grid-template-columns:1fr auto"><div class="stack" style="gap:2px"><b style="font-size:.92rem">${P.L(p.name)}</b><span class="small muted">${P.L(p.where)} · ${typeof p.size === "string" ? p.size : P.L(p.size)}</span></div>
      <label class="row small"><input type="checkbox" data-pl="${k}" ${P.site.ads.placements[k] ? "checked" : ""}> ${P.site.ads.placements[k] ? tx("شغّال", "On") : tx("مقفل", "Off")}</label></div>`).join("")}</div>
    <p class="small muted">${tx("ما تظهر الإعلانات أبدًا داخل «شنو صار؟»، فوق العنوان، في التغطية الحية، في العاجل، أو في صفحات السياسات. وكل مقال يقدر يقفل الإعلانات.", "Ads never appear inside “What happened”, above a headline, in live coverage, on breaking news or policy pages. Any article can turn ads off.")}</p>`;
}
function reportsTab() {
  const c = AD.campaigns.find(x => x.id === S.report) || AD.campaigns[0];
  return `<div class="toolbar"><select class="input" data-pick-rep style="width:auto">${AD.campaigns.map(x => `<option value="${x.id}" ${x.id === c.id ? "selected" : ""}>${P.esc(P.L(x.name))} · ${P.esc(advName(x.adv))}</option>`).join("")}</select></div>
    <div class="kpis">${[[tx("ظهور", "Impressions"), P.num(c.imp)], [tx("ضغطات", "Clicks"), P.num(c.clicks)], ["CTR", c.imp ? (c.clicks / c.imp * 100).toFixed(2) + "%" : "—"], [tx("الحالة", "Status"), stat(c.status)]].map(([k, v]) => `<div class="kpi"><span class="k">${k}</span><span class="v" style="font-size:1.3rem">${v}</span></div>`).join("")}</div>
    <section class="panel"><div class="panel-head"><h2>${tx("الظهور والضغطات يوميًا", "Impressions and clicks per day")}</h2><span class="pill">${tx("ظهور = نص الإعلان ظاهر ثانية", "Impression = half visible for 1s")}</span></div><div class="chart-box tall"><canvas id="adChart"></canvas></div></section>
    <div class="charts half"><section class="panel"><div class="panel-head"><h2>${tx("حسب المكان", "By placement")}</h2></div><div class="chart-box short"><canvas id="adPlace"></canvas></div></section>
      <section class="panel"><div class="panel-head"><h2>${tx("شارك التقرير مع المعلن", "Share with the advertiser")}</h2></div><p class="small">${tx("رابط خاص للقراءة فقط بدون تسجيل دخول، صالح لين 30 يوم بعد نهاية الحملة.", "A private read-only link, no login, valid until 30 days after the campaign ends.")}</p>
        <div class="slug-preview">https://example.com/ad-report/${c.id}/Q8m2…</div><div class="row"><button class="btn sm primary" data-copy-rep>${P.t("copy")}</button><button class="btn sm" data-csv>CSV ↓</button></div>
        ${P.can("adsMoney") ? `<div class="stack" style="gap:6px;border-top:1px solid var(--line);padding-top:10px"><b class="small">${tx("القيمة والدفع (مرحلة 3)", "Price and payment (phase 3)")}</b><span class="small">${tx("مبلغ ثابت: 1,200 د.ك · فاتورة INV-0042 · ", "Fixed: KD 1,200 · Invoice INV-0042 · ")}<span class="pill ok">${tx("مدفوع", "Paid")}</span></span></div>` : ""}</section></div>`;
}

P.page({
  kind: "admin", page: "admin-ads", title: () => P.t("adsAdmin"),
  render() {
    const tabs = [["campaigns", tx("الحملات", "Campaigns")], ["advertisers", tx("المعلنون", "Advertisers")], ["placements", tx("الأماكن", "Placements")], ["reports", tx("التقارير", "Reports")]].filter(([k]) => k !== "reports" || P.can("adsReports"));
    return `<div class="seg" role="tablist" style="max-width:100%;overflow-x:auto">${tabs.map(([k, l]) => `<button role="tab" data-tab="${k}" aria-pressed="${S.tab === k}">${l}</button>`).join("")}</div>
      ${{ campaigns: campaignsTab, advertisers: advertisersTab, placements: placementsTab, reports: reportsTab }[S.tab]()}`;
  },
  after() {
    window.C && C.destroyAll();
    const rr = () => { const ae = document.activeElement, id = ae && ae.id, pos = ae && ae.selectionStart; P.rerender(); if (id) { const n = document.getElementById(id); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { } } } };
    document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { S.tab = b.dataset.tab; S.form = null; P.rerender(); });
    document.querySelector("[data-new]")?.addEventListener("click", () => { S.form = blank(); S.err = false; S.checks = {}; P.rerender(); scrollTo(0, 0); });
    document.querySelectorAll("[data-edit]").forEach(b => b.onclick = () => { S.form = JSON.parse(JSON.stringify(AD.campaigns.find(c => c.id === b.dataset.edit))); S.form.creatives = S.form.creatives || Object.fromEntries(S.form.places.flatMap(p => (SIZES[p] || []).map(sz => [p + sz, true]))); S.form.link = S.form.link || "https://example.com"; S.form.devices = S.form.devices || ["phone", "desktop"]; S.err = false; S.checks = {}; P.rerender(); scrollTo(0, 0); });
    document.querySelectorAll("[data-rep]").forEach(b => b.onclick = () => { S.report = b.dataset.rep; S.tab = "reports"; P.rerender(); });
    document.querySelector("[data-cancel]")?.addEventListener("click", () => { S.form = null; P.rerender(); });
    const f = S.form;
    if (f) {
      document.querySelectorAll("[data-cf]").forEach(el => el.addEventListener(el.tagName === "SELECT" || el.type === "date" ? "change" : "input", () => { f[el.dataset.cf] = el.type === "number" ? +el.value : el.value; rr(); }));
      document.querySelectorAll("[data-cb]").forEach(el => el.oninput = () => { f[el.dataset.cb] = { ar: el.value, en: el.value }; rr(); });
      document.querySelectorAll("[data-place]").forEach(b => b.onclick = () => { const k = b.dataset.place; f.places = f.places.includes(k) ? f.places.filter(x => x !== k) : [...f.places, k]; rr(); });
      document.querySelectorAll("[data-upload]").forEach(b => b.onclick = () => { f.creatives[b.dataset.upload] = true; rr(); });
      document.querySelectorAll("[data-lang-t]").forEach(b => b.onclick = () => { const v = b.dataset.langT; f.langs = f.langs.includes(v) ? f.langs.filter(x => x !== v) : [...f.langs, v]; rr(); });
      document.querySelectorAll("[data-dev]").forEach(b => b.onclick = () => { const v = b.dataset.dev; f.devices = f.devices.includes(v) ? f.devices.filter(x => x !== v) : [...f.devices, v]; rr(); });
      document.querySelectorAll("[data-chk]").forEach(c => c.onchange = () => { S.checks[c.dataset.chk] = c.checked; rr(); });
      document.querySelectorAll("[data-save]").forEach(b => b.onclick = () => {
        const bad = !P.L(f.name).trim() || !f.places.length || !/^https?:\/\//.test(f.link || "") || !P.L(f.head).trim() || f.end < f.start || f.places.some(p => p !== "brief" && SIZES[p].some(sz => !f.creatives[p + sz]));
        if (bad && b.dataset.save !== "draft") { S.err = true; P.rerender(); document.querySelector(".has-err input, .has-err [tabindex]")?.focus(); return; }
        if (b.dataset.save === "draft" && !P.L(f.name).trim()) { S.err = true; P.rerender(); return; }
        f.status = b.dataset.save === "draft" ? "draft" : b.dataset.save === "pending" ? "pending" : (f.start > "2026-11-28" ? "scheduled" : "running");
        if (!f.id) { f.id = "c" + Date.now(); AD.campaigns.unshift(f); } else AD.campaigns[AD.campaigns.findIndex(c => c.id === f.id)] = f;
        S.form = null; P.rerender(); P.toast({ draft: tx("انحفظت مسودة", "Draft saved"), pending: tx("انرسلت لصاحب المنصة للاعتماد", "Sent to the owner for approval"), scheduled: tx("انجدولت الحملة", "Campaign scheduled"), running: tx("الحملة شغّالة · تظهر في الأماكن المختارة", "Campaign running · showing in its placements") }[f.status]); });
    }
    document.querySelector("[data-new-adv]")?.addEventListener("click", () => { S.adv = { name: "", sector: "", contact: "" }; S.err = false; P.rerender(); document.getElementById("a-n")?.focus(); });
    ["a-n", "a-s", "a-c"].forEach((id, i) => { const el = document.getElementById(id); if (el) el.oninput = () => S.adv[["name", "sector", "contact"][i]] = el.value; });
    document.querySelector("[data-cancel-adv]")?.addEventListener("click", () => { S.adv = null; P.rerender(); });
    document.querySelector("[data-save-adv]")?.addEventListener("click", () => { if (!S.adv.name.trim()) { S.err = true; P.rerender(); document.getElementById("a-n")?.focus(); return; }
      AD.advertisers.push({ id: "a" + Date.now(), name: { ar: S.adv.name, en: S.adv.name }, sector: { ar: S.adv.sector, en: S.adv.sector }, contact: S.adv.contact, hue: 160, from: "2026-12-01", to: "2027-02-28" }); S.adv = null; P.rerender(); P.toast(tx("انضاف المعلن", "Advertiser added")); });
    document.querySelectorAll("[data-pl]").forEach(c => c.onchange = () => { const next = { ...P.site.ads, placements: { ...P.site.ads.placements, [c.dataset.pl]: c.checked } }; P.saveSite("ads", tx("أماكن الإعلانات", "Ad placements"), next); P.rerender(); });
    document.querySelector("[data-pick-rep]")?.addEventListener("change", e => { S.report = e.target.value; P.rerender(); });
    document.querySelector("[data-copy-rep]")?.addEventListener("click", () => P.toast(P.t("copied")));
    document.querySelector("[data-csv]")?.addEventListener("click", () => P.toast(tx("تصدير CSV · نموذج", "CSV export · prototype")));
    if (S.tab === "reports" && window.C) {
      const c = AD.campaigns.find(x => x.id === S.report) || AD.campaigns[0], col = C.colors(), days = C.days(18);
      const imp = P.series(18, Math.max(c.imp / 18, 1), Math.max(c.imp / 60, 1), 7), clk = imp.map(v => Math.round(v * (c.clicks / Math.max(c.imp, 1)) * (0.8 + Math.random() * .4)));
      C.make("adChart", "bar", { labels: days.map(C.dayLabel), datasets: [{ type: "line", label: tx("ضغطات", "Clicks"), data: clk, borderColor: col.sand, yAxisID: "y2", pointRadius: 0, tension: .3 }, { label: tx("ظهور", "Impressions"), data: imp, backgroundColor: col.brand + "99", borderRadius: 3 }] },
        { scales: { x: { grid: { display: false }, ticks: { color: col.muted, maxRotation: 0, autoSkipPadding: 12 } }, y: { grid: { color: col.line }, ticks: { color: col.muted } }, y2: { position: P.lang === "ar" ? "left" : "right", grid: { display: false }, ticks: { color: col.muted } } } });
      C.make("adPlace", "doughnut", { labels: c.places.map(p => P.L(AD.placements[p].name)), datasets: [{ data: c.places.map((_, i) => [62, 38, 20][i] || 10), backgroundColor: col.series, borderWidth: 0 }] }, { cutout: "60%", scales: {}, plugins: { legend: { position: "right", labels: { color: col.muted, boxWidth: 10 } } } });
    }
  }
});
