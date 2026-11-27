/* Long-read editor (F-J25): chapter outline, English anchors, word counts, blocks, series */
const LR = window.LONGREAD;
const tx = (a, e) => P.lang === "ar" ? a : e;
const words = s => String(s || "").replace(/\[\[\d+\]\]/g, "").trim().split(/\s+/).filter(Boolean).length;
const anchorify = s => s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-");
const E = {
  on: true, cur: 0, inShort: LR.inShort.ar.join("\n"),
  chapters: LR.chapters.map(c => ({ id: c.id, ar: c.title.ar, en: c.title.en, blocks: c.blocks.map(b => ({ ...b })) }))
};
function cw(c) { return c.blocks.reduce((n, b) => n + words((b.p || b.take || b.quote || {}).ar), 0); }
const mins = n => Math.max(1, Math.round(n / 170));

P.page({
  kind: "admin", page: "admin-longread", title: () => P.t("longEditor"),
  render() {
    const total = E.chapters.reduce((n, c) => n + cw(c), 0);
    const c = E.chapters[E.cur];
    const dup = E.chapters.some((x, i) => i !== E.cur && x.id === c.id);
    const blockCard = (b, i) => {
      if (b.p) return `<div class="editable prose" contenteditable="true" data-bi="${i}" style="min-height:auto">${P.esc(b.p.ar).replace(/\[\[(\d+)\]\]/g, '<span class="fn">$1</span>')}</div>`;
      const kind = b.quote ? ["❝", tx("اقتباس بارز", "Pull quote"), b.quote.ar] : b.take ? ["✎", P.t("take"), b.take.ar] : b.table ? ["▦", tx("جدول", "Table"), b.table.caption.ar] : b.chart ? ["▮", tx("رسم بياني", "Chart"), b.chart.title.ar] : b.doc ? ["PDF", tx("مستند", "Document"), b.doc.title.ar] : ["?", "", ""];
      return `<div class="panel" style="padding:12px;gap:4px;border-style:dashed"><div class="row" style="justify-content:space-between"><span class="pill brand">${kind[0]} ${kind[1]}</span><button class="btn sm ghost" data-rm="${i}">${tx("حذف", "Remove")}</button></div><span class="small">${P.esc(kind[2]).slice(0, 140)}</span></div>`;
    };
    return `<div class="row" style="justify-content:space-between"><span class="save-state"><i></i>${tx("محفوظ تلقائيًا · نسخة 14", "Autosaved · version 14")}</span>
        <div class="row"><a class="btn sm" href="longread.html">${P.icon("eye")} ${tx("معاينة", "Preview")}</a><button class="btn sm primary" id="pub">${tx("نشر…", "Publish…")}</button></div></div>
      <div class="since" style="background:var(--sand-soft)"><b style="color:var(--sand)">${P.num(total)} ${tx("كلمة", "words")}</b><span>${total >= 1500 ? tx("أكثر من 1,500 كلمة، فشغّلنا تصميم القراءة الطويلة. تقدر تطفيه.", "Over 1,500 words, so the long-read layout is on. You can turn it off.") : tx("نوعه «تحقيق»، فشغّلنا تصميم القراءة الطويلة. تقدر تطفيه.", "Type is Investigation, so the long-read layout is on. You can turn it off.")}</span>
        <label class="row small" style="margin-inline-start:auto"><input type="checkbox" id="lrOn" ${E.on ? "checked" : ""}> ${tx("قراءة طويلة", "Long read")}</label></div>
      <div class="editor-layout">
        <div class="editor-canvas">
          <input class="title-input" value="${P.esc(LR.title.ar)}" dir="rtl" aria-label="headline">
          <div class="blk what" style="margin:0"><h2>${tx("باختصار · إلزامي", "In short · required")}</h2><textarea class="input" id="inShort" rows="4" dir="rtl">${P.esc(E.inShort)}</textarea>
            ${E.inShort.split("\n").filter(Boolean).length < 3 ? `<span class="err">${tx("محتاج 3 نقاط على الأقل", "Needs at least 3 points")}</span>` : `<span class="small muted">${E.inShort.split("\n").filter(Boolean).length} / 5</span>`}</div>
          <section class="panel" style="gap:10px">
            <div class="row" style="justify-content:space-between"><span class="label">${tx(`الفصل ${E.cur + 1} من ${E.chapters.length}`, `Chapter ${E.cur + 1} of ${E.chapters.length}`)} · ${P.num(cw(c))} ${tx("كلمة", "words")} · ${mins(cw(c))} ${tx("د", "min")}</span></div>
            <div class="field"><label for="ttlAr">${tx("عنوان الفصل (عربي)", "Chapter title (Arabic)")}</label><input class="input" id="ttlAr" dir="rtl" value="${P.esc(c.ar)}"></div>
            <div class="field"><label for="ttlEn">${tx("عنوان الفصل (إنجليزي)", "Chapter title (English)")}</label><input class="input ltr" id="ttlEn" dir="ltr" value="${P.esc(c.en)}"></div>
            <div class="field"><label for="anc">${tx("رابط الفصل (anchor) بالإنجليزي", "Chapter anchor (English)")}</label><input class="input ltr" id="anc" dir="ltr" value="${P.esc(c.id)}">
              <div class="slug-preview">…/articles/${LR.slug}#${P.esc(c.id)}</div>
              ${dup ? `<span class="err">${tx(`مستخدم في فصل ثاني. جرّب ${c.id}-2`, `Used by another chapter. Try ${c.id}-2`)}</span>` : `<span class="hint">${tx("لو غيّرته بعد النشر، الرابط القديم يظل شغال.", "If you change it after publishing, the old link keeps working.")}</span>`}</div>
            <div class="stack" style="gap:10px">${c.blocks.map(blockCard).join("")}</div>
            <div class="stack" style="gap:6px"><span class="small muted" style="font-weight:700">${tx("أضف بلوك", "Add a block")}</span>
              <div class="blocks-pal">
                <button data-add="fn"><b>¹</b>${tx("مصدر مرقّم", "Source ref")}</button>
                <button data-add="quote"><b>❝</b>${tx("اقتباس بارز", "Pull quote")}</button>
                <button data-add="doc"><b>PDF</b>${tx("مستند", "Document")}</button>
                <button data-add="table"><b>▦</b>${tx("جدول", "Table")}</button>
                <button data-add="chart"><b>▮</b>${tx("رسم بياني", "Chart")}</button>
                <button data-add="p"><b>¶</b>${tx("فقرة", "Paragraph")}</button>
              </div></div>
          </section>
        </div>
        <aside class="editor-side stack">
          <section class="panel"><div class="panel-head"><h2>${tx("الفصول", "Chapters")}</h2><span class="pill num">${mins(total)} ${tx("د", "min")}</span></div>
            <ol class="outline">${E.chapters.map((x, i) => `<li ${i === E.cur ? 'aria-current="true"' : ""}><span class="n">${i + 1}</span>
              <button data-open="${i}" style="all:unset;cursor:pointer;min-width:0;display:grid;gap:2px;min-height:44px;align-content:center"><span class="ttl">${P.esc(P.lang === "ar" ? x.ar : x.en)}</span><span class="sub">#${P.esc(x.id)} · ${P.num(cw(x))}w</span></button>
              <span class="ctrl"><button data-up="${i}" aria-label="up" ${i ? "" : "disabled"}>▲</button><button data-down="${i}" aria-label="down" ${i < E.chapters.length - 1 ? "" : "disabled"}>▼</button></span></li>`).join("")}</ol>
            <button class="btn sm" id="addCh">${P.icon("plus")} ${tx("فصل جديد", "New chapter")}</button>
            <p class="small muted">${tx("الفهرس على الموقع يتبني من هالفصول تلقائيًا.", "The site's contents list is built from these chapters automatically.")}</p></section>
          <section class="panel"><div class="panel-head"><h2>${tx("السلسلة", "Series")}</h2><span class="pill">${tx("مرحلة 2", "Phase 2")}</span></div>
            <b>${P.L(LR.series.name)}</b>
            <ol class="outline">${LR.series.parts.map(pt => `<li><span class="n">${pt.n}</span><span class="ttl">${P.esc(P.L(pt.title))}</span><span class="pill ${pt.status === "published" ? "ok" : "brand"}">${pt.status === "published" ? tx("هذا الجزء", "This part") : P.fmtDate(pt.date)}</span></li>`).join("")}</ol></section>
        </aside>
      </div>`;
  },
  after() {
    const keep = (id, fn) => { const el = document.getElementById(id); if (!el) return; el.oninput = () => { fn(el.value); const p = el.selectionStart; P.rerender(); const n = document.getElementById(id); n.focus(); try { n.setSelectionRange(p, p); } catch (e) { } }; };
    keep("inShort", v => E.inShort = v);
    keep("ttlAr", v => E.chapters[E.cur].ar = v);
    keep("ttlEn", v => { const c = E.chapters[E.cur]; const auto = c.id === anchorify(c.en); c.en = v; if (auto) c.id = anchorify(v); });
    keep("anc", v => E.chapters[E.cur].id = anchorify(v));
    document.getElementById("lrOn").onchange = e => { E.on = e.target.checked; P.toast(E.on ? tx("تصميم القراءة الطويلة شغّال", "Long-read layout on") : tx("بيظهر كمقال عادي", "Will show as a normal article")); };
    document.querySelectorAll("[data-open]").forEach(b => b.onclick = () => { E.cur = +b.dataset.open; P.rerender(); });
    const move = (i, d) => { const a = E.chapters; [a[i], a[i + d]] = [a[i + d], a[i]]; E.cur = i + d; P.rerender(); };
    document.querySelectorAll("[data-up]").forEach(b => b.onclick = () => move(+b.dataset.up, -1));
    document.querySelectorAll("[data-down]").forEach(b => b.onclick = () => move(+b.dataset.down, 1));
    document.getElementById("addCh").onclick = () => { E.chapters.push({ id: "new-chapter", ar: tx("فصل جديد", "فصل جديد"), en: "New chapter", blocks: [{ p: { ar: "", en: "" } }] }); E.cur = E.chapters.length - 1; P.rerender(); };
    document.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => { E.chapters[E.cur].blocks.splice(+b.dataset.rm, 1); P.rerender(); });
    document.querySelectorAll("[data-bi]").forEach(el => el.onblur = () => { const b = E.chapters[E.cur].blocks[+el.dataset.bi]; b.p.ar = el.innerText; });
    document.querySelectorAll("[data-add]").forEach(b => b.onclick = () => addBlock(b.dataset.add));
    document.getElementById("pub").onclick = () => P.toast(tx("قائمة الفحص تظهر هنا مثل المحرر العادي · نموذج", "The checklist appears here as in the normal editor · prototype"));
  }
});

