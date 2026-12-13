function smry() {
  const real = (t) => !t.tr && !t.xr && t.a < 0,
    [a, e] = rg(0),
    [pa, pb] = rg(-1),
    now = S.t.filter((t) => real(t) && t.d >= a && t.d <= TD),
    spent = -sum(now, (x) => 1),
    days = Math.round((new Date(TD) - new Date(a)) / 864e5) + 1,
    c = new Date(pa + "T00:00");
  c.setDate(c.getDate() + days - 1);
  const cut = iso(c) < pb ? iso(c) : pb,
    before = -sum(S.t, (t) => real(t) && t.d >= pa && t.d <= cut),
    g = {};
  now.forEach((t) => (g[par(t.c)] = (g[par(t.c)] || 0) - t.a));
  const top = Object.entries(g)
      .sort((x, y) => y[1] - x[1])
      .slice(0, 3),
    warn = S.b
      .map((b) => ({ b, r: bpr(b) }))
      .filter((x) => x.r[0] <= TD && TD <= x.r[1] && +x.b.m > 0)
      .map((x) => ({ n: bcs(x.b).join(", "), m: +x.b.m, s: bsp(x.b) }))
      .filter((x) => x.s >= x.m * 0.8),
    diff = spent - before,
    head = `<div class=sm-h><b>Spending summary</b><small>${md(a)} – ${md(e)}</small></div>`;
  if (!now.length)
    return `<div class="card sm">${head}<p style="margin:0;color:var(--m)">No spending logged this period. Tap + to add one.</p>${warn.map(smw).join("")}</div>`;
  return `<div class="card sm">${head}
<small>Spent so far</small><div class=sm-big>₱${f(spent)}</div>
<div class=sm-grid><div class=sm-box><small>Daily average</small><b>₱${f(Math.round(spent / days))}</b></div>${before ? `<div class=sm-box><small>vs same days last month</small><b class="${diff > 0 ? "exp" : "inc"}">${diff > 0 ? "▲" : "▼"} ₱${f(diff)}</b><small>${diff > 0 ? "more" : "less"} than last month</small></div>` : `<div class=sm-box><small>Last month</small><b>No data yet</b></div>`}</div>
<div class=sm-lab>Top categories</div>
${top.map(([n, v]) => `<div class=sm-cat>${ic(n, 36)}<div><div class=row><span>${esc(n)}</span><b>₱${f(v)}</b></div><div class=row><div class=bar style="flex:1"><i style="width:${Math.max(3, Math.round((v / spent) * 100))}%;background:var(--g)"></i></div><small style="min-width:34px;text-align:right">${Math.round((v / spent) * 100)}%</small></div></div></div>`).join("")}
${warn.length ? `<div class=sm-lab>Budget alerts</div>${warn.map(smw).join("")}` : ""}</div>`;
}
const smw = (w) =>
  `<div class="sm-w${w.s > w.m ? "" : " o"}"><span>⚠️</span><div><b>${esc(w.n)}</b><br>${w.s > w.m ? "Over budget by ₱" + f(w.s - w.m) : Math.round((w.s / w.m) * 100) + "% of budget used"}</div></div>`;
