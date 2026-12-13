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
function trip(k, v) {
  S.set.trip = { ...S.set.trip, [k]: v };
  save();
  render();
}
function fcst() {
  const t = S.set.trip || {},
    inc = +S.set.inc || 0,
    buf = +S.set.buf || 0,
    cost = +t.cost || 0,
    saved = +t.saved || 0,
    gap = (x, y) => Math.round((new Date(y) - new Date(x)) / 864e5),
    back = new Date(TD + "T00:00");
  back.setDate(back.getDate() - 89);
  // Trend: up to 90 days of spending. Debt payments are counted separately, and very
  // large single expenses are treated as one-offs that will not repeat.
  const from = iso(back),
    all = S.t.filter((x) => x.a < 0 && !x.tr && !x.xr && x.d >= from && x.d <= TD && !["Debt", "Repayment", "Loan"].includes(x.c)),
    big = inc ? inc * 0.3 : Infinity,
    rare = all.filter((x) => -x.a > big),
    usual = all.filter((x) => -x.a <= big),
    span = usual.length ? gap(usual.reduce((m, x) => (x.d < m ? x.d : m), TD), TD) + 1 : 0,
    days = Math.max(span, 30),
    cat = {};
  usual.forEach((x) => (cat[par(x.c)] = (cat[par(x.c)] || 0) - x.a / days));
  const daily = Object.values(cat).reduce((s, v) => s + v, 0),
    field = (label, type, val, set) =>
      `<label>${label}<input type="${type}"${type == "number" ? ' inputmode="decimal" min="0"' : ` min="${TD}"`} value="${esc(val || "")}" onchange="${set}"></label>`,
    form =
      field("Event date", "date", t.d, "trip('d',this.value)") +
      field("Event cost", "number", cost, "trip('cost',+this.value)") +
      field("Already saved for it", "number", saved, "trip('saved',+this.value)") +
      field("Monthly income", "number", inc, "S.set.inc=+this.value;save();render()") +
      field("Money to keep untouched", "number", buf, "S.set.buf=+this.value;save();render()"),
    card = (out) => `<div class="card"><b style="display:block">Forecast</b>${form}${out}</div>`;
  if (!t.d || t.d <= TD || !cost || !inc) return card("<p>Enter a future date, the cost and your monthly income.</p>");
  const n = gap(TD, t.d),
    cash = S.w.filter((w) => !w.x && !w.ar && w.k != "c" && w.k != "g").reduce((s, w) => s + wb(w), 0),
    income = ((inc * 12) / 365) * n,
    spend = daily * n,
    bills = S.bl.filter((b) => !b.done && !b.r && b.d <= t.d).reduce((s, b) => s + +b.a, 0),
    debts = lnl()
      .filter((l) => l.k == "d" && (!l.due || l.due <= t.d))
      .reduce((s, l) => s + Math.max(l.a - lpd0(l), 0), 0),
    end = cash + saved + income - spend - bills - debts,
    result = end - cost - buf;
  const fixed = /bill|utilit|rent|house|family|parent|insur|tuition|health|medic/i,
    fun = /entertain|shop|travel|vacation|leisure|hobb|game|gift|beauty|subscri|dining|coffee/i,
    tips = Object.entries(cat)
      .filter(([c]) => !fixed.test(c))
      .map(([c, v]) => ({ c, cut: fun.test(c) ? 0.5 : 0.15, v }))
      .map((x) => ({ ...x, gain: x.v * x.cut * n }))
      .filter((x) => x.gain >= 100)
      .sort((a, b) => b.gain - a.gain)
      .slice(0, 3),
    gain = tips.reduce((s, x) => s + x.gain, 0),
    after = result + gain,
    money = (v) => (v < 0 ? "−" : "") + "₱ " + f(Math.round(v)),
    line = (l, v) => `<div class="pr"><span>${l}</span><b>${money(v)}</b></div>`,
    head = (l) => `<div class="ph"><span>${l}</span></div>`;
  let out =
    `<p style="color:var(${result < 0 ? "--r" : "--pos"});font-weight:600">${result < 0 ? "Not yet. You would be short by " + money(-result) : "On track, with " + money(result) + " to spare"}.</p>` +
    head(`Projection to ${md(t.d)} · ${n} days`) +
    line("Money on hand", cash) +
    line("Already saved", saved) +
    line("Expected income", income) +
    line("Usual spending", -spend) +
    line("Bills and debts", -(bills + debts)) +
    line("Event cost", -cost) +
    line("Kept untouched", -buf) +
    line("<b>Projected result</b>", result);
  if (tips.length)
    out +=
      head("Tips") +
      tips.map((x) => line(`Cut ${esc(x.c)} by ${x.cut * 100}%<small>Spend about ₱ ${f(Math.round(x.v * 30 * (1 - x.cut)))} a month</small>`, x.gain)).join("") +
      line("<b>Result if you follow them</b>", after);
  if (after < 0) {
    const half = -after / Math.max(n / 15, 1),
      net = (inc * 12) / 365 - daily + gain / n;
    out += `<p>Still short. Find about ${money(half)} more per half month`;
    if (net > 0) {
      const later = new Date(t.d + "T00:00");
      later.setDate(later.getDate() + Math.ceil(-after / net));
      out += `, or move the event to around <b>${md(iso(later))}</b>`;
    }
    out += ".</p>";
  }
  out +=
    `<p class="pn">Based on ${span} days of spending. Repeating bills are assumed to be part of it.${span < 30 ? " History is short, so treat this as rough." : ""}` +
    (rare.length ? ` Left out ${rare.length} large one-off expense(s) totalling ₱ ${f(-rare.reduce((s, x) => s + x.a, 0))}.` : "") +
    "</p>";
  return card(out);
}
let PL = [];
// Manual mode keeps your ticks and amounts per pay period; anything untouched follows Auto.
const mkey = (x) => (S.set.per == "m" ? "m" : "h") + "|" + x.grp + "|" + x.n;
function mset(i, k, val) {
  const key = mkey(PL[i]);
  S.set.man = S.set.man || {};
  S.set.man[key] = { ...S.set.man[key], [k]: val };
  save();
  render();
}
function plan() {
  const sal = +S.set.sal || 0,
    mon = S.set.per == "m",
    len = mon ? 30 : 15,
    all = C.filter((c) => c[4] == "e").length,
    m = {},
    add = (n, v) => (m[n] = (m[n] || 0) + v);
  // 1. Every running budget, as listed on the Budget tab. An "all categories"
  // budget is a total cap, so it is left out when other budgets exist.
  const run = S.b.filter((b) => {
      const r = bpr(b);
      return r[0] <= TD && TD <= r[1];
    }),
    isAll = (b) => b.all || bcs(b).length >= all,
    cats = {};
  (run.some((b) => !isAll(b)) ? run.filter((b) => !isAll(b)) : run).forEach((b) => {
    const r = bpr(b),
      n = b.nm || b.c || bcs(b).join(", "),
      days = Math.round((new Date(r[1]) - new Date(r[0])) / 864e5) + 1,
      k = { w: len / 7, m: len / 30, q: len / 90, y: len / 360 }[b.per || "m"] || Math.min(1, len / days);
    cats[n] = (cats[n] || []).concat(bcs(b));
    add(n, b.m * k);
  });
  // Bills: due this pay period in full. In half-month mode, one due in the
  // following half is set aside at 50%.
  const bills = [];
  S.bl
    .filter((b) => !b.done)
    .forEach((b) => {
      const n = Math.max(1, Math.ceil((new Date(b.d) - new Date(TD)) / 864e5 / len));
      if (n > 30 / len) return;
      const want = b.a / n,
        k = Object.keys(cats).find((x) => cats[x].includes(b.c));
      if (k) m[k] = Math.max(0, m[k] - want);
      bills.push({ n: b.n || b.c, want });
    });
  // 2. Amount per pay period to finish debts and goals by their due dates.
  const parts = (d) => Math.max(1, Math.ceil((new Date(d) - new Date(TD)) / 864e5 / len)),
    due = (list) => {
      const open = list.filter((x) => !x.d).length;
      return list.map((x) => ({ n: x.n, want: Math.min(x.left, x.d ? x.left / parts(x.d) : (sal * 0.1) / open) }));
    },
    debts = due(
      lnl()
        .filter((l) => l.k == "d")
        .map((l) => ({ n: l.p, left: l.a - lpd0(l), d: l.due }))
        .filter((x) => x.left > 0),
    ),
    goals = due(
      S.w
        .filter((w) => w.k == "g" && !w.ar)
        .map((w) => ({ n: w.n, left: w.v - wb(w), d: w.ed > TD ? w.ed : "" }))
        .filter((x) => x.left > 0),
    );
  const items = Object.entries(m)
      .filter(([, v]) => v >= 1)
      .map(([n, v]) => ({
        n,
        want: v,
        o:
          (S.set.opt || {})[n] ??
          /entertain|shop|travel|vacation|leisure|hobb|game|gift|beauty|subscri|dining|coffee/i.test(n),
      })),
    sum0 = (l) => l.reduce((s, x) => s + x.want, 0),
    needs = items.filter((x) => !x.o),
    wants = items.filter((x) => x.o);
  // 3. Needs and debts first, then a 5% emergency fund, goals, optional spending.
  let left = sal - sum0(needs) - sum0(bills) - sum0(debts);
  const take = (list) => {
      const t = sum0(list),
        r = t ? Math.min(1, Math.max(left, 0) / t) : 0;
      left -= t * r;
      return list.map((x) => ({ ...x, v: x.want * r }));
    },
    full = (list) => list.map((x) => ({ ...x, v: x.want })),
    efMin = Math.min(Math.max(left, 0), sal * 0.05);
  left -= efMin;
  const g = take(goals),
    w = take(wants),
    ef = efMin + Math.max(left, 0),
    tag = (l, grp) => l.map((x) => ({ ...x, grp }));
  PL = [
    ...tag(full(needs), "Needs"),
    ...tag(full(bills), "Bills"),
    ...tag(full(debts), "Debt"),
    { n: "Emergency fund", v: ef, want: ef, grp: "Savings" },
    ...tag(g, "Savings"),
    ...tag(w, "Wants"),
  ].map((x) => ({ ...x, v: Math.round(x.v), want: Math.round(x.want) }));
  const manual = S.set.mode == "manual";
  if (manual)
    PL = PL.map((x) => {
      const o = (S.set.man || {})[mkey(x)] || {},
        on = !o.off,
        amt = o.amt ?? x.v;
      return { ...x, on, amt, v: on ? amt : 0, want: 0 };
    });
  const tot = PL.reduce((s, x) => s + x.v, 0),
    base = Math.max(sal, tot) || 1,
    pct = (v) => ((v / base) * 100).toFixed(1),
    PAL = ["#1f4e79", "#2a9d8f", "#e9c46a", "#f4a261", "#e76f51", "#8e7dbe", "#5b8fb9", "#90be6d", "#c9728a", "#6c757d", "#264653", "#b56576", "#bc6c25", "#457b9d", "#6a994e", "#adb5bd"],
    col = (i) => PAL[i % PAL.length];
  let out = "<p>Enter your salary to split it.</p>";
  if (sal) {
    let at = 0;
    const ring = PL.map((x, i) => {
        const p = (x.v / base) * 100,
          c = `<circle r="40" cx="50" cy="50" fill="none" stroke="${col(i)}" stroke-width="12" pathLength="100" stroke-dasharray="${p} 200" transform="rotate(${at * 3.6} 50 50)"/>`;
        at += p;
        return p > 0 ? c : "";
      }).join(""),
      sections = ["Needs", "Bills", "Debt", "Savings", "Wants"]
        .map((grp) => {
          const rows = PL.map((x, i) => ({ ...x, i })).filter((x) => x.grp == grp);
          if (!rows.length) return "";
          const sub = rows.reduce((s, x) => s + x.v, 0);
          return (
            `<div class="ph"><span>${grp}</span><span>${pct(sub)}% · ₱ ${f(sub)}</span></div>` +
            rows
              .map(
                (x) =>
                  `<div class="pr">${manual ? `<input type="checkbox" class="pc" aria-label="Include ${esc(x.n)}"${x.on ? " checked" : ""} onchange="mset(${x.i},'off',!this.checked)">` : ""}<i style="background:${col(x.i)}"></i><span>${esc(x.n)}${x.grp == "Needs" || x.grp == "Wants" ? `<a onclick="topt(${x.i})">${x.grp == "Wants" ? "Optional" : "Needed"}</a>` : ""}${x.v < x.want ? `<small>Target ₱ ${f(x.want)}</small>` : ""}</span><b>${manual ? `<input type="number" class="pa" inputmode="decimal" min="0" value="${x.amt}" aria-label="Amount for ${esc(x.n)}" onchange="mset(${x.i},'amt',Math.max(0,+this.value||0))">` : `₱ ${f(x.v)}`}<small>${pct(x.v)}%</small></b></div>`,
              )
              .join("")
          );
        })
        .join(""),
      short = tot - sal;
    out =
      `<svg viewBox="0 0 100 100" class="pg" role="img" aria-label="Salary split"><g transform="rotate(-90 50 50)">${ring}</g><text x="50" y="48" text-anchor="middle" font-size="10" font-weight="600" fill="currentColor">₱ ${f(sal)}</text><text x="50" y="58" text-anchor="middle" font-size="5" fill="currentColor" opacity=".6">this ${mon ? "month" : "half"}</text></svg>${sections}` +
      (manual
        ? `<div class="ph"><span>${short > 0 ? "Over by" : "Unallocated"}</span><span>₱ ${f(short)}</span></div><button class="btn" onclick="S.set.man={};save();render()">Reset to auto amounts</button>`
        : "") +
      (short > 0 && !manual
        ? `<p style="color:var(--r)">Short by ₱ ${f(short)}. Lower a budget or mark an item Optional.</p>`
        : "") +
      '<p class="pn">Guide: needs 50%, savings 20% or more, wants 30% or less.</p>';
  }
  return `<div class=card><b style="display:block">Salary planner</b><label>Mode<select onchange="S.set.mode=this.value;save();render()"><option value="auto">Auto-generate</option><option value="manual"${S.set.mode == "manual" ? " selected" : ""}>Manual</option></select></label><label>Pay period<select onchange="S.set.per=this.value;save();render()"><option value="h">Half month</option><option value="m"${mon ? " selected" : ""}>Monthly</option></select></label><label>Salary for this ${mon ? "month" : "half"}<input type=number inputmode=decimal min=0 value="${sal || ""}" onchange="S.set.sal=+this.value;save();render()"></label>${out}</div>`;
}
function home() {
  return home0() + smry();
}
function plv() {
  return plan();
}
