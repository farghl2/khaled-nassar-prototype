/* Chart helpers for the dashboard (Chart.js 4). Colours come from the theme tokens so charts follow light/dark. */
(function () {
  const C = window.C = {};
  const charts = [];
  C.colors = () => ({
    brand: P.css("--brand"), sand: P.css("--sand"), alert: P.css("--alert"), ink: P.css("--ink"), muted: P.css("--muted"), line: P.css("--line"),
    series: [P.css("--brand"), P.css("--sand"), "#4C7DD9", "#9B59B6", P.css("--alert"), "#7A8A93", "#2BA3B8", "#C0843A"]
  });
  C.destroyAll = () => { while (charts.length) charts.pop().destroy(); };
  function base(extra = {}) {
    const c = C.colors();
    return Object.assign({
      responsive: true, maintainAspectRatio: false, animation: { duration: 300 },
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { rtl: P.lang === "ar", labels: { color: c.muted, boxWidth: 10, boxHeight: 10, font: { family: "IBM Plex Sans Arabic", size: 11 } } },
        tooltip: { rtl: P.lang === "ar", titleFont: { family: "IBM Plex Sans Arabic" }, bodyFont: { family: "IBM Plex Sans Arabic" } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.muted, font: { size: 10 }, maxRotation: 0, autoSkipPadding: 12 }, border: { color: c.line } },
        y: { grid: { color: c.line }, ticks: { color: c.muted, font: { size: 10 }, callback: v => P.num(v) }, border: { display: false }, beginAtZero: true }
      }
    }, extra);
  }
  C.make = (id, type, data, opts) => {
    const el = document.getElementById(id); if (!el || !window.Chart) return null;
    const ch = new Chart(el, { type, data, options: Object.assign(base(), opts || {}) }); charts.push(ch); return ch;
  };
  C.spark = (id, values, color) => {
    const el = document.getElementById(id); if (!el || !window.Chart) return;
    charts.push(new Chart(el, { type: "line", data: { labels: values.map((_, i) => i), datasets: [{ data: values, borderColor: color || C.colors().brand, borderWidth: 1.8, pointRadius: 0, fill: true, backgroundColor: (color || C.colors().brand) + "22", tension: .35 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: { display: false }, y: { display: false } }, animation: false } }));
  };
  C.days = (n, end = "2026-11-27") => { const e = new Date(end); return Array.from({ length: n }, (_, i) => { const d = new Date(e); d.setDate(e.getDate() - (n - 1 - i)); return d; }); };
  C.dayLabel = d => new Intl.DateTimeFormat(P.lang === "ar" ? "ar-KW-u-nu-latn" : "en-US", { day: "numeric", month: "short" }).format(d);
})();