let VC = "";
function fcst() {
  const real = (t) => !t.tr && !t.xr && t.a < 0,
    [a, e] = rg(0),
    gap = (x, y) => Math.round((new Date(y) - new Date(x)) / 864e5),
    spent = -sum(S.t, (t) => real(t) && t.d >= a && t.d <= TD),
    past = [-1, -2, -3]
      .map((o) => rg(o))
      .map(([x, y]) => ({ s: -sum(S.t, (t) => real(t) && t.d >= x && t.d <= y), n: gap(x, y) + 1 }))
      .filter((m) => m.s > 0),
    days = past.reduce((s, m) => s + m.n, 0),
    rate = days ? past.reduce((s, m) => s + m.s, 0) / days : spent / (gap(a, TD) + 1),
    known =
      -sum(S.t, (t) => real(t) && t.d > TD && t.d <= e) +
      S.bl.filter((b) => !b.done && b.d <= e).reduce((s, b) => s + +b.a, 0),
    total = Math.round(spent + rate * gap(TD, e) + known),
    inc = +S.set.inc || 0,
    left = inc - total,
    buf = +S.set.buf || 0,
    free = left - buf,
    row = (l, v) => `<div class=row><span>${l}</span><b>${v}</b></div>`;
  let out = "<p>Enter your monthly income to see a forecast.</p>";
  if (inc) {
    out =
      row("Likely spending by " + md(e), "₱ " + f(total)) +
      row(left < 0 ? "Likely short by" : "Likely left over", "₱ " + f(left));
    if (+VC > 0)
      out +=
        free >= +VC
          ? `<p>✅ Yes, the vacation fits, with ₱ ${f(free - VC)} to spare.</p>`
          : `<p style="color:var(--r)">❌ Not this month. You would be short by ₱ ${f(VC - free)}.</p>`;
    out += `<small>${days ? "Based on your recent months" : "Based on this month only, so treat it as rough"}, plus unpaid bills.</small>`;
  }
  return `<div class=card><b>Forecast</b><label>Monthly income<input type=number inputmode=decimal min=0 value="${inc || ""}" onchange="S.set.inc=+this.value;save();render()"></label><label>Keep untouched (savings buffer)<input type=number inputmode=decimal min=0 value="${buf || ""}" onchange="S.set.buf=+this.value;save();render()"></label><label>Vacation cost<input type=number inputmode=decimal min=0 value="${esc(VC)}" onchange="VC=this.value;render()"></label>${out}</div>`;
}
function topt(i) {
  const x = PL[i];
  S.set.opt = S.set.opt || {};
  S.set.opt[x.n] = !x.o;
  save();
  render();
}
let PL = [];
function plan() {
  const sal = +S.set.sal || 0,
    mon = S.set.per == "m",
    len = mon ? 30 : 15,
    x2 = mon ? 2 : 1,
    all = C.filter((c) => c[4] == "e").length,
    used = new Set(),
    m = {},
    add = (n, v) => (m[n] = (m[n] || 0) + v);
  S.b.forEach((b) => {
    const r = bpr(b),
      cs = bcs(b);
    if (!(r[0] <= TD && TD <= r[1]) || cs.length >= all || cs.some((c) => used.has(c))) return;
    cs.forEach((c) => used.add(c));
    const k =
      { w: 15 / 7, m: 0.5, q: 1 / 6, y: 1 / 24 }[b.per || "m"] ||
      Math.min(1, 15 / (Math.round((new Date(r[1]) - new Date(r[0])) / 864e5) + 1));
    add(cs.filter((c) => par(c) == c || !cs.includes(par(c))).join(", "), b.m * k * x2);
  });
  const mo = [-1, -2, -3]
    .map((o) => rg(o))
    .map(([x, y]) => S.t.filter((t) => t.a < 0 && !t.tr && !t.xr && t.d >= x && t.d <= y))
    .filter((l) => l.length);
  mo.forEach((l) =>
    l.forEach((t) => {
      if (!used.has(t.c) && !["Debt", "Repayment", "Loan"].includes(t.c))
        add(par(t.c), -t.a / mo.length / (mon ? 1 : 2));
    }),
  );
  const end = new Date(TD + "T00:00");
  end.setDate(end.getDate() + len);
  S.bl
    .filter((b) => !b.done && b.d <= iso(end))
    .forEach((b) => {
      const k = Object.keys(m).find((n) => n.split(", ").includes(b.c) || n == par(b.c));
      if (k) m[k] = Math.max(0, m[k] - b.a);
      add("Bill: " + (b.n || b.c), +b.a);
    });
  const parts = (d) => Math.max(1, Math.ceil((new Date(d) - new Date(TD)) / 864e5 / len)),
    share = (list, label) => {
      const open = list.filter((x) => !x.d).length;
      list.forEach((x) =>
        add(label + x.n, Math.min(x.left, x.d ? x.left / parts(x.d) : (sal * 0.1) / open)),
      );
    };
  share(
    lnl()
      .filter((l) => l.k == "d")
      .map((l) => ({ n: l.p, left: l.a - lpd0(l), d: l.due }))
      .filter((x) => x.left > 0),
    "Debt: ",
  );
  share(
    S.w
      .filter((w) => w.k == "g" && !w.ar)
      .map((w) => ({ n: w.n, left: w.v - wb(w), d: w.ed > TD ? w.ed : "" }))
      .filter((x) => x.left > 0),
    "Save: ",
  );
  PL = Object.entries(m)
    .map(([n, v]) => ({
      n,
      v: Math.round(v),
      o:
        (S.set.opt || {})[n] ??
        /entertain|shop|travel|vacation|leisure|hobb|game|gift|beauty|subscri|dining|coffee/i.test(
          n,
        ),
    }))
    .filter((x) => x.v > 0)
    .sort((x, y) => x.o - y.o || y.v - x.v);
  const tot = PL.reduce((s, x) => s + x.v, 0),
    opt = PL.reduce((s, x) => s + (x.o ? x.v : 0), 0),
    rest = sal - tot;
  let out = "<p>Enter your salary to split it.</p>";
  if (sal)
    out =
      PL.map(
        (x, i) =>
          `<div class=row><span>${esc(x.n)} <a onclick="topt(${i})"><small>${x.o ? "Optional" : "Needed"}</small></a></span><b>₱ ${f(x.v)}</b></div>`,
      ).join("") +
      `<div class=row><span>${rest < 0 ? "Short by" : "Extra savings"}</span><b${rest < 0 ? ' style="color:var(--r)"' : ""}>₱ ${f(rest)}</b></div>` +
      (opt
        ? `<p>₱ ${f(opt)} is optional. Skip it and you can move it to the next ${mon ? "month" : "half"}.</p>`
        : "") +
      "<small>From your budgets, past spending, bills due within " +
      len +
      " days, debts and savings goals. Debts and goals without a date share 10% of salary per group. Tap Needed or Optional to change it.</small>";
  return `<div class=card><b>Salary planner</b><label>Pay period<select onchange="S.set.per=this.value;save();render()"><option value="h">Half month</option><option value="m"${mon ? " selected" : ""}>Monthly</option></select></label><label>Salary for this ${mon ? "month" : "half"}<input type=number inputmode=decimal min=0 value="${sal || ""}" onchange="S.set.sal=+this.value;save();render()"></label>${out}</div>`;
}
function home() {
  return home0() + smry();
}
function plv() {
  return plan() + fcst();
}
