const $ = (s) => document.querySelector(s),
  p = (n) => String(n).padStart(2, "0"),
  iso = (d) => d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()),
  TD = iso(new Date()),
  f = (n) => {
    n = Math.abs(n);
    return S.set.sh && n >= 1000
      ? (n / 1000).toLocaleString("en-PH", { maximumFractionDigits: 1 }) + " K"
      : n.toLocaleString("en-PH", {
          maximumFractionDigits: 2,
          minimumFractionDigits: Math.abs(n % 1) > 0.004 ? 2 : 0,
        });
  };
const C = [
  ["Bills & Utilities", "🧾", "#3a3a3c", "", "e"],
  ["Electricity Bill", "⚡", "#f2c744", "Bills & Utilities", "e"],
  ["Internet Bill", "🌐", "#3fb59a", "Bills & Utilities", "e"],
  ["Phone Bill", "📞", "#a8433a", "Bills & Utilities", "e"],
  ["Rentals", "🏠", "#1d3557", "Bills & Utilities", "e"],
  ["Water Bill", "💧", "#2a9fd6", "Bills & Utilities", "e"],
  ["Education", "🎓", "#3fb59a", "", "e"],
  ["Entertainment", "🎮", "#2a9fd6", "", "e"],
  ["Family", "🏡", "#3fb59a", "", "e"],
  ["Food & Beverage", "🍸", "#2f4858", "", "e"],
  ["Gifts & Donations", "🎁", "#3fb59a", "", "e"],
  ["Health & Fitness", "🩺", "#c0392b", "", "e"],
  ["Insurances", "🛡️", "#1d3557", "", "e"],
  ["Fees & Charges", "💳", "#c0392b", "", "e"],
  ["Investment", "📊", "#e0b030", "", "e"],
  ["Shopping", "🧺", "#2f4858", "", "e"],
  ["Transportation", "🚗", "#e0b030", "", "e"],
  ["Other Expense", "📦", "#2f4858", "", "e"],
  ["Salary", "💵", "#e0b030", "", "i"],
  ["Collect Interest", "％", "#e67e22", "", "i"],
  ["Other Income", "📦", "#2f4858", "", "i"],
  ["Debt", "⬇️", "#2a9fd6", "", "d"],
  ["Debt Collection", "🤝", "#12343b", "", "d"],
  ["Loan", "⬆️", "#ef5350", "", "d"],
  ["Repayment", "💰", "#12343b", "", "d"],
];
const cat = (n) => C.find((x) => x[0] == n),
  par = (n) => (cat(n) || [])[3] || n;
const FB = { Wallet: "👛", Total: "🌐", "Incoming transfer": "📥", "Outgoing transfer": "📤" },
  ic = (n, s = 44) => {
    const c = cat(n) || ["", FB[n] || "💱", "#2f4858"];
    return `<span class=ic style="width:${s}px;height:${s}px;font-size:${s / 2}px;background:${c[2]}">${em(c[1])}</span>`;
  };
const seed = () => ({
  w: [{ id: 1, n: "Cash", i: 0, x: 0 }],
  t: [],
  b: [],
  hide: 0,
  dark: "",
  ev: [],
  tv: 0,
  bl: [],
  cc: [],
  dw: 0,
  ln: [],
  th: "cream",
  sty: "p",
  qa: [],
  _v: 0,
  set: { sh: 0, df: "d/m/y", fw: 1, dm: 1, fm: 1, fut: 3, xr: 0, det: 0, ov: 0 },
});
let S = seed(),
  TK = "";
try {
  TK = localStorage.getItem("mmt") || "";
} catch (e) {}
const api = (u, m, b) => {
  const ac = new AbortController(),
    to = setTimeout(() => ac.abort(), 15000);
  return fetch("/api/" + u, {
    method: m || "GET",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + TK },
    body: b ? JSON.stringify(b) : undefined,
    signal: ac.signal,
  })
    .then((r) =>
      r.json().then(
        (j) => ({ ok: r.ok, s: r.status, j }),
        () => ({ ok: false, s: r.status, j: {} }),
      ),
    )
    .catch(() => ({ ok: false, s: 0, j: {}, net: 1 }))
    .finally(() => clearTimeout(to));
};
let tm;
let T = "h",
  P = 0,
  W = "all",
  A;
const ym = (o) => {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() + o);
  return iso(d).slice(0, 7);
};
const rg = (o, m = "m") => {
    const n = new Date();
    if (m == "w") {
      const w = new Date(
        n.getFullYear(),
        n.getMonth(),
        n.getDate() - ((n.getDay() - S.set.fw + 7) % 7) + 7 * o,
      );
      return [iso(w), iso(new Date(w.getFullYear(), w.getMonth(), w.getDate() + 6))];
    }
    if (m == "y") {
      let y = n.getFullYear();
      if (n.getMonth() + 1 < S.set.fm) y--;
      return [iso(new Date(y + o, S.set.fm - 1, 1)), iso(new Date(y + o + 1, S.set.fm - 1, 0))];
    }
    if (n.getDate() < S.set.dm) o--;
    const d = new Date(n.getFullYear(), n.getMonth() + o, 1);
    return [
      iso(new Date(d.getFullYear(), d.getMonth(), S.set.dm)),
      iso(new Date(d.getFullYear(), d.getMonth() + 1, S.set.dm - 1)),
    ];
  },
  tx = (o, m = "m") => {
    const [a, b] = rg(o, m);
    return S.t.filter((t) => t.d >= a && t.d <= b && (W == "all" || t.w == W));
  };
