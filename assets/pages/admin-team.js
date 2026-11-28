/* Team, roles and permissions (A-USER-01..06, F-J33..F-J35). Use "View as" in the top bar to see the dashboard as each role. */
const tx = (a, e) => P.lang === "ar" ? a : e;
const PL = {
  draft: ["إنشاء مسودات", "Create drafts"], editOwn: ["تعديل مقالاته", "Edit own articles"], editOthers: ["تعديل مقالات غيره", "Edit others' articles"], publish: ["نشر وجدولة", "Publish and schedule"],
  breaking: ["نشر عاجل", "Publish breaking"], delete: ["إلغاء نشر وأرشفة وحذف", "Unpublish, archive, delete"], corrections: ["التصحيحات", "Corrections"], translate: ["الترجمة", "Translations"],
  longreads: ["القراءات الطويلة والسلاسل", "Long reads and series"], files: ["الملفات", "Story files"], brief: ["الموجز اليومي", "Daily brief"], live: ["التغطية الحية", "Live coverage"], media: ["مكتبة الوسائط", "Media library"],
  messages: ["رسائل التواصل", "Contact messages"], questions: ["أسئلة القراء", "Reader questions"], requests: ["طلبات التدقيق", "Proofreading requests"],
  worksEdit: ["تعديل الأعمال", "Edit works"], reviewsEdit: ["تعديل الآراء", "Edit reviews"], reviewsShow: ["إظهار الآراء في الموقع", "Make reviews visible"],
  analytics: ["عرض التحليلات", "View analytics"], export: ["تصدير البيانات", "Export data"],
  siteIdentity: ["هوية الموقع", "Site identity"], siteAbout: ["صفحة عن الصحفي", "About page"], siteNav: ["القائمة والرئيسية", "Navigation and home"], sitePages: ["صفحات الموقع", "Site pages"],
  siteSeo: ["SEO", "SEO"], siteSocial: ["الحسابات والمشاركة", "Social and sharing"], siteAi: ["زواحف الذكاء الاصطناعي", "AI crawlers"], siteIntegrations: ["الربط (Analytics و Search Console)", "Integrations (Analytics, Search Console)"],
  adsManage: ["إدارة المعلنين والحملات", "Manage advertisers and campaigns"], adsApprove: ["اعتماد الحملات", "Approve campaigns"], adsReports: ["تقارير الإعلانات", "Ad reports"], adsMoney: ["الأسعار والمدفوعات", "Prices and payments"],
  people: ["إدارة الفريق والأدوار", "Manage team and roles"]
};
const GROUPS = { content: ["المحتوى", "Content"], audience: ["الجمهور", "Audience"], works: ["الأعمال والآراء", "Works and reviews"], analytics: ["التحليلات", "Analytics"], site: ["الموقع", "Site"], ads: ["الإعلانات", "Ads"], people: ["الفريق", "People"] };
const NEEDS = { editOwn: ["draft"], editOthers: ["editOwn", "draft"], publish: ["editOwn", "draft"], breaking: ["publish", "editOwn", "draft"], delete: ["editOwn", "draft"], corrections: ["editOwn", "draft"], reviewsShow: ["reviewsEdit"], adsApprove: ["adsManage"], adsMoney: ["adsReports"], export: ["analytics"] };
const SENSITIVE = ["people", "siteIntegrations", "siteSeo", "delete", "adsMoney"];
const lbl = k => PL[k][P.lang === "ar" ? 0 : 1];
const staff = [
  { id: "u1", name: { ar: "خالد نصار", en: "Khaled Nassar" }, email: "khaled@example.com", role: "owner", status: "active", last: "2026-11-28T09:12", tfa: true },
  { id: "u2", name: { ar: "ريم (مثال)", en: "Reem (example)" }, email: "reem@example.com", role: "editor", status: "active", last: "2026-11-27T22:40", tfa: true },
  { id: "u3", name: { ar: "يوسف (مثال)", en: "Youssef (example)" }, email: "youssef@example.com", role: "writer", status: "active", last: "", tfa: false, until: "2027-02-28", mustChange: true },
  { id: "u4", name: { ar: "نوف (مثال)", en: "Nouf (example)" }, email: "nouf@example.com", role: "social", status: "suspended", last: "2026-11-10T13:05", tfa: true }
];
const S = { tab: "team", role: "editor", draft: null, sel: null, confirm: null, add: false, inv: { name: "", email: "", pw: "", show: false, role: "writer", until: "", mustChange: true }, err: false, pending: null, reset: null };
const genPw = () => { const c = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%"; const a = new Uint32Array(14); crypto.getRandomValues(a); return [...a].map(n => c[n % c.length]).join(""); };
const strength = pw => { let n = 0; if (pw.length >= 10) n++; if (pw.length >= 14) n++; if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) n++; if (/\d/.test(pw)) n++; if (/[^A-Za-z0-9]/.test(pw)) n++; return Math.min(4, n); };
const statusPill = s => `<span class="pill ${s === "active" ? "ok" : "warn"}">${{ active: tx("نشط", "Active"), suspended: tx("موقوف", "Suspended"), expired: tx("انتهت صلاحيته", "Expired") }[s]}</span>`;

