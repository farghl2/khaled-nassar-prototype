/* Shared renderer for the real-headlines list. */
function pressList(list) {
  const topics = { politics: ["سياسة", "Politics"], economy: ["اقتصاد", "Economy"], housing: ["إسكان", "Housing"], infrastructure: ["طرق وخدمات", "Roads & services"], society: ["مجتمع", "Society"], sports: ["رياضة", "Sports"], gulf: ["خليجي", "Gulf"] };
  return `<div class="press-list">${list.map(n => `<article class="press-item"><span class="label">${topics[n.topic][P.lang === "ar" ? 0 : 1]}</span>
    <h3>${P.esc(P.L(n.h))}</h3><p>${P.esc(P.L(n.s))}</p>
    <div class="src"><span>${P.lang === "ar" ? "المصدر" : "Source"}: <bdi>${P.esc(n.source)}</bdi></span><span>· ${P.fmtDate(n.date)}</span><a href="${n.url}" target="_blank" rel="noopener">${P.lang === "ar" ? "اقرأ عند المصدر ↗" : "Read at source ↗"}</a></div></article>`).join("")}</div>`;
}
window.pressList = pressList;
