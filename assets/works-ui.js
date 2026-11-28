/* Shared UI for the proofreading portfolio (R-WORK-01..03): covers, work cards, reviews, request form. */
(function () {
  const W = window.WORKS; if (!W) return;
  const tx = (a, e) => P.lang === "ar" ? a : e;
  const U = window.WU = {};
  U.kind = k => P.L(W.kinds[k]);
  U.cover = w => `<div class="book-cover" style="--c:${w.hue}" aria-hidden="true"><span class="bc-genre">${P.esc(P.L(w.genre))}</span><span class="bc-title">${P.esc(P.L(w.title) || w.title.en)}</span><span class="bc-author">${P.esc(P.L(w.author))}</span></div>`;
  U.card = w => `<article class="work-card">${U.cover(w)}<div class="stack" style="gap:4px">
      <div class="chips">${w.kinds.map(k => `<span class="pill brand">${U.kind(k)}</span>`).join("")}</div>
      <h3>${P.esc(P.L(w.title))}</h3><span class="small">${P.esc(P.L(w.author))}</span>
      <span class="small muted">${P.esc(P.L(w.publisher))} · ${w.year}${w.pages ? ` · ${w.pages} ${tx("صفحة", "pages")}` : ""}</span>
      ${w.note ? `<p class="small" style="margin-top:4px">${P.esc(P.L(w.note))}</p>` : ""}</div></article>`;
  U.reviews = list => list.length ? `<div class="reviews">${list.map(r => { const w = W.items.find(x => x.id === r.work);
      return `<figure class="review"><span class="pill warn" style="justify-self:start">${tx("مثال", "Example")}</span><blockquote>“${P.esc(P.L(r.q))}”</blockquote>
        <figcaption><b>${P.esc(P.L(r.name))}</b><span class="small muted">${P.esc(P.L(r.role))}${w ? ` · ${P.esc(P.L(w.title))}` : ""}</span></figcaption></figure>`; }).join("")}</div>
      <p class="press-note">${tx("الآراء هنا أمثلة تجريبية، وتُستبدل بآراء حقيقية بموافقة أصحابها.", "These reviews are examples; real ones replace them with their authors' permission.")}</p>` : "";
  U.requestModal = () => {
    const m = P.modal(`<div class="row" style="justify-content:space-between"><h2>${tx("اطلب تدقيق كتابك", "Request proofreading")}</h2><button class="icon-btn" data-close aria-label="${P.t("close")}">${P.icon("x")}</button></div>
      <form id="rq" class="stack" novalidate>
        <div class="field"><label class="req" for="rq-n">${tx("الاسم", "Name")}</label><input class="input" id="rq-n" required></div>
        <div class="field"><label class="req" for="rq-c">${tx("طريقة التواصل", "How to reach you")}</label><input class="input" id="rq-c" required placeholder="${tx("إيميل أو رقم", "Email or phone")}"></div>
        <div class="field"><label class="req" for="rq-t">${tx("عنوان الكتاب", "Book title")}</label><input class="input" id="rq-t" required></div>
        <div class="field"><span class="lab"><label>${tx("نوع الشغل المطلوب", "Kind of work")}</label></span><div class="chips pick">${Object.keys(W.kinds).map((k, i) => `<button type="button" class="chip" data-rk="${k}" aria-pressed="${i === 0}">${U.kind(k)}</button>`).join("")}</div></div>
        <div class="grid-2" style="gap:12px"><div class="field"><label for="rq-w">${tx("عدد الكلمات تقريبًا", "Approx. word count")} <span class="opt">${tx("(اختياري)", "(optional)")}</span></label><input class="input" id="rq-w" inputmode="numeric" placeholder="60000"></div>
          <div class="field"><label for="rq-d">${tx("الموعد المطلوب", "Deadline")} <span class="opt">${tx("(اختياري)", "(optional)")}</span></label><input class="input" id="rq-d" type="date"></div></div>
        <div class="field"><label for="rq-f">${tx("عينة من الكتاب", "Sample")} <span class="opt">${tx("(اختياري · PDF أو Word حتى 10 ميجا)", "(optional · PDF or Word up to 10 MB)")}</span></label><input class="input" id="rq-f" type="file" accept=".pdf,.doc,.docx"></div>
        <span class="err" id="rq-e" hidden></span>
        <button class="btn primary">${tx("أرسل الطلب", "Send request")}</button></form>`);
    m.querySelectorAll("[data-rk]").forEach(b => b.onclick = () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"));
    m.querySelector("#rq").onsubmit = e => { e.preventDefault(); const miss = ["rq-n", "rq-c", "rq-t"].find(id => !m.querySelector("#" + id).value.trim()); const er = m.querySelector("#rq-e");
      if (miss) { er.hidden = false; er.textContent = "⚠ " + tx("عبّ الحقول المطلوبة لو سمحت.", "Please fill in the required fields."); m.querySelector("#" + miss).focus(); return; }
      const f = m.querySelector("#rq-f").files[0]; if (f && f.size > 10 * 1024 * 1024) { er.hidden = false; er.textContent = "⚠ " + tx("الملف أكبر من 10 ميجا.", "The file is over 10 MB."); return; }
      m.remove(); P.toast(tx("وصل طلبك، برد عليك خلال يومين عمل", "Request received. I'll reply within two working days.")); };
  };
})();