const sum = (a, fn) => a.filter(fn).reduce((s, x) => s + x.a, 0);
const wb = (w) => w.i + S.t.filter((t) => t.w == w.id && t.d <= TD).reduce((s, t) => s + t.a, 0),
  total = () => S.w.filter((w) => !w.x && !w.ar && w.k != "c").reduce((s, w) => s + wb(w), 0);
const row = (t) =>
  `<div class=li onclick="te(${t.id})">${ic(t.c)}<div>${esc(t.c)}${t.n ? `<br><small>${esc(t.n)}</small>` : ""}${S.set.det ? `<br><small>${esc((S.w.find((w) => w.id == t.w) || {}).n)} · ${fd(t.d)}</small>` : ""}</div><b class="${t.a < 0 ? "exp" : "inc"}">${f(t.a)}</b></div>`;
const wsel = () =>
  `<span class=pill onclick=wsw()>${ic(W == "all" ? "Total" : "Wallet", 22)} ${W == "all" ? "Total" : (S.w.find((w) => w.id == W) || {}).n} ▾</span>`;
const md = (d) =>
    new Date(d + "T00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  txa = (o, m = "m") => {
    const [a, b] = rg(o, m);
    return S.t.filter((t) => t.d >= a && t.d <= b);
  },
  wn = (id) => esc((S.w.find((w) => w.id == id) || {}).n || "?");
const topBud = () =>
  S.b
    .map((b, i) => ({ ...b, ix: i, r: bpr(b) }))
    .filter((b) => b.r[0] <= TD && TD <= b.r[1])
    .map((b) => ({ b, q: b.m > 0 ? bsp(b) / b.m : 0 }))
    .sort((a, b) => b.q - a.q)[0];
const ring = (p) => {
  const R = 34,
    Cc = 2 * Math.PI * R,
    d = Math.min(p, 1) * Cc;
  return `<svg viewBox="0 0 90 90" width="100" height="100"><circle cx="45" cy="45" r="${R}" fill="none" stroke-width="11" style="stroke:var(--tt);opacity:.16"/>${d > 1 ? `<circle cx="45" cy="45" r="${R}" fill="none" stroke-width="11" stroke-linecap="round" stroke-dasharray="${d} ${Cc - d}" transform="rotate(-90 45 45)" style="stroke:${p >= 1 ? "var(--r)" : "var(--tt)"}"/>` : ""}<text x="45" y="51" text-anchor="middle" font-size="19" font-weight="800" style="fill:var(--tt)">${Math.round(p * 100)}%</text></svg>`;
};
function qchips() {
  let L = (S.qa || []).filter((x) => cat(x.c) && aw().some((w) => w.id == x.w));
  if (!L.length && !(S.qa || []).length) {
    const n = {},
      since = iso(new Date(Date.now() - 90 * 864e5));
    S.t
      .filter(
        (t) =>
          t.d >= since &&
          t.a < 0 &&
          !t.tr &&
          !t.tf &&
          (cat(t.c) || [])[4] == "e" &&
          t.n != "Balance adjustment" &&
          aw().some((w) => w.id == t.w),
      )
      .forEach((t) => {
        const k = t.c + "|" + t.w;
        n[k] = (n[k] || 0) + 1;
      });
    L = Object.entries(n)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([k]) => {
        const i = k.lastIndexOf("|");
        return { c: k.slice(0, i), w: +k.slice(i + 1) };
      });
  }
  return L;
}
function qa(i) {
  const x = qchips()[i];
  if (!x) return;
  A = {
    k: (cat(x.c) || [])[4] || "e",
    w: x.w,
    to: (aw().find((w) => w.id != x.w) || aw()[0]).id,
    c: x.c,
    e: "",
    n: "",
    d: TD,
    x: 0,
    fe: 0,
    fa: "",
    fp: "f",
  };
  ad();
}
function qed() {
  const cu = (S.qa || []).length > 0,
    L = cu ? S.qa : qchips();
  sh(
    `<div class=row><b>Quick add chips</b><a onclick=cl()>✕</a></div><small>${cu ? "Your chips. Tap one on Home to start a transaction with that category and wallet filled in." : "Picked automatically from your most used category and wallet in the last 90 days. Add your own to replace them."}</small>${L.map((x, i) => `<div class=li>${ic(x.c, 34)}<div>${esc(x.c)} · ${wn(x.w)}</div>${cu ? `<a onclick="qdel(${i})">Remove</a>` : ""}</div>`).join("") || "<p><small>No chips yet. Add one below.</small></p>"}<small>Add a chip</small><select id=qc>${grp(
      "e",
    )
      .concat(grp("i"))
      .map((c) => `<option value="${q(c[0])}">${c[0]}</option>`)
      .join("")}</select><select id=qw>${aw()
      .map((w) => `<option value=${w.id}>${w.n}</option>`)
      .join(
        "",
      )}</select><button class=btn onclick=qadd()>Add chip</button>${cu ? `<button class=btn style="background:var(--l);color:var(--t)" onclick="S.qa=[];save();qed();render()">Back to automatic</button>` : ""}`,
  );
}
const qdel = (i) => {
    S.qa.splice(i, 1);
    save();
    qed();
    render();
  },
  qadd = () => {
    const x = { c: $("#qc").value, w: +$("#qw").value };
    if (!(S.qa || []).length) S.qa = qchips().map((y) => ({ ...y }));
    if (!S.qa.some((y) => y.c == x.c && y.w == x.w) && S.qa.length < 10) S.qa.push(x);
    save();
    qed();
    render();
  };