function teamTab() {
  const v = S.inv, st = strength(v.pw), dup = staff.some(u => u.email.toLowerCase() === v.email.trim().toLowerCase());
  const eErr = S.err && (!/^\S+@\S+\.\S+$/.test(v.email) ? tx("إيميل غير صحيح", "Not a valid email") : dup ? tx("هذا الإيميل له حساب من قبل", "This email already has an account") : "");
  const nErr = S.err && !v.name.trim() && tx("اكتب الاسم", "Enter the name"), pErr = S.err && v.pw.length < 10 && tx("كلمة السر لازم 10 حروف على الأقل", "Password must be at least 10 characters");
  return `<div class="row" style="justify-content:space-between"><span class="small muted">${tx(`${staff.length} أشخاص`, `${staff.length} people`)}</span><button class="btn sm primary" data-add>${P.icon("plus")} ${tx("أضف عضو", "Add member")}</button></div>
    <p class="press-note">${tx("السوبر أدمن هو اللي يعمل حساب كل عضو بإيميل وكلمة سر، ويسلّمها له بنفسه. المنصة ما ترسل كلمات سر بالإيميل.", "The super admin creates each member's account with an email and password and hands it over directly. The platform never emails passwords.")}</p>
    ${S.add ? `<section class="fcard"><div class="fhead">${tx("حساب عضو جديد", "New member account")}</div><div class="fbody">
      <div class="field ${nErr ? "has-err" : ""}"><div class="lab"><label for="ad-n" class="req">${tx("الاسم", "Name")}</label></div><input class="input" id="ad-n" value="${P.esc(v.name)}" dir="auto" autocomplete="off">${nErr ? `<span class="err">⚠ ${nErr}</span>` : ""}</div>
      <div class="field ${eErr ? "has-err" : ""}"><div class="lab"><label for="ad-e" class="req">${tx("الإيميل", "Email")}</label></div><input class="input ltr" id="ad-e" type="email" dir="ltr" value="${P.esc(v.email)}" placeholder="name@example.com" autocomplete="off">${eErr ? `<span class="err">⚠ ${eErr}</span>` : `<span class="hint">${tx("هذا اللي يدخل فيه العضو.", "This is what the member signs in with.")}</span>`}</div>
      <div class="field ${pErr ? "has-err" : ""}"><div class="lab"><label for="ad-p" class="req">${tx("كلمة السر", "Password")}</label><span class="counter ${v.pw.length >= 10 ? "ok" : ""}">${v.pw.length} / 10+</span></div>
        <div class="row" style="flex-wrap:nowrap"><input class="input ltr" id="ad-p" type="${v.show ? "text" : "password"}" dir="ltr" value="${P.esc(v.pw)}" autocomplete="new-password" style="flex:1">
          <button type="button" class="btn sm" data-pw-show aria-label="${tx("أظهر كلمة السر", "Show password")}">${v.show ? tx("أخفِ", "Hide") : tx("أظهر", "Show")}</button></div>
        <div class="meter" aria-hidden="true"><i style="width:${st * 25}%;background:${["var(--alert)", "var(--alert)", "var(--warn)", "var(--brand)", "var(--ok)"][st]}"></i></div>
        <div class="row"><span class="small muted" style="margin-inline-end:auto">${[tx("ضعيفة جدًا", "Very weak"), tx("ضعيفة", "Weak"), tx("متوسطة", "Fair"), tx("قوية", "Strong"), tx("قوية جدًا", "Very strong")][st]}</span>
          <button type="button" class="btn sm" data-pw-gen>${tx("ولّد كلمة سر قوية", "Generate strong password")}</button><button type="button" class="btn sm" data-pw-copy ${v.pw ? "" : "disabled"}>${P.t("copy")}</button></div>
        ${pErr ? `<span class="err">⚠ ${pErr}</span>` : `<span class="hint">${tx("سلّمها للعضو بنفسك. ما تقدر تشوفها مرة ثانية بعد الحفظ، تقدر بس تغيّرها.", "Hand it over yourself. You can't see it again after saving, only reset it.")}</span>`}</div>
      <label class="row"><input type="checkbox" data-must ${v.mustChange ? "checked" : ""}> ${tx("لازم يغيّر كلمة السر أول ما يدخل", "Must change password at first sign-in")}</label>
      <div class="field"><span class="lab"><label class="req">${tx("الدور", "Role")}</label></span><div class="chips pick">${Object.entries(P.ROLES).filter(([k]) => k !== "owner").map(([k, r]) => `<button type="button" class="chip" data-iv-role="${k}" aria-pressed="${v.role === k}">${P.esc(P.L(r.name))}</button>`).join("")}</div>
        <span class="hint">${roleDesc(v.role)}</span></div>
      <div class="field"><div class="lab"><label for="iv-u">${tx("تنتهي الصلاحية في", "Access ends on")} <span class="opt">${tx("(اختياري)", "(optional)")}</span></label></div><input class="input" id="iv-u" type="date" value="${v.until}" style="max-width:220px"><span class="hint">${tx("للموظف المؤقت. أول دخول لازم يفعّل التحقق بخطوتين.", "For temporary staff. 2FA setup is required at first sign-in.")}</span></div>
      <div class="row"><button class="btn primary" data-create>${tx("أنشئ الحساب", "Create account")}</button><button class="btn" data-cancel-add>${tx("إلغاء", "Cancel")}</button></div></div></section>` : ""}
    ${S.reset ? `<div class="blk correction" style="margin:0"><b>${tx("كلمة سر جديدة لـ", "New password for")} ${P.esc(P.L(staff.find(u => u.id === S.reset.id).name))}</b><div class="slug-preview" dir="ltr">${P.esc(S.reset.pw)}</div><span class="small">${tx("انسخها وسلّمها له. طلع من كل الأجهزة، ولازم يغيّرها أول ما يدخل.", "Copy it and hand it over. They're signed out everywhere and must change it at next sign-in.")}</span><div class="row"><button class="btn sm primary" data-reset-copy>${P.t("copy")}</button><button class="btn sm" data-reset-done>${tx("تمام", "Done")}</button></div></div>` : ""}
    <div class="stack" style="gap:8px">${staff.map(u => `<div class="panel" style="gap:8px">
      <div class="row" style="justify-content:space-between"><div class="stack" style="gap:2px"><b>${P.esc(P.L(u.name))}</b><span class="small muted" dir="ltr" style="text-align:start">${u.email}</span></div>${statusPill(u.status)}</div>
      <div class="row small muted">${u.last ? tx("آخر دخول ", "Last sign-in ") + P.fmtDate(u.last, true) : tx("ما دخل بعد", "Not signed in yet")} · ${u.tfa ? "2FA ✓" : "2FA —"}${u.until ? " · " + tx("حتى ", "until ") + P.fmtDate(u.until) : ""}${u.mustChange ? " · " + tx("لازم يغيّر كلمة السر", "Must change password") : ""}</div>
      ${u.role === "owner" ? `<span class="pill brand" style="justify-self:start">${P.esc(P.L(P.ROLES.owner.name))}</span>` : `<div class="row">
        <select class="input" data-u-role="${u.id}" style="width:auto" aria-label="${tx("الدور", "Role")}">${Object.entries(P.ROLES).filter(([k]) => k !== "owner").map(([k, r]) => `<option value="${k}" ${u.role === k ? "selected" : ""}>${P.esc(P.L(r.name))}</option>`).join("")}</select>
        <button class="btn sm" data-u-act="profile:${u.id}">${tx("النشاط", "Activity")}</button>
        <button class="btn sm" data-u-act="resetpw:${u.id}">${tx("غيّر كلمة السر", "Reset password")}</button>
        <button class="btn sm" data-u-act="reset2fa:${u.id}">${tx("أعد ضبط 2FA", "Reset 2FA")}</button>
        <button class="btn sm" data-u-act="${u.status === "suspended" ? "resume" : "suspend"}:${u.id}">${u.status === "suspended" ? tx("رجّع الحساب", "Reactivate") : tx("أوقف", "Suspend")}</button>
        <button class="btn sm ghost" style="color:var(--alert)" data-u-act="remove:${u.id}">${tx("احذف", "Remove")}</button></div>
        ${S.confirm === u.id ? `<div class="blk correction" style="margin:0"><b>${tx("تحذف هذا العضو؟", "Remove this member?")}</b><span>${tx("مقالاته تظل باسمه.", "Their articles stay under their name.")}</span><div class="row"><button class="btn sm danger" data-rm-yes="${u.id}">${tx("احذف", "Remove")}</button><button class="btn sm" data-rm-no>${tx("لا", "No")}</button></div></div>` : ""}
        ${S.sel === u.id ? `<ul class="check-list small">${[[tx("نشر مقال", "Published an article"), "2026-11-27T21:10"], [tx("عدّل ملف الإسكان", "Edited the housing file"), "2026-11-27T18:02"], [tx("رد على سؤال قارئ", "Answered a reader question"), "2026-11-26T11:40"]].map(([a, d]) => `<li><span class="st pass">✓</span>${a} · <span class="muted">${P.fmtDate(d, true)}</span></li>`).join("")}</ul>` : ""}`}
    </div>`).join("")}</div>`;
}
function roleDesc(k) {
  const r = P.ROLES[k]; if (!r) return "";
  const can = r.perms.length, all = Object.values(P.PERMS).flat().length;
  const top = r.perms.slice(0, 4).map(lbl).join("، ");
  return tx(`${can} من ${all} صلاحية: ${top}${r.perms.length > 4 ? "…" : ""}`, `${can} of ${all} permissions: ${top}${r.perms.length > 4 ? "…" : ""}`);
}
function rolesTab() {
  const r = P.ROLES[S.role], d = S.draft || (S.draft = [...r.perms]); const fixed = !!r.fixed;
  return `<div class="admin-split">
    <div class="stack" style="gap:8px"><div class="row" style="justify-content:space-between"><b>${tx("الأدوار", "Roles")}</b><button class="btn sm" data-new-role>${P.icon("plus")} ${tx("دور جديد", "New role")}</button></div>
      ${Object.entries(P.ROLES).map(([k, x]) => `<button class="work-row" style="grid-template-columns:1fr auto;text-align:start;font:inherit;color:inherit;cursor:pointer" data-pick-role="${k}" ${S.role === k ? 'aria-current="true"' : ""}>
        <span class="stack" style="gap:2px;min-width:0"><b style="font-size:.92rem">${P.esc(P.L(x.name))}</b><span class="small muted">${roleDesc(k)}</span></span><span class="pill">${staff.filter(u => u.role === k).length}</span></button>`).join("")}</div>
    <div class="ed-side stack">
      <section class="fcard"><div class="fhead">${P.esc(P.L(r.name))}${fixed ? `<span class="badge pill">${tx("ثابت · كل الصلاحيات", "Fixed · all permissions")}</span>` : `<span class="badge pill">${d.length}</span>`}</div><div class="fbody">
        ${r.custom ? `<div class="field"><div class="lab"><label for="rn">${tx("اسم الدور", "Role name")}</label></div><input class="input" id="rn" value="${P.esc(P.L(r.name))}"></div>` : ""}
        ${S.pending ? `<div class="blk correction" style="margin:0"><b>${tx("صلاحية حساسة", "Sensitive permission")}: ${lbl(S.pending)}</b><span>${tx("متأكد تعطيها لهذا الدور؟", "Give this to the role?")}</span><div class="row"><button class="btn sm danger" data-pend-yes>${tx("أعطها", "Grant")}</button><button class="btn sm" data-pend-no>${tx("لا", "No")}</button></div></div>` : ""}
        ${Object.entries(P.PERMS).map(([g, list]) => `<fieldset style="border:0;padding:0;margin:0;display:grid;gap:4px"><legend style="font-weight:700;font-size:.85rem;color:var(--muted);margin-bottom:4px">${GROUPS[g][P.lang === "ar" ? 0 : 1]}</legend>
          ${list.map(p => `<label class="row" style="min-height:40px;justify-content:space-between;border-bottom:1px solid var(--line);padding-block:4px"><span class="small">${lbl(p)}${SENSITIVE.includes(p) ? ` <span class="pill warn" style="padding:0 6px">${tx("حساس", "Sensitive")}</span>` : ""}${NEEDS[p] ? ` <span class="muted" style="font-size:.7rem">· ${tx("يحتاج", "needs")} ${NEEDS[p].map(lbl).join("، ")}</span>` : ""}</span>
            <input type="checkbox" data-perm="${p}" ${d.includes(p) ? "checked" : ""} ${fixed ? "disabled" : ""}></label>`).join("")}</fieldset>`).join("")}
      </div></section>
      ${fixed ? "" : `<div class="form-actions"><span class="save-state">${tx("يتطبق فورًا على كل من عنده هذا الدور", "Applies at once to everyone with this role")}</span><button class="btn sm primary" data-save-role>${tx("احفظ الدور", "Save role")}</button></div>`}
    </div></div>`;
}

