/* Photo credits for the Wikimedia Commons images used in the prototype. */
P.page({
  kind: "public", page: "credits", title: () => P.t("credits"),
  render() {
    const im = Object.entries(P.D.images || {});
    return `<div class="wrap read stack" style="gap:16px"><h1>${P.t("credits")}</h1>
      <p class="muted">${P.lang === "ar" ? "كل الصور من Wikimedia Commons برخص مفتوحة، ومذكور صاحب كل صورة ورخصتها." : "All photos are from Wikimedia Commons under open licences; each lists its author and licence."}</p>
      <div class="press-list">${im.map(([k, v]) => `<div class="press-item" style="grid-template-columns:96px 1fr;align-items:center;gap:12px"><img class="ph-img" style="aspect-ratio:1" src="assets/img/${v.file}" alt="${P.esc(P.L(v.alt))}" loading="lazy">
        <div class="stack" style="gap:2px"><b>${P.esc(P.L(v.alt))}</b><span class="small"><bdi>${P.esc(v.author)}</bdi></span><span class="small"><a href="${v.licenseUrl}" target="_blank" rel="noopener">${v.license}</a> · <a href="${v.page}" target="_blank" rel="noopener">Commons ↗</a></span></div></div>`).join("")}</div>
      <p class="small muted">${P.lang === "ar" ? "صورة الصحفي مقدَّمة من صاحب المنصة." : "The journalist's photo is provided by the platform owner."}</p></div>`;
  }
});