function addBlock(kind) {
  const blocks = E.chapters[E.cur].blocks;
  if (kind === "p") { blocks.push({ p: { ar: "", en: "" } }); return P.rerender(); }
  if (kind === "fn") { const last = [...blocks].reverse().find(b => b.p); if (last) last.p.ar += ` [[${LR.sources.length + 1}]]`; P.toast(tx(`انضاف المصدر ${LR.sources.length + 1} والترقيم تحدّث`, `Source ${LR.sources.length + 1} added and numbering updated`)); return P.rerender(); }
  if (kind === "quote") { blocks.push({ quote: { ar: "نص الاقتباس…", en: "" }, by: { ar: "", en: "" } }); return P.rerender(); }
  if (kind === "doc") { blocks.push({ doc: { title: { ar: "مستند من مكتبة الوسائط", en: "" }, date: "2026-11-27", pages: 1, note: { ar: "", en: "" } } }); return P.rerender(); }
  if (kind === "table") { blocks.push({ table: { caption: { ar: "جدول جديد · الصق من الإكسل", en: "" }, head: { ar: [], en: [] }, rows: { ar: [], en: [] } } }); return P.rerender(); }
  if (kind === "chart") {
    const m = P.modal(`<h2>${tx("رسم بياني", "Chart")}</h2><div class="field"><label for="cd">${tx("الصق البيانات: تسمية، قيمة في كل سطر", "Paste data: label, value per line")}</label>
      <textarea class="input" id="cd" rows="5" dir="auto">انتظار التخصيص, 6\nالبنية التحتية, 3.2\nالتصميم, 0.7\nالبناء, سنة</textarea></div>
      <div class="seg"><button aria-pressed="true">${tx("أعمدة", "Bar")}</button><button>${tx("خطي", "Line")}</button></div>
      <div id="cprev" class="lr-chart" style="margin:0"></div>
      <div class="field"><label for="cs">${tx("سطر المصدر", "Source line")}</label><input class="input" id="cs" value="${tx("المصدر: ", "Source: ")}"></div>
      <div class="row"><button class="btn primary" id="cok">${tx("أضف", "Add")}</button><button class="btn" data-close>${P.t("close")}</button></div>`);
    const draw = () => { const rows = m.querySelector("#cd").value.split("\n").filter(Boolean).map(l => l.split(",").map(x => x.trim()));
      const bad = rows.filter(r => isNaN(parseFloat(r[1]))); const good = rows.filter(r => !isNaN(parseFloat(r[1]))); const max = Math.max(...good.map(r => +r[1]), 1);
      m.querySelector("#cprev").innerHTML = good.map(r => `<div class="hbar"><span>${P.esc(r[0])}</span><span class="t"><i style="width:${(+r[1] / max * 100).toFixed(0)}%"></i><span class="v">${r[1]}</span></span></div>`).join("") +
        (bad.length ? `<span class="err">${tx("قيم غير رقمية: ", "Non-numeric values: ")}${bad.map(r => P.esc(r[1] || "—")).join("، ")}</span>` : "");
      m.querySelector("#cok").disabled = !!bad.length; };
    m.querySelector("#cd").oninput = draw; draw();
    m.querySelector("#cok").onclick = () => { E.chapters[E.cur].blocks.push({ chart: { title: { ar: "رسم بياني جديد", en: "" } } }); m.remove(); P.rerender(); };
  }
}