P.page({
  kind: "admin", page: "admin-team", title: () => P.t("team"),
  render() {
    return `<div class="seg" role="tablist">${[["team", tx("الفريق", "Team")], ["roles", tx("الأدوار والصلاحيات", "Roles and permissions")]].map(([k, l]) => `<button role="tab" data-tab="${k}" aria-pressed="${S.tab === k}">${l}</button>`).join("")}</div>
      <p class="press-note">${tx("السوبر أدمن يعمل حسابات الفريق بنفسه. جرّب «اعرض كـ» فوق عشان تشوف لوحة التحكم بعين كل دور: القائمة تتغير، والصفحات اللي ما يقدر يدخلها تقول له إنه ما عنده صلاحية.", "The super admin creates team accounts. Try “View as” at the top to see the dashboard through each role: the menu changes, and pages they can't open say so.")}</p>
      ${S.tab === "team" ? teamTab() : rolesTab()}`;
  },
  after() {
    document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { S.tab = b.dataset.tab; P.rerender(); });
    // team
    const rr = () => { const ae = document.activeElement, id = ae && ae.id, pos = ae && ae.selectionStart; P.rerender(); if (id) { const n = document.getElementById(id); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { } } } };
    document.querySelector("[data-add]")?.addEventListener("click", () => { S.add = true; S.err = false; P.rerender(); document.getElementById("ad-n")?.focus(); });
    document.querySelector("[data-cancel-add]")?.addEventListener("click", () => { S.add = false; S.inv = { name: "", email: "", pw: "", show: false, role: "writer", until: "", mustChange: true }; P.rerender(); });
    [["ad-n", "name"], ["ad-e", "email"], ["ad-p", "pw"]].forEach(([id, k]) => { const el = document.getElementById(id); if (el) el.oninput = () => { S.inv[k] = el.value; rr(); }; });
    const iu = document.getElementById("iv-u"); if (iu) iu.onchange = () => S.inv.until = iu.value;
    document.querySelector("[data-pw-show]")?.addEventListener("click", () => { S.inv.show = !S.inv.show; P.rerender(); });
    document.querySelector("[data-pw-gen]")?.addEventListener("click", () => { S.inv.pw = genPw(); S.inv.show = true; P.rerender(); });
    document.querySelector("[data-pw-copy]")?.addEventListener("click", () => { navigator.clipboard?.writeText(S.inv.pw).catch(() => { }); P.toast(P.t("copied")); });
    document.querySelector("[data-must]")?.addEventListener("change", e => S.inv.mustChange = e.target.checked);
    document.querySelectorAll("[data-iv-role]").forEach(b => b.onclick = () => { S.inv.role = b.dataset.ivRole; P.rerender(); });
    document.querySelector("[data-create]")?.addEventListener("click", () => { const v = S.inv, dup = staff.some(u => u.email.toLowerCase() === v.email.trim().toLowerCase());
      const bad = !v.name.trim() ? "ad-n" : (!/^\S+@\S+\.\S+$/.test(v.email) || dup) ? "ad-e" : v.pw.length < 10 ? "ad-p" : null;
      if (bad) { S.err = true; P.rerender(); document.getElementById(bad)?.focus(); return; }
      staff.push({ id: "u" + Date.now(), name: { ar: v.name.trim(), en: v.name.trim() }, email: v.email.trim(), role: v.role, status: "active", last: "", tfa: false, until: v.until, mustChange: v.mustChange });
      S.add = false; S.err = false; S.inv = { name: "", email: "", pw: "", show: false, role: "writer", until: "", mustChange: true }; P.rerender();
      P.toast(tx("انعمل الحساب · سلّم الإيميل وكلمة السر للعضو", "Account created · hand the email and password to the member")); });
    document.querySelector("[data-reset-copy]")?.addEventListener("click", () => { navigator.clipboard?.writeText(S.reset.pw).catch(() => { }); P.toast(P.t("copied")); });
    document.querySelector("[data-reset-done]")?.addEventListener("click", () => { S.reset = null; P.rerender(); });
    document.querySelectorAll("[data-u-role]").forEach(s => s.onchange = () => { staff.find(u => u.id === s.dataset.uRole).role = s.value; P.rerender(); P.toast(tx("تغيّر الدور وتطبّق فورًا", "Role changed and applied at once")); });
    document.querySelectorAll("[data-u-act]").forEach(b => b.onclick = () => { const [a, id] = b.dataset.uAct.split(":"), u = staff.find(x => x.id === id);
      if (a === "suspend") { u.status = "suspended"; P.toast(tx("انوقف الحساب وطلع من كل الأجهزة", "Suspended and signed out everywhere")); }
      if (a === "resume") u.status = "active";
      if (a === "resetpw") { S.reset = { id, pw: genPw() }; u.mustChange = true; }
      if (a === "reset2fa") { u.tfa = false; P.toast(tx("بيضبط التحقق بخطوتين من جديد أول ما يدخل", "They'll set up 2FA again at next sign-in")); }
      if (a === "remove") S.confirm = id;
      if (a === "profile") S.sel = S.sel === id ? null : id;
      P.rerender(); });
    document.querySelector("[data-rm-no]")?.addEventListener("click", () => { S.confirm = null; P.rerender(); });
    document.querySelectorAll("[data-rm-yes]").forEach(b => b.onclick = () => { staff.splice(staff.findIndex(u => u.id === b.dataset.rmYes), 1); S.confirm = null; P.rerender(); });
    // roles
    document.querySelectorAll("[data-pick-role]").forEach(b => b.onclick = () => { S.role = b.dataset.pickRole; S.draft = null; S.pending = null; P.rerender(); });
    document.querySelector("[data-new-role]")?.addEventListener("click", () => { const k = "custom" + Date.now(); P.ROLES[k] = { name: { ar: tx("دور جديد", "دور جديد"), en: "New role" }, perms: [...P.ROLES[S.role].perms.filter(p => p !== "people")], custom: true }; S.role = k; S.draft = null; P.rerender(); document.getElementById("rn")?.focus(); });
    const rn = document.getElementById("rn"); if (rn) rn.oninput = () => { P.ROLES[S.role].name = { ar: rn.value, en: rn.value }; };
    document.querySelectorAll("[data-perm]").forEach(c => c.onchange = () => { const p = c.dataset.perm;
      if (c.checked) { if (SENSITIVE.includes(p)) { c.checked = false; S.pending = p; P.rerender(); return; } grant(p); }
      else { S.draft = S.draft.filter(x => x !== p && !(NEEDS[x] || []).includes(p)); }
      P.rerender(); });
    document.querySelector("[data-pend-yes]")?.addEventListener("click", () => { grant(S.pending); S.pending = null; P.rerender(); });
    document.querySelector("[data-pend-no]")?.addEventListener("click", () => { S.pending = null; P.rerender(); });
    document.querySelector("[data-save-role]")?.addEventListener("click", () => { P.ROLES[S.role].perms = [...S.draft]; P.saveRoles(); P.rerender(); P.toast(tx("انحفظ الدور · تطبّق على الكل", "Role saved · applied to everyone")); });
  }
});
function grant(p) { const add = [p, ...(NEEDS[p] || [])]; const before = S.draft.length; add.forEach(x => { if (!S.draft.includes(x)) S.draft.push(x); });
  if (S.draft.length - before > 1) P.toast(tx(`انضافت كمان: ${(NEEDS[p] || []).map(lbl).join("، ")}`, `Also turned on: ${(NEEDS[p] || []).map(lbl).join(", ")}`)); }
