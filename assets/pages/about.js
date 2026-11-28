/* About the journalist (R-PAGE-01) + contact form (R-PAGE-04) */
P.page({
  kind: "public", page: "about", title: () => P.t("about"),
  render() {
    const j = P.D.journalist, L = P.L, A = P.site.about, so = P.site.social, tx = (a, e) => P.lang === "ar" ? a : e;
    const socials = [["X", so.x], ["Instagram", so.instagram], ["Snapchat", so.snapchat], ["YouTube", so.youtube], ["TikTok", so.tiktok]].filter(([, v]) => v);
    const W = !!window.WORKS;
    const parts = {
      bio: `<section class="stack" style="gap:14px"><p class="prose">${P.esc(L(A.bio))}</p>
        ${A.video ? `<div class="ph" style="--h:200;display:grid;place-items:center"><button class="play btn" style="position:relative;z-index:1">${P.icon("play")} ${tx("فيديو تعريفي", "Intro video")}</button></div>` : ""}
        <div class="stack"><h2 style="font-size:1.2rem">${tx("التخصصات", "Specialities")}</h2><div class="chips">${(L(A.specialities) || []).map(x => `<span class="pill brand">${P.esc(x)}</span>`).join("")}</div></div></section>`,
      experience: `<section class="stack" style="gap:12px"><h2 style="font-size:1.2rem">${tx("الخبرات", "Experience")}</h2>
        <div class="timeline">${A.experience.map(e => `<div class="tl-item"><time>${P.esc(e.from)}${e.to ? " – " + P.esc(e.to) : ""}</time><b>${P.esc(L(e.role))}</b> · <span class="muted">${P.esc(L(e.org))}</span></div>`).join("")}</div>
        ${A.awards.length ? `<div class="chips">${A.awards.map(a => `<span class="pill">${P.esc(L(a.name))} · ${P.esc(a.year)}</span>`).join("")}</div>` : ""}</section>`,
      works: W ? `<section class="stack" style="gap:14px"><div class="section-head" style="margin:0"><h2 style="font-size:1.3rem">${P.lang === "ar" ? "أعمال دقّقتها" : "Works I proofread"}</h2><a href="works.html">${P.lang === "ar" ? "كل الأعمال" : "All works"} (${window.WORKS.items.length})</a></div>
        <p class="muted">${P.lang === "ar" ? "إلى جانب الصحافة، أدقّق وأحرّر الكتب لغويًا ومعلوماتيًا." : "Alongside journalism, I proofread, copy-edit and fact-check books."}</p>
        <div class="works-grid">${window.WORKS.items.filter(w => w.featured).map(WU.card).join("")}</div>
        <p class="press-note">${P.lang === "ar" ? "الكتب هنا أمثلة تجريبية تُستبدل بأعمال الصحفي الحقيقية." : "These books are examples, to be replaced with the journalist's real work."}</p></section>` : "",
      reviews: W ? `<section class="stack" style="gap:14px"><h2 style="font-size:1.3rem">${P.lang === "ar" ? "قالوا عنه" : "What they say"}</h2>${WU.reviews(window.WORKS.reviews)}</section>` : "",
      request: W ? `<section class="service-cta"><h3>${P.lang === "ar" ? "عندك كتاب يحتاج تدقيق؟" : "Have a book that needs proofreading?"}</h3><p class="small">${P.lang === "ar" ? "تدقيق لغوي، تحرير، تدقيق معلومات، ومراجعة تحريرية، بالعربي والإنجليزي." : "Proofreading, copy editing, fact-checking and editorial review, in Arabic and English."}</p>
        <button class="btn primary" data-request style="justify-self:start">${P.lang === "ar" ? "اطلب تدقيق كتابك" : "Request proofreading"}</button></section>` : "",
      contact: `<section class="panel"><h2 style="font-size:1.1rem">${P.t("contact")}</h2>
        <form id="cf" class="stack" novalidate>
          <div class="field"><label for="n">${P.lang === "ar" ? "الاسم" : "Name"}</label><input class="input" id="n" required></div>
          <div class="field"><label for="c">${P.lang === "ar" ? "طريقة التواصل" : "How to reach you"}</label><input class="input" id="c" required placeholder="${P.lang === "ar" ? "إيميل أو رقم" : "Email or phone"}"></div>
          <div class="field"><label for="ty">${P.lang === "ar" ? "نوع الرسالة" : "Message type"}</label><select class="input" id="ty"><option>${P.lang === "ar" ? "عام" : "General"}</option><option>${P.lang === "ar" ? "معلومة أو مصدر" : "Tip"}</option><option>${P.lang === "ar" ? "طلب حذف بياناتي" : "Delete my data"}</option></select></div>
          <div class="field"><label for="m">${P.lang === "ar" ? "الرسالة" : "Message"}</label><textarea class="input" id="m" required></textarea><span class="err" id="e" hidden></span></div>
          <button class="btn primary" style="justify-self:start">${P.lang === "ar" ? "أرسل" : "Send"}</button></form></section>`
    };
    return `<div class="wrap read stack" style="gap:26px">
      <header class="row" style="gap:16px;align-items:center">${P.avatar(96)}
        <div class="stack" style="gap:4px"><h1 style="font-size:1.8rem">${L(j.name)}</h1><p class="muted">${P.esc(L(A.title))}</p>
          <div class="chips">${socials.map(([n]) => `<a class="chip" href="#" style="display:inline-flex;align-items:center;text-decoration:none"><bdi>${n}</bdi></a>`).join("")}</div></div></header>
      ${A.sections.filter(x => x.show && parts[x.k]).map(x => parts[x.k]).join("\n")}
      <section class="blk take" style="margin:0"><h2>${P.esc(L(P.site.statement))}</h2><p class="small">${tx("كل ما يُنشر هنا يعبّر عن رأيي الشخصي. أفصل دائمًا بين الخبر ورأيي، وأصحّح أخطائي علنًا في سجل التصحيحات.", "Everything here is my personal view. I always separate reporting from opinion and correct my mistakes publicly in the corrections log.")}</p></section>
    </div>`;
  },
  after() {
    document.querySelectorAll("[data-request]").forEach(b => b.onclick = () => WU.requestModal());
    const cf = document.getElementById("cf"); if (cf) cf.onsubmit = e => { e.preventDefault(); const miss = ["n", "c", "m"].find(id => !document.getElementById(id).value.trim());
      const er = document.getElementById("e"); if (miss) { er.hidden = false; er.textContent = P.lang === "ar" ? "عبّ كل الحقول لو سمحت" : "Please fill in every field"; document.getElementById(miss).focus(); return; }
      er.hidden = true; e.target.reset(); P.toast(P.lang === "ar" ? "وصلت رسالتك" : "Message received"); };
  }
});
