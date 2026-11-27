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
    return `<div class="phone-frame stack">
      <div class="since" style="background:var(--alert-soft)"><b style="color:var(--alert)">${P.t("breaking")}</b>${tx("أقل من دقيقة من هنا للنشر", "Under a minute from here to live")}</div>
      <div class="field"><label for="t">${tx("العنوان", "Headline")}</label><input class="input" id="t" value="${P.esc(Q.title)}" placeholder="${tx("شنو صار؟", "What happened?")}"></div>
      <div class="field"><label for="l">${tx("سطرين", "Two lines")}</label><textarea class="input" id="l" rows="3">${P.esc(Q.line)}</textarea></div>
      <div class="row"><button class="btn" id="cam" style="flex:1">${Q.img ? "✓ " : ""}${tx("كاميرا", "Camera")}</button><button class="btn" id="gal" style="flex:1">${tx("المعرض", "Gallery")}</button></div>
      ${Q.img ? `<div class="ph wide" style="--h:355"></div><span class="small muted">${tx("الحقوق: ", "Credit: ")}${P.L(P.D.journalist.name)}</span>` : ""}
      <div class="row"><select class="input" style="flex:1">${P.D.sections.map(s => `<option>${P.L(s.name)}</option>`).join("")}</select><select class="input" style="flex:1"><option>عربي</option><option>English</option></select></div>
      <div class="field"><label for="s">${tx("الرابط بالإنجليزي", "English slug")}</label><input class="input ltr" id="s" dir="ltr" value="${P.esc(Q.slug)}" placeholder="ring-road-closure"></div>
      <button class="btn danger" id="go" ${ok ? "" : "disabled"} style="min-height:52px;font-size:1.05rem">${P.icon("bolt")} ${tx("انشر عاجل", "Publish breaking")}</button>
      <p class="small muted">${tx("فيه عاجل شغال الحين. النشر بيستبدله.", "A breaking item is active. Publishing replaces it.")}</p></div>`;
  },
  after() {
    const keep = (id, k, f) => { const el = document.getElementById(id); if (el) el.oninput = () => { Q[k] = f ? f(el.value) : el.value; const p = el.selectionStart; P.rerender(); const n = document.getElementById(id); n.focus(); try { n.setSelectionRange(p, p); } catch (e) { } }; };
    keep("t", "title"); keep("l", "line"); keep("s", "slug", slugify);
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
