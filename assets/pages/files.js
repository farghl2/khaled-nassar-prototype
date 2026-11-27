/* All story files (R-FILE-02) */
P.page({
  kind: "public", page: "files", title: () => P.t("files"),
  render() {
    const fs = P.D.files;
    return `<div class="wrap stack" style="gap:20px">
      <header class="stack"><h1>${P.t("files")}</h1><p class="muted">${P.lang === "ar" ? "القضايا اللي أتابعها، كل قضية في صفحة وحدة: وين وصلنا، وأهم الأسئلة، والتسلسل الزمني." : "The issues I follow, each on one page: where things stand, key questions and the timeline."}</p></header>
      <div class="grid-3">${fs.map(f => `<a class="file-card" href="file.html#${f.slug}">${P.pic(f, "wide", "border-radius:8px")}
        <span class="pill ${f.active ? "brand" : ""}" style="justify-self:start">${f.active ? (P.lang === "ar" ? "نشط" : "Active") : (P.lang === "ar" ? "مغلق" : "Closed")}</span>
        <h3>${P.esc(P.L(f.name))}</h3><p class="now">${P.esc(P.L(f.now))}</p><span class="muted small">${P.t("updates", f.updates)} · ${P.fmtDate(f.updated)}</span></a>`).join("")}</div>
      <section class="stack"><h2 style="font-size:1.1rem">${P.lang === "ar" ? "ملفات مغلقة" : "Closed files"}</h2>
        <div class="file-card" style="opacity:.75"><h3>${P.lang === "ar" ? "انتخابات 2024" : "2024 elections"}</h3><p class="now">${P.lang === "ar" ? "الملف مغلق · 32 تحديث" : "File closed · 32 updates"}</p></div></section>
    </div>`;
  }
});
