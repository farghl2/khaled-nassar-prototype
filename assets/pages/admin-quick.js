/* Quick breaking from a phone (F-J04) */
const tx = (a, e) => P.lang === "ar" ? a : e;
const Q = { title: "", line: "", img: false, slug: "", step: "form" };
const slugify = s => s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-");
P.page({
  kind: "admin", page: "admin-quick", title: () => P.t("quick"),
  render() {
    if (Q.step === "done") return `<div class="phone-frame stack"><div class="panel" style="text-align:center;justify-items:center"><span class="pill ok">✓ ${tx("العاجل منشور · البانر شغال 6 ساعات", "Breaking is live · banner on for 6 hours")}</span>
      <div class="card9 breaking"><span class="pill" style="background:rgba(255,255,255,.2);color:#fff;align-self:flex-start">${P.t("breaking")}</span><span class="q">${P.esc(Q.title)}</span><span class="by">${P.L(P.D.journalist.name)}</span></div>
      <button class="btn primary">${tx("نزّل البطاقة", "Download card")}</button><button class="btn" id="cp">${tx("انسخ نص الواتساب", "Copy WhatsApp text")}</button>
      <a class="btn ghost" href="admin-editor.html">${tx("كمّل التفاصيل في المحرر", "Add details in the editor")}</a><a class="btn ghost" href="admin.html">${tx("شوف الزيارات الحين", "Watch real-time")}</a></div></div>`;
    const ok = Q.title.trim().length > 5 && Q.slug.length > 3;
    const cnt = (n, max) => `<span class="counter ${n === 0 ? "" : n > max ? "warn" : "ok"}">${n} / ${max}</span>`;
    return `<div class="phone-frame stack">
      <div class="since" style="background:var(--alert-soft)"><b style="color:var(--alert)">${P.t("breaking")}</b>${tx("أقل من دقيقة من هنا للنشر", "Under a minute from here to live")}</div>
      <section class="fcard"><div class="fhead">${tx("الخبر", "The news")}</div><div class="fbody">
        <div class="field"><div class="lab"><label for="t" class="req">${tx("العنوان", "Headline")}</label>${cnt(Q.title.trim().length, 90)}</div><input class="input" id="t" value="${P.esc(Q.title)}" dir="auto" placeholder="${tx("شنو صار؟", "What happened?")}"></div>
        <div class="field"><div class="lab"><label for="l">${tx("سطرين", "Two lines")} <span class="opt">${tx("(اختياري)", "(optional)")}</span></label>${cnt(Q.line.length, 200)}</div><textarea class="input" id="l" rows="3" dir="auto">${P.esc(Q.line)}</textarea></div>
      </div></section>
      <section class="fcard"><div class="fhead">${tx("الصورة", "Photo")} <span class="badge small muted">${tx("اختياري", "Optional")}</span></div><div class="fbody">
        <div class="row"><button type="button" class="btn" id="cam" style="flex:1">${Q.img ? "✓ " : ""}${tx("كاميرا", "Camera")}</button><button type="button" class="btn" id="gal" style="flex:1">${tx("المعرض", "Gallery")}</button></div>
        ${Q.img ? `${P.pic({ img: "highway" }, "wide", "")}<span class="small muted">${tx("الحقوق: ", "Credit: ")}${P.L(P.D.journalist.name)}</span>` : ""}
      </div></section>
      <section class="fcard"><div class="fhead">${tx("التصنيف والرابط", "Section and URL")}</div><div class="fbody">
        <div class="field"><span class="lab"><label>${tx("القسم", "Section")}</label></span><div class="chips pick">${P.D.sections.map((s, i) => `<button type="button" class="chip" data-qs="${s.slug}" aria-pressed="${(Q.section || P.D.sections[0].slug) === s.slug}">${P.L(s.name)}</button>`).join("")}</div></div>
        <div class="field"><span class="lab"><label>${tx("اللغة", "Language")}</label></span><div class="chips pick">${[["ar", "عربي"], ["en", "English"]].map(([v, l]) => `<button type="button" class="chip" data-ql="${v}" aria-pressed="${(Q.lang || "ar") === v}">${l}</button>`).join("")}</div></div>
        <div class="field"><div class="lab"><label for="s" class="req">${tx("الرابط بالإنجليزي", "English slug")}</label></div><input class="input ltr" id="s" dir="ltr" value="${P.esc(Q.slug)}" placeholder="ring-road-closure"><span class="hint">${tx("حروف إنجليزية صغيرة وشرطات.", "Lowercase Latin letters and hyphens.")}</span></div>
      </div></section>
      <p class="small muted">${tx("فيه عاجل شغال الحين. النشر بيستبدله.", "A breaking item is active. Publishing replaces it.")}</p>
      <div class="form-actions"><span class="small muted" style="margin-inline-end:auto">${ok ? tx("جاهز", "Ready") : tx("العنوان والرابط مطلوبين", "Headline and slug required")}</span>
        <button class="btn danger" id="go" ${ok ? "" : "disabled"}>${P.icon("bolt")} ${tx("انشر عاجل", "Publish breaking")}</button></div></div>`;
  },
  after() {
    const keep = (id, k, f) => { const el = document.getElementById(id); if (el) el.oninput = () => { Q[k] = f ? f(el.value) : el.value; const p = el.selectionStart; P.rerender(); const n = document.getElementById(id); n.focus(); try { n.setSelectionRange(p, p); } catch (e) { } }; };
    keep("t", "title"); keep("l", "line"); keep("s", "slug", slugify);
    document.querySelectorAll("[data-qs]").forEach(b => b.onclick = () => { Q.section = b.dataset.qs; P.rerender(); });
    document.querySelectorAll("[data-ql]").forEach(b => b.onclick = () => { Q.lang = b.dataset.ql; P.rerender(); });
    const cam = document.getElementById("cam"); if (cam) cam.onclick = () => { Q.img = true; P.rerender(); };
    const gal = document.getElementById("gal"); if (gal) gal.onclick = () => { Q.img = true; P.rerender(); };
    const go = document.getElementById("go"); if (go) go.onclick = () => {
      const m = P.modal(`<h2>${tx("فحص سريع", "Quick check")}</h2><ul class="check-list">${[tx("ما فيه تصريح منسوب لسمو الأمير", "No statement attributed to His Highness the Amir"), tx("المصدر رسمي أو مؤكد", "Source is official or confirmed"), tx("ما فيه اتهام لشخص بالاسم", "No named person accused")].map(x => `<li><input type="checkbox" class="qc" style="width:22px;height:22px">${x}</li>`).join("")}</ul>
        <div class="row"><button class="btn danger" id="ok" disabled>${tx("انشر", "Publish")}</button><button class="btn" data-close>${P.t("close")}</button></div>`);
      m.querySelectorAll(".qc").forEach(c => c.onchange = () => m.querySelector("#ok").disabled = [...m.querySelectorAll(".qc")].some(x => !x.checked));
      m.querySelector("#ok").onclick = () => { m.remove(); Q.step = "done"; P.rerender(); };
    };
    const cp = document.getElementById("cp"); if (cp) cp.onclick = () => P.toast(P.t("copied"));
  }
});
