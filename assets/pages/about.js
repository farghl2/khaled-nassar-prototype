/* About the journalist (R-PAGE-01) + contact form (R-PAGE-04) */
P.page({
  kind: "public", page: "about", title: () => P.t("about"),
  render() {
    const j = P.D.journalist, L = P.L;
    return `<div class="wrap read stack" style="gap:22px">
      <header class="row" style="gap:16px;align-items:center">${P.avatar(96)}
        <div class="stack" style="gap:4px"><h1 style="font-size:1.8rem">${L(j.name)}</h1><p class="muted">${L(j.title)}</p><div class="chips">${j.socials.map(s => `<a class="chip" href="#" style="display:inline-flex;align-items:center;text-decoration:none"><bdi>${s}</bdi></a>`).join("")}</div></div></header>
      <p class="prose">${L(j.bio)}</p>
      <div class="ph" style="--h:200;display:grid;place-items:center"><button class="play btn" style="position:relative;z-index:1">${P.icon("play")} ${P.lang === "ar" ? "فيديو تعريفي" : "Intro video"}</button></div>
      <section class="stack"><h2 style="font-size:1.2rem">${P.lang === "ar" ? "التخصصات" : "Specialities"}</h2><div class="chips">${L(j.specialities).map(s => `<span class="pill brand">${s}</span>`).join("")}</div></section>
      ${window.WORKS ? `<section class="stack" style="gap:14px"><div class="section-head" style="margin:0"><h2 style="font-size:1.3rem">${P.lang === "ar" ? "أعمال دقّقتها" : "Works I proofread"}</h2><a href="works.html">${P.lang === "ar" ? "كل الأعمال" : "All works"} (${window.WORKS.items.length})</a></div>
        <p class="muted">${P.lang === "ar" ? "إلى جانب الصحافة، أدقّق وأحرّر الكتب لغويًا ومعلوماتيًا." : "Alongside journalism, I proofread, copy-edit and fact-check books."}</p>
        <div class="works-grid">${window.WORKS.items.filter(w => w.featured).map(WU.card).join("")}</div>
        <p class="press-note">${P.lang === "ar" ? "الكتب هنا أمثلة تجريبية تُستبدل بأعمال الصحفي الحقيقية." : "These books are examples, to be replaced with the journalist's real work."}</p></section>
      <section class="stack" style="gap:14px"><h2 style="font-size:1.3rem">${P.lang === "ar" ? "قالوا عنه" : "What they say"}</h2>${WU.reviews(window.WORKS.reviews)}</section>
      <section class="service-cta"><h3>${P.lang === "ar" ? "عندك كتاب يحتاج تدقيق؟" : "Have a book that needs proofreading?"}</h3><p class="small">${P.lang === "ar" ? "تدقيق لغوي، تحرير، تدقيق معلومات، ومراجعة تحريرية، بالعربي والإنجليزي." : "Proofreading, copy editing, fact-checking and editorial review, in Arabic and English."}</p>
        <button class="btn primary" data-request style="justify-self:start">${P.lang === "ar" ? "اطلب تدقيق كتابك" : "Request proofreading"}</button></section>` : ""}
      <section class="blk take" style="margin:0"><h2>${P.t("statement")}</h2><p class="small">${P.lang === "ar" ? "كل ما يُنشر هنا يعبّر عن رأيي الشخصي. أفصل دائمًا بين الخبر ورأيي، وأصحّح أخطائي علنًا في سجل التصحيحات." : "Everything here is my personal view. I always separate reporting from opinion and correct my mistakes publicly in the corrections log."}</p></section>
      <section class="panel"><h2 style="font-size:1.1rem">${P.t("contact")}</h2>
        <form id="cf" class="stack" novalidate>
          <div class="field"><label for="n">${P.lang === "ar" ? "الاسم" : "Name"}</label><input class="input" id="n" required></div>
          <div class="field"><label for="c">${P.lang === "ar" ? "طريقة التواصل" : "How to reach you"}</label><input class="input" id="c" required placeholder="${P.lang === "ar" ? "إيميل أو رقم" : "Email or phone"}"></div>
          <div class="field"><label for="ty">${P.lang === "ar" ? "نوع الرسالة" : "Message type"}</label><select class="input" id="ty"><option>${P.lang === "ar" ? "عام" : "General"}</option><option>${P.lang === "ar" ? "معلومة أو مصدر" : "Tip"}</option><option>${P.lang === "ar" ? "طلب حذف بياناتي" : "Delete my data"}</option></select></div>
          <div class="field"><label for="m">${P.lang === "ar" ? "الرسالة" : "Message"}</label><textarea class="input" id="m" required></textarea><span class="err" id="e" hidden></span></div>
          <button class="btn primary" style="justify-self:start">${P.lang === "ar" ? "أرسل" : "Send"}</button></form></section>
    </div>`;
  },
  after() {
    document.querySelectorAll("[data-request]").forEach(b => b.onclick = () => WU.requestModal());
    document.getElementById("cf").onsubmit = e => { e.preventDefault(); const miss = ["n", "c", "m"].find(id => !document.getElementById(id).value.trim());
      const er = document.getElementById("e"); if (miss) { er.hidden = false; er.textContent = P.lang === "ar" ? "عبّ كل الحقول لو سمحت" : "Please fill in every field"; document.getElementById(miss).focus(); return; }
      er.hidden = true; e.target.reset(); P.toast(P.lang === "ar" ? "وصلت رسالتك" : "Message received"); };
  }
});
