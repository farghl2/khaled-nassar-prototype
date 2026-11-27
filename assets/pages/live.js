/* Live coverage (F-R07): pinned summary, key filter, new-updates notice, no page jump */
let pending = [], keyOnly = false, shown = null;
P.page({
  kind: "public", page: "live", title: () => P.L(P.D.live.title),
  render() {
    const lv = P.D.live; shown = shown || [...lv.updates];
    const list = shown.filter(u => !keyOnly || u.key);
    return `<div class="wrap read stack" style="gap:18px">
      <header class="stack"><span class="label breaking"><span class="live-dot"></span> ${P.t("live")}</span>
        <h1 style="font-size:clamp(1.5rem,5vw,2.2rem)">${P.esc(P.L(lv.title))}</h1></header>
      <section class="blk what" style="margin:0"><h2>${P.t("what")}</h2><p style="font-weight:600">${P.esc(P.L(lv.summary))}</p><span class="small muted">${P.t("lastUpdate")}: ${shown[0].t}</span></section>
      <div class="row"><div class="seg" role="group"><button aria-pressed="${!keyOnly}" data-f="all">${P.t("all")}</button><button aria-pressed="${keyOnly}" data-f="key">${P.t("keyOnly")}</button></div></div>
      ${pending.length ? `<button class="btn primary new-updates" id="showNew">${P.t("newUpdates", pending.length)}</button>` : ""}
      <div>${list.map(u => `<article class="live-update ${u.key ? "key" : ""}"><time class="num">${u.t}${u.key ? ` · ${P.lang === "ar" ? "مهم" : "Key"}` : ""}</time><p style="font-size:1.05rem">${P.esc(P.L(u.x))}</p></article>`).join("")}</div>
    </div>`;
  },
  after() {
    document.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { keyOnly = b.dataset.f === "key"; P.rerender(); });
    const s = document.getElementById("showNew"); if (s) s.onclick = () => { shown = [...pending.reverse(), ...shown]; pending = []; P.rerender(); };
  }
});
let i = 0; const inc = P.D.live.incoming;
const timer = setInterval(() => { if (i >= inc.length) return clearInterval(timer); pending.push(inc[i++]); P.rerender(); }, 6000);
