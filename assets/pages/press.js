/* Real recent headlines from the Kuwaiti press (paraphrased, linked to the source). Not the journalist's work. */
P.page({
  kind: "public", page: "press", title: () => P.t("press"),
  render() {
    const list = window.PRESS || [];
    return `<div class="wrap read stack" style="gap:16px">
      <header class="stack"><span class="label">${P.lang === "ar" ? "أخبار حقيقية" : "Real news"}</span><h1>${P.t("press")}</h1>
        <p class="press-note">${P.lang === "ar" ? "عناوين حقيقية من مصادرها، مكتوبة بصياغتنا مع رابط للخبر الأصلي. موجودة في النموذج لتجربة الشكل، وليست من كتابة الصحفي." : "Real headlines, paraphrased and linked to the original source. Included to try the layout; not written by the journalist."}</p></header>
      ${window.pressList(list)}
    </div>`;
  }
});
