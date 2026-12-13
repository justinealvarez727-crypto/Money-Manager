function home0() {
  const m = txa(0).filter((t) => !t.tr && !t.xr),
    sp = -sum(m, (x) => x.a < 0),
    inc = sum(m, (x) => x.a > 0),
    net = inc - sp,
    g = {};
  txa(0, HW)
    .filter((t) => !t.tr && !t.xr && t.a < 0)
    .forEach((t) => (g[par(t.c)] = (g[par(t.c)] || 0) - t.a));
  const tp = Object.entries(g).sort((a, b) => b[1] - a[1]),
    tt = tp.reduce((s, x) => s + x[1], 0),
    bg = topBud(),
    pc = bg ? Math.round(bg.q * 100) : 0,
    gl = aw()
      .filter((w) => w.k == "g")
      .sort((a, b) => ((a.ed || "9") < (b.ed || "9") ? -1 : 1))[0],
    dl = lnl(),
    left = (l) => Math.max(l.a - lpd0(l), 0),
    owe = dl.filter((l) => l.k == "d").reduce((s, l) => s + left(l), 0),
    due = dl.filter((l) => (l.k || "l") != "d").reduce((s, l) => s + left(l), 0),
    in7 = iso(new Date(Date.now() + 7 * 864e5)),
    bills = S.bl.filter((b) => !b.done).sort((a, b) => (a.d < b.d ? -1 : 1)),
    soon = bills.filter((b) => b.d <= in7),
    nb = soon[0] || bills[0],
    today = S.t.filter((t) => t.d == TD).sort((a, b) => b.id - a.id),
    w0 = W;
  W = "all";
  const ch = chart(HT == "s" ? -1 : 1);
  W = w0;
  const gp = gl && gl.v ? Math.max(0, Math.min(wb(gl) / gl.v, 1)) : 0;
  return `<div class=row style="align-items:flex-start"><div><h2 style="margin:0;font-size:30px">${new Date().toLocaleString("en-US", { month: "long" })}</h2><small>${bg ? `You are ${pc}% through your ${esc(bg.b.nm || bg.b.c)} budget` : S.t.length ? "₱ " + f(sp) + " spent so far this month" : "Tap + to add your first transaction"}</small></div><div class=row style="gap:8px"><a class=ibtn onclick=sr()>🔍</a><a class=ibtn onclick="T='a';render()">⚙️</a></div></div>
<div class=hero><small>Total balance</small><div class=hb>₱${S.hide ? "••••" : fb(total())} <span onclick="S.hide=!S.hide;save();render()" style="opacity:.6;vertical-align:middle">${eye(S.hide)}</span></div><div class=row style="margin-top:18px;align-items:flex-start"><div><small>Spent this month</small><div class=h3>₱${f(sp)}</div></div><div style="text-align:right"><small>Net this month</small><div class=h3 style="color:${net >= 0 ? "#8FF0C0" : "#FF9AA0"}">${net >= 0 ? "+" : "−"}₱${f(net)}</div></div></div></div>
<div class=bento>${bg ? `<div class="tile t1" onclick="T='b';render()" style="align-items:center;justify-content:center;text-align:center">${ring(bg.q)}<b style="margin-top:6px">${esc(bg.b.nm || bg.b.c)}</b></div>` : `<div class="tile t1" onclick="T='b';render();bnew()" style="align-items:center;justify-content:center;text-align:center"><div style="font-size:34px">🎯</div><b>Set a budget</b><small>Tap to create one</small></div>`}
<div class="tile t2" onclick=bw()><b>Bills due</b><div style="font-size:46px;font-weight:800;line-height:1.1;margin:10px 0 4px">${soon.length}</div><small>${nb ? `${soon.length ? "" : "Next: "}${esc(nb.n || nb.c)} · ${md(nb.d)}${nb.d < TD ? " · overdue" : ""}` : "No bills yet"}</small></div></div>
${gl ? `<div class="tile t3" onclick="T='s';render()" style="min-height:0"><div class=row><b>${esc(gl.n)}</b><b>₱${f(wb(gl))} / ₱${f(gl.v)}</b></div><div class=gbar><i style="width:${gp * 100}%"></i></div></div>` : `<div class="tile t3" onclick="T='s';render();sgn()" style="min-height:0"><b>Start a savings goal</b><small>Tap to create one</small></div>`}
<div class=bento style="margin-top:12px"><div class="tile tw" onclick="T='d';DK='d';render()"><small>You owe</small><b class=exp style="font-size:22px;font-weight:800">₱${f(owe)}</b></div><div class="tile tw" onclick="T='d';DK='l';render()"><small>Owed to you</small><b class=inc style="font-size:22px;font-weight:800">₱${f(due)}</b></div></div>
<div class=st>Quick add</div><div class=chips>${qchips()
    .map((x, i) => `<button class=chip onclick="qa(${i})">${esc(x.c)} · ${wn(x.w)}</button>`)
    .join("")}<button class="chip e" onclick=qed()>＋ Edit</button></div>
<div class=st>${today.length ? "Today" : "Recent"}</div><div class=card style="margin-top:0">${
    (today.length
      ? today
      : S.t
          .slice()
          .sort((a, b) => b.d.localeCompare(a.d) || b.id - a.id)
          .slice(0, 5)
    )
      .map(row)
      .join("") || "<small>No transactions yet</small>"
  }</div>
<div class=st>My wallets<a onclick=wv(1)>See all</a></div><div class=card style="margin-top:0">${aw()
    .map(
      (w) =>
        `<div class=li onclick="we(${w.id})">${wic(w, 40, "Wallet")}<div>${esc(w.n)}</div>${wl(w)}</div>`,
    )
    .join("")}</div>
<div class=st>Report this month<a onclick=rp()>See reports</a></div>
<div class=card style="margin-top:0"><div class=row><div onclick="HT='s';render()" style="flex:1;text-align:center;padding-bottom:6px;border-bottom:2px solid ${HT == "s" ? "var(--r)" : "var(--l)"}">Total spent<br><b class=exp>${f(sp)}</b></div><div onclick="HT='i';render()" style="flex:1;text-align:center;padding-bottom:6px;border-bottom:2px solid ${HT == "i" ? "var(--pos)" : "var(--l)"}">Total income<br><b class=inc>${f(inc)}</b></div></div>${ch}<small>● This month &nbsp; ┅ Previous 3-month average</small></div>
<div class=st>Top spending<a onclick=rp()>See details</a></div>
<div class=card style="margin-top:0"><div class=seg>${[
    ["w", "Week"],
    ["m", "Month"],
  ]
    .map(([k, l]) => `<b class="${HW == k ? "on" : ""}" onclick="HW='${k}';render()">${l}</b>`)
    .join("")}</div>${
    tp.length
      ? `<div class=row><div>${donut(tp.slice(0, 6), tt)}</div><div style="flex:1">${tp
          .slice(0, 4)
          .map(
            ([n, v]) =>
              `<div class=li>${ic(n, 32)}<div>${n}<br><small>₱ ${f(v)}</small></div><span class=exp>${Math.round((v / tt) * 100)}%</span></div>`,
          )
          .join("")}</div></div>`
      : '<p style="color:var(--m)">No spending yet</p>'
  }</div>`;
}
function txv() {
  const m =
      P == 9 ? S.t.filter((t) => t.d > TD && t.d <= fut() && (W == "all" || t.w == W)) : tx(P, PM),
    ib = sum(m, (x) => x.a > 0 && !x.tr && !x.xr),
    ob = -sum(m, (x) => x.a < 0 && !x.tr && !x.xr),
    d = {};
  m.forEach((t) => (d[t.d] = d[t.d] || []).push(t));
  return `<div class=row>${wsel()}<a onclick=sr()>🔍</a></div><div class=big style="font-size:26px">₱ ${fb(W == "all" ? total() : wb(S.w.find((w) => w.id == W)))}</div><div style="text-align:center;color:var(--m)">Balance</div>
<div class=seg>${[
    ["w", "Week"],
    ["m", "Month"],
    ["y", "Year"],
  ]
    .map(([k, l]) => `<b class="${PM == k ? "on" : ""}" onclick="PM='${k}';P=0;render()">${l}</b>`)
    .join(
      "",
    )}</div><div class=row style="margin:8px 0"><a onclick="P=P==9?0:P-1;render()">‹ Previous</a><b>${P == 9 ? "Future" : rl(P)}</b><a onclick="P=P==9?9:Math.min(P+1,0);render()">Next ›</a></div><div style="text-align:center;margin-bottom:6px"><a onclick="P=0;render()">This ${{ w: "week", m: "month", y: "year" }[PM]}</a> · <a onclick="P=9;render()">Future</a></div>
<div class=card><div class=row><span>${S.set.ov ? "Income" : "Inflow"}</span><b class=inc>${f(ib)}</b></div><div class=row><span>${S.set.ov ? "Expense" : "Outflow"}</span><b class=exp>${f(ob)}</b></div><div class=row><span></span><b>${f(ib - ob)}</b></div></div><button class=btn style="background:var(--soft);color:var(--g)" onclick=rp()>View report for this period</button>
${
  Object.keys(d)
    .sort()
    .reverse()
    .map(
      (k) =>
        `<div class=card><div class=row><b>${k.slice(8)} <small>${k == TD ? "Today" : fd(k)}</small></b><b>${f(d[k].reduce((s, t) => s + t.a, 0))}</b></div>${d[k].map(row).join("")}</div>`,
    )
    .join("") ||
  '<p style="text-align:center;color:var(--m)">No transactions yet. Tap + to add one.</p>'
}`;
}
function accv() {
  const std = matchMedia("(display-mode: standalone)").matches,
    R = [
      ["🐷", "Savings goals", "T='s';render()"],
      ["🤝", "Debts", "T='d';render()"],
      ["📊", "Reports", "rp()"],
      ["👛", "My Wallets", "wv(0)"],
      ["🧳", "Events & Travel Mode", "evw()"],
      ["🧾", "Bills", "bw()"],
      ["🗂️", "Categories", "T='c';render()"],
      ["🎨", "Settings & themes", "st()"],
      ["🔄", "Sync now", "syncNow()"],
      ["⬇️", "Export backup", "xb()"],
      ["⬆️", "Import backup", "ib()"],
      ...(std ? [] : [["📲", "Install app", "ia()"]]),
      ["🗑️", "Reset my data", "rsq()"],
      ["🚪", "Sign out", "so()"],
    ];
  return `<h2 style="margin:6px 4px">More</h2><div class=card><div class=row><small>Sync status</small><b>${syTxt()}</b></div></div><div class=card>${R.map(([i, l, fn]) => `<div class=li onclick="${fn}"><span style="font-size:20px;width:26px;text-align:center">${i}</span><div>${l}</div><span>›</span></div>`).join("")}</div><p><small>To install: on Android use Install app (or the browser menu, then Install app). On iPhone tap Share, then Add to Home Screen.</small></p>`;
}
function render() {
  $("#v").innerHTML = {
    p: plv,
    f: fcst,
    h: home,
    t: txv,
    b: budv,
    a: accv,
    c: catv,
    s: savv,
    l: lnv,
    d: dbt,
  }[T]();
  document
    .querySelectorAll("nav a")
    .forEach((a) =>
      a.classList.toggle("on", a.dataset.t == ({ h: 1, t: 1, b: 1, p: 1, f: 1 }[T] ? T : "a")),
    );
}
const sh = (h) => {
    $("#sh").innerHTML = "<div>" + h + "</div>";
    $("#sh").style.display = "block";
  },
  cl = () => {
    $("#sh").style.display = "none";
  };
function wv0() {
  sh(
    `<b>My Wallets</b>${aw()
      .map((w) => `<div class=li>${wic(w, 40, "Wallet")}<div>${w.n}</div>${wl(w)}</div>`)
      .join(
        "",
      )}<input id=wn placeholder="New wallet name"><select id=wk><option value=b>Basic wallet</option><option value=c>Credit wallet</option><option value=g>Goal wallet</option></select><input id=wi type=number placeholder="Initial balance / starting amount"><input id=wv2 type=number placeholder="Credit limit or goal value"><button class=btn onclick=wadd()>Add wallet</button>`,
  );
}
const wadd = () => {
  const n = $("#wn").value.trim();
  if (!n) return;
  const k = $("#wk").value;
  S.w.push({
    id: Date.now(),
    n,
    i: k == "c" ? 0 : +$("#wi").value || 0,
    x: k == "c" ? 1 : 0,
    k,
    v: +$("#wv2").value || 0,
    ic: PK.ic,
    co: PK.co,
    ls: +$("#wls").value || 0,
    sd: +$("#wsd").value || 0,
    dd: +$("#wdd").value || 0,
  });
  save();
  wv();
  render();
};
const cv0 = () =>
  sh(
    "<b>Categories</b>" +
      C.map(
        (c) =>
          `<div class=li style="padding-left:${c[3] ? 30 : 0}px">${ic(c[0], 36)}<div>${c[0]}</div></div>`,
      ).join(""),
  );

const del = (id) =>
    sh(
      `<b>Delete this transaction?</b><button class=btn style="background:var(--r)" onclick="dd(${id})">Delete</button>`,
    ),
  dd = (id) => {
    const t = S.t.find((x) => x.id == id);
    S.t = S.t.filter(
      (x) =>
        x.id != id &&
        !(t && t.tr && x.tr && Math.abs(x.id - id) == 1 && x.a == -t.a) &&
        !(t && t.tr && (x.tf == id || x.tf == id - 1)),
    );
    save();
    cl();
    render();
  };
const bnew0 = () =>
  sh(
    `<b>Add Budget</b><select id=bc>${C.filter((c) => c[4] == "e" && !c[3])
      .map((c) => `<option value="${q(c[0])}">${em(c[1])} ${c[0]}</option>`)
      .join(
        "",
      )}</select><input id=ba type=number placeholder="Amount (₱)"><button class=btn onclick=bsv()>Save</button>`,
  );
const bsv0 = () => {
  const m = +$("#ba").value,
    c = $("#bc").value;
  if (!m) return;
  const e = S.b.find((b) => b.c == c);
  e ? (e.m = m) : S.b.push({ c, m });
  save();
  cl();
  render();
};
const ks = { e: "Expense", i: "Income", d: "Debt/Loan", x: "Transfer" };
function add() {
  A = {
    k: "e",
    w: W == "all" ? (aw().find((x) => x.id == S.dw) || aw()[0]).id : W,
    to: (aw()[1] || aw()[0]).id,
    c: "",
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
function ad() {
  KT = A;
  KD = "am";
  KS = sv;
  const ty = A.k,
    o = grp(ty);
  if (ty != "x" && !o.some((c) => c[0] == A.c)) A.c = o[0][0];
  sh(`<div class=row><b>${A.id ? "Edit" : "Add"} transaction</b><a onclick=cl()>✕</a></div><div class=seg>${Object.keys(
    ks,
  )
    .map((k) => `<b class="${A.k == k ? "on" : ""}" onclick="A.k='${k}';ad()">${ks[k]}</b>`)
    .join("")}</div>
${wcard("w", ty == "x" ? "From wallet" : "Wallet")}
<div class=amt id=am>${A.e || 0}</div>
${ty == "x" ? `${wcard("to", "To wallet")}${fee()}` : `<div class=li onclick="cpk()" style="border:1px solid var(--l);border-radius:10px;padding:6px 10px;margin:4px 0">${ic(A.c, 32)}<div>${A.c}</div><span>›</span></div>`}
<input placeholder="Write note (use #tags)" value="${q(A.n)}" oninput="A.n=this.value"><input type=date value="${A.d}" onchange="A.d=this.value">${S.set.xr ? `<label class=row style="justify-content:flex-start">Exclude from report <input type=checkbox style="width:auto"${A.x ? " checked" : ""} onchange="A.x=+this.checked"></label>` : ""}
<div class=kp>${["C", "÷", "×", "⌫", "7", "8", "9", "−", "4", "5", "6", "+", "1", "2", "3", "=", "0", "000", ".", "✓"].map((k) => `<b onclick="kp('${k}')" ${k == "✓" ? 'style="background:var(--g);color:var(--gt)"' : ""}>${k}</b>`).join("")}</div>${A.id ? '<button class=btn style="background:var(--r)" onclick="del(A.id)">Delete</button>' : ""}`);
}
function ev() {
  const t =
    KT.e
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/[+\-*/.]+$/, "")
      .match(/\d*\.?\d+|[+\-*/]/g) || [];
  const a = [+t[0] || 0];
  for (let i = 1; i < t.length; i += 2) {
    const o = t[i],
      v = +t[i + 1];
    if (o == "*") a.push(a.pop() * v);
    else if (o == "/") a.push(a.pop() / (v || 1));
    else a.push(o, v);
  }
  let r = a[0];
  for (let i = 1; i < a.length; i += 2) r = a[i] == "+" ? r + a[i + 1] : r - a[i + 1];
  return r || 0;
}
function kp(x) {
  if (x == "C") KT.e = "";
  else if (x == "⌫") KT.e = KT.e.slice(0, -1);
  else if (x == "=") KT.e = "" + ev();
  else if (x == "✓") return KS();
  else KT.e += x;
  $("#" + KD).textContent = KT.e || 0;
}
function sv() {
  const a = Math.abs(ev());
  if (!a) return;
  const id = Date.now(),
    b = { w: A.w, n: A.n, d: A.d, ev: S.tv || 0, xr: A.x || 0 };
  if (A.k == "x") {
    if (A.w == A.to) return;
    if (A.id) S.t = S.t.filter((x) => x.id != A.id);
    S.t.push(
      { ...b, id, c: "Outgoing transfer", a: -a, tr: 1 },
      { ...b, id: id + 1, w: A.to, c: "Incoming transfer", a: a, tr: 1 },
    );
    const fa = +A.fa;
    if (A.fe && fa > 0)
      S.t.push({
        id: id + 2,
        w: A.fp == "t" ? A.to : A.w,
        c: "Fees & Charges",
        a: -fa,
        n: "Transfer fee",
        d: A.d,
        tf: id,
      });
  } else {
    const v = { ...b, id, c: A.c, a: A.k == "e" || ["Loan", "Repayment"].includes(A.c) ? -a : a };
    if (A.id) {
      const o = S.t.find((x) => x.id == A.id);
      v.id = A.id;
      v.ev = o.ev || 0;
      Object.assign(o, v);
    } else S.t.push(v);
  }
  save();
  cl();
  render();
}
const wl = (w) =>
  w.k == "c"
    ? `<span class=exp>Owed ₱ ${f(Math.min(wb(w), 0))}<br><small>Available ₱ ${f(w.v + Math.min(wb(w), 0))} · not in Total</small>${w.dd ? `<br><small>Due ${nd(w.dd)}${w.sd ? " · statement day " + w.sd : ""}${w.ls ? " · last statement ₱ " + f(w.ls) : ""}</small>` : ""}</span>`
    : w.k == "g"
      ? `<span>₱ ${fb(wb(w))} / ${f(w.v)}<br><small>${w.v ? Math.round((wb(w) / w.v) * 100) : 0}%${w.x ? " · not in Total" : ""}</small></span>`
      : `<span>₱ ${fb(wb(w))}${w.x ? "<br><small>Not in Total</small>" : ""}</span>`;
function sr() {
  sh(
    `<div class=row><b>Search</b><a onclick=cl()>✕</a></div><input id=sq placeholder="Search notes, #tags, categories, amounts" oninput="sf(this.value)"><div id=sres></div>`,
  );
  $("#sq").focus();
}
const sf = (q) => {
  q = q.toLowerCase();
  $("#sres").innerHTML = q
    ? S.t
        .filter(
          (t) =>
            (t.n || "").toLowerCase().includes(q) ||
            t.c.toLowerCase().includes(q) ||
            String(Math.abs(t.a)).includes(q),
        )
        .sort((a, b) => b.d.localeCompare(a.d))
        .slice(0, 50)
        .map(row)
        .join("") || "<small>No results</small>"
    : "";
};
function rp() {
  const m = tx(P == 9 ? 0 : P, PM).filter((t) => !t.tr && !t.xr),
    g = (ng) => {
      const o = {};
      m.filter((t) => (ng ? t.a < 0 : t.a > 0)).forEach(
        (t) => (o[par(t.c)] = (o[par(t.c)] || 0) + Math.abs(t.a)),
      );
      return Object.entries(o).sort((a, b) => b[1] - a[1]);
    },
    bl = (l, c) => {
      const tt = l.reduce((s, x) => s + x[1], 0);
      return `<b>${c ? "Income" : "Expense"}: ₱ ${f(tt)}</b>${l.map(([n, v]) => `<div class=li>${ic(n, 34)}<div>${n}<div class=bar><i style="width:${(v / tt) * 100}%;background:var(${c ? "--b" : "--r"})"></i></div></div><span>${Math.round((v / tt) * 100)}%</span></div>`).join("")}`;
    };
  sh(
    `<div class=row><b>Report ${rl(P == 9 ? 0 : P)}</b><a onclick=cl()>✕</a></div><div class=card>Net income <b>₱ ${f(sum(m, (x) => x.a))}</b></div><div class=card>${bl(g(0), 1)}</div><div class=card>${bl(g(1), 0)}</div>`,
  );
}
function dv() {
  const p = {},
    q = {};
  S.t.forEach((t) => {
    const n = t.n || "(no name)";
    if (t.c == "Debt" || t.c == "Repayment") p[n] = (p[n] || 0) + t.a;
    if (t.c == "Loan" || t.c == "Debt Collection") q[n] = (q[n] || 0) - t.a;
  });
  const L = (o, c) =>
    Object.entries(o)
      .filter(([, v]) => v > 0)
      .map(([n, v]) => `<div class=li><div>${n}</div><b class=${c}>₱ ${f(v)}</b></div>`)
      .join("") || '<p style="color:var(--m)">No transactions</p>';
  sh(
    `<div class=row><b>Debts</b><a onclick=cl()>✕</a></div><b>Payable</b>${L(p, "exp")}<br><b>Receivable</b>${L(q, "inc")}<small>Type the person's name in the note when adding a Debt or Loan.</small>`,
  );
}
const evs = () => S.ev.filter((e) => !e.done && (!e.e || e.e >= TD));
function evw() {
  PK = { ic: "⭐", co: "#2f4858" };
  const R = evs(),
    sp = (e) => -S.t.filter((t) => t.ev == e.id && !t.tr && !t.xr).reduce((s, t) => s + t.a, 0),
    L = (a, r) =>
      a
        .map(
          (e) =>
            `<div class=li>${wic(e, 40, "ic:star")}<div>${e.n}${S.tv == e.id ? " 🧳" : ""}<br><small>Spent ₱ ${f(sp(e))}${e.e ? " · ends " + e.e : ""}</small></div>${r ? `<a onclick="S.tv=S.tv==${e.id}?0:${e.id};save();evw()">Travel mode</a>&nbsp;<a onclick="fe(${e.id})">Finish</a>` : ""}</div>`,
        )
        .join("") || "<small>None</small>";
  sh(
    `<div class=row><b>Events</b><a onclick=cl()>✕</a></div><b>Running</b>${L(R, 1)}<br><b>Finished</b>${L(
      S.ev.filter((e) => !R.includes(e)),
      0,
    )}<input id=en placeholder="New event name"><input id=ee type=date>${pg()}<button class=btn onclick=eadd()>Add event</button>`,
  );
}
const eadd = () => {
    const n = $("#en").value.trim();
    if (!n) return;
    S.ev.push({ id: Date.now(), n, e: $("#ee").value, ic: PK.ic, co: PK.co });
    save();
    evw();
  },
  fe = (id) => {
    S.ev.find((e) => e.id == id).done = 1;
    if (S.tv == id) S.tv = 0;
    save();
    evw();
  };
function bw() {
  const B = S.bl.filter((b) => !b.done);
  sh(
    `<div class=row><b>Bills</b><a onclick=cl()>✕</a></div>${B.map((b) => `<div class=li>${ic(b.c)}<div>${b.n || b.c}<br><small>₱ ${f(b.a)} · due ${b.d}${b.r != "n" ? " · " + { d: "daily", w: "weekly", m: "monthly", y: "yearly" }[b.r] : ""}</small></div><a onclick="bp(${b.id})">Pay</a></div>`).join("") || "<small>No bills</small>"}<select id=bc2>${grp(
      "e",
    )
      .map((c) => `<option value="${q(c[0])}">${em(c[1])} ${c[0]}</option>`)
      .join(
        "",
      )}</select><input id=bn placeholder="Bill name"><input id=ba2 type=number placeholder="Amount"><input id=bd type=date value="${TD}"><select id=br><option value=n>No repeat</option><option value=d>Daily</option><option value=w>Weekly</option><option value=m>Monthly</option><option value=y>Yearly</option></select><button class=btn onclick=badd()>Add bill</button>`,
  );
}
const badd = () => {
  const a = +$("#ba2").value;
  if (!a) return;
  S.bl.push({
    id: Date.now(),
    n: $("#bn").value,
    c: $("#bc2").value,
    a,
    d: $("#bd").value,
    r: $("#br").value,
    w: aw()[0].id,
  });
  save();
  bw();
};
function bp(id) {
  const b = S.bl.find((x) => x.id == id);
  S.t.push({ id: Date.now(), w: b.w, c: b.c, a: -b.a, n: b.n, d: TD });
  if (b.r == "n") b.done = 1;
  else {
    const d = new Date(b.d + "T00:00");
    b.r == "d"
      ? d.setDate(d.getDate() + 1)
      : b.r == "w"
        ? d.setDate(d.getDate() + 7)
        : b.r == "m"
          ? d.setMonth(d.getMonth() + 1)
          : d.setFullYear(d.getFullYear() + 1);
    b.d = iso(d);
  }
  save();
  render();
  bw();
}
let RT = new URLSearchParams(location.search).get("reset") || "";
const fd = (d) => {
    const [y, m, a] = d.split("-");
    return S.set.df == "m/d/y" ? `${m}/${a}/${y}` : S.set.df == "y-m-d" ? d : `${a}/${m}/${y}`;
  },
  fut = () => {
    const d = new Date();
    d.setMonth(d.getMonth() + S.set.fut);
    return iso(d);
  };
const sel = (k, o, nm) =>
    `<select onchange="S.set.${k}=${nm ? "+" : ""}this.value;save();render()">${o.map(([v, l]) => `<option value="${v}" ${S.set[k] == v ? "selected" : ""}>${l}</option>`).join("")}</select>`,
  tg = (k, l) =>
    `<label class=row style="padding:10px 0">${l}<input type=checkbox style="width:auto" ${S.set[k] ? "checked" : ""} onchange="S.set.${k}=+this.checked;save();render()"></label>`;
function st() {
  const M = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  sh(
    `<div class=row><b>Settings</b><a onclick=cl()>✕</a></div>${thUI()}<small>Light / dark mode</small><select onchange="S.dark=this.value;applyTheme();save()">${[
      ["", "Auto"],
      ["light", "Light"],
      ["dark", "Dark"],
    ]
      .map(([v, l]) => `<option value="${v}" ${S.dark == v ? "selected" : ""}>${l}</option>`)
      .join(
        "",
      )}</select><small>Language</small><select><option>English</option></select><small>Money label style</small>${sel(
      "sh",
      [
        [0, "1,000"],
        [1, "Short (5 K)"],
      ],
      1,
    )}<small>Currency for Total wallet</small><select><option>PHP</option></select><small>Date format</small>${sel(
      "df",
      [
        ["d/m/y", "31/12/2026"],
        ["m/d/y", "12/31/2026"],
        ["y-m-d", "2026-12-31"],
      ],
    )}<small>First day of week</small>${sel(
      "fw",
      [
        [1, "Monday"],
        [0, "Sunday"],
      ],
      1,
    )}<small>First day of the month</small>${sel(
      "dm",
      Array.from({ length: 28 }, (_, i) => [i + 1, i + 1]),
      1,
    )}<small>First month of the year</small>${sel(
      "fm",
      M.map((m, i) => [i + 1, m]),
      1,
    )}<small>Future period</small>${sel(
      "fut",
      [
        [1, "1 month"],
        [3, "3 months"],
        [6, "6 months"],
        [12, "12 months"],
      ],
      1,
    )}${tg("xr", "Exclude from report option")}${tg("det", "Always show transaction details")}<small>Overview mode</small>${sel(
      "ov",
      [
        [0, "Show inflow/outflow"],
        [1, "Show income/expense"],
      ],
      1,
    )}`,
  );
}
function fp(m = "") {
  $("#v").innerHTML =
    `<div class=card style="margin-top:12vh"><h2>Reset password</h2><input id=lu type=email placeholder="Your email address"><small>${m}</small><button class=btn onclick=fr()>Send reset link</button><button class=btn style="background:var(--l);color:var(--t)" onclick=login()>Back</button></div>`;
  $("nav").style.display = "none";
}
async function fr() {
  await api("reset", "POST", { a: "request", u: $("#lu").value });
  fp("If that email has an account, a reset link is on its way.");
}
function np(m = "") {
  $("#v").innerHTML =
    `<div class=card style="margin-top:12vh"><h2>Choose a new password</h2><input id=lp type=password placeholder="New password (6+ characters)"><small style="color:var(--r)">${m}</small><button class=btn onclick=nc()>Save password</button></div>`;
  $("nav").style.display = "none";
}
async function nc() {
  const r = await api("reset", "POST", { a: "confirm", t: RT, p: $("#lp").value });
  if (!r.ok) return np(r.net ? "No internet connection." : r.j.error || "Something went wrong");
  RT = "";
  history.replaceState(0, "", "/");
  TK = r.j.token;
  try {
    localStorage.setItem("mmt", TK);
  } catch (e) {}
  boot();
}
const NB = C.length,
  aw = () => S.w.filter((w) => !w.ar),
  q = (s) => String(s).replace(/"/g, "&quot;");
function wv(o) {
  if (o !== undefined) WO = o;
  PK = { ic: "👛", co: "#2f4858" };
  const AR = S.w.filter((w) => w.ar),
    L = (w) =>
      `<div class=li onclick="we(${w.id})">${wic(w, 40, "Wallet")}<div>${w.n}${S.dw == w.id ? " ★" : ""}</div>${wl(w)}</div>`;
  sh(
    `<div class=row><b>My Wallets</b><a onclick=cl()>✕</a></div>${aw().map(L).join("")}${AR.length ? `<small>Archived</small>${AR.map(L).join("")}` : ""}${WO ? "" : `<input id=wn placeholder="New wallet name"><select id=wk><option value=b>Basic wallet</option><option value=c>Credit wallet</option><option value=g>Goal wallet</option></select><input id=wi type=number placeholder="Initial balance / starting amount"><input id=wv2 type=number placeholder="Credit limit or goal value"><input id=wls type=number placeholder="Last statement balance (credit)"><select id=wsd><option value=0>Statement day of month (credit)</option>${dop(0)}</select><select id=wdd><option value=0>Payment due day of month (credit)</option>${dop(0)}</select>${pg()}<button class=btn onclick=wadd()>Add wallet</button>`}`,
  );
}
function we(id, m = "") {
  const w = S.w.find((x) => x.id == id);
  WC = wb(w);
  PK = { ic: em(w.ic || "Wallet"), co: w.co || "#2f4858" };
  sh(
    `<div class=row><b>Edit wallet</b><a onclick=wv()>✕</a></div><input id=en2 value="${q(w.n)}"><small>${w.k == "c" ? "Credit limit" : w.k == "g" ? "Goal value" : "Initial balance"}</small><input id=ev2 type=number value="${w.k == "c" || w.k == "g" ? w.v : w.i}">${w.k == "g" ? `<small>Starting amount</small><input id=ei2 type=number value="${w.i}"><small>End date</small><input id=ed2 type=date value="${w.ed || ""}">` : ""}${w.k == "c" ? "" : `<label class=row style="padding:10px 0">Excluded from Total<input type=checkbox style="width:auto" id=ex ${w.x ? "checked" : ""}></label>`}${w.k == "c" ? `<small>Last statement balance</small><input id=wls type=number value="${w.ls || 0}"><small>Statement day of month</small><select id=wsd><option value=0>Not set</option>${dop(w.sd)}</select><small>Payment due day of month</small><select id=wdd><option value=0>Not set</option>${dop(w.dd)}</select>` : ""}<small>Adjust current balance</small><input id=eb type=number value="${wb(w)}"><select id=em2><option value=t>Record the difference as income or expense</option><option value=x>Record it, but keep it out of reports</option><option value=i>Change the starting balance only (no transaction)</option></select>${pg()}<small style="color:var(--r)">${m}</small><button class=btn onclick="ws(${id})">Save</button><button class=btn style="background:var(--l);color:var(--t)" onclick="wd(${id})">Set as default wallet</button><button class=btn style="background:var(--l);color:var(--t)" onclick="wa(${id})">${w.ar ? "Unarchive" : "Archive"}</button><button class=btn style="background:var(--r)" onclick="wx(${id})">Delete</button>`,
  );
}
const ws = (id) => {
    const w = S.w.find((x) => x.id == id),
      n = $("#en2").value.trim();
    if (!n) return we(id, "Enter a name");
    const v = +$("#ev2").value || 0;
    w.n = n;
    if (w.k == "c" || w.k == "g") w.v = v;
    else w.i = v;
    if (w.k == "g") {
      w.i = +$("#ei2").value || 0;
      w.ed = $("#ed2").value;
    }
    if ($("#ex")) w.x = +$("#ex").checked;
    w.ic = PK.ic;
    w.co = PK.co;
    if (w.k == "c") {
      w.ls = +$("#wls").value || 0;
      w.sd = +$("#wsd").value || 0;
      w.dd = +$("#wdd").value || 0;
    }
    adj(w);
    save();
    wv();
    render();
  },
  wd = (id) => {
    S.dw = id;
    save();
    we(id);
  },
  wa = (id) => {
    const w = S.w.find((x) => x.id == id);
    if (!w.ar && aw().length < 2) return we(id, "Keep at least one active wallet");
    w.ar = w.ar ? 0 : 1;
    save();
    wv();
    render();
  };
function wx(id) {
  if (S.w.length < 2) return we(id, "Keep at least one wallet");
  const w = S.w.find((x) => x.id == id),
    n = S.t.filter((t) => t.w == id).length;
  sh(
    `<b>Delete ${w.n}?</b><p>This also deletes its ${n} transaction(s). You can't undo this.</p><button class=btn style="background:var(--r)" onclick="wy(${id})">Delete wallet</button><button class=btn style="background:var(--l);color:var(--t)" onclick="we(${id})">Cancel</button>`,
  );
}
const wy = (id) => {
  S.t = S.t.filter((t) => t.w != id);
  S.w = S.w.filter((w) => w.id != id);
  S.bl.forEach((b) => {
    if (b.w == id) b.w = S.w[0].id;
  });
  if (W == id) W = "all";
  if (S.dw == id) S.dw = 0;
  save();
  wv();
  render();
};
const cv = () =>
  sh(
    `<div class=row><b>Categories</b><a onclick=cl()>✕</a></div><button class=btn onclick="cf(-1)">New category</button>` +
      C.map(
        (c, j) =>
          `<div class=li style="padding-left:${c[3] ? 30 : 0}px">${ic(c[0], 36)}<div>${c[0]}</div>${j >= NB ? `<a onclick="cf(${j - NB})">Edit</a>` : ""}</div>`,
      ).join(""),
  );
const EM = [
    "🍔",
    "☕",
    "🛒",
    "🎬",
    "✈️",
    "🏥",
    "🐶",
    "📚",
    "💼",
    "🎁",
    "🧴",
    "🔧",
    "⚽",
    "🎵",
    "🧾",
    "🏦",
    "🚌",
    "🍕",
    "💡",
    "📱",
    "🎨",
    "🧸",
    "🌱",
    "🚗",
  ],
  CO = ["#3fb59a", "#2a9fd6", "#e0b030", "#ef5350", "#2f4858", "#e67e22", "#8e44ad", "#c0392b"];
let CF;
function cf(i) {
  const c = i < 0 ? null : S.cc[i];
  CF = c
    ? { i, n: c[0], e: c[1], co: c[2], p: c[3], k: c[4], o: c[0] }
    : { i: -1, n: "", e: "❤️", co: CO[0], p: "", k: "e" };
  cd();
}
function cd(m = "") {
  sh(
    `<div class=row><b>${CF.i < 0 ? "New" : "Edit"} category</b><a onclick=cl()>✕</a></div><input placeholder="Category name" value="${q(CF.n)}" oninput="CF.n=this.value">${CF.i < 0 ? `<select onchange="CF.k=this.value;CF.p='';cd()"><option value=e ${CF.k == "e" ? "selected" : ""}>Expense</option><option value=i ${CF.k == "i" ? "selected" : ""}>Income</option></select>` : ""}${
      CF.k == "e"
        ? `<select onchange="CF.p=this.value"><option value="">No parent category</option>${C.filter(
            (c) => c[4] == "e" && !c[3] && c[0] != CF.o,
          )
            .map(
              (c) =>
                `<option value="${q(c[0])}" ${CF.p == c[0] ? "selected" : ""}>${c[0]}</option>`,
            )
            .join("")}</select>`
        : ""
    }<div class=row style="flex-wrap:wrap;justify-content:flex-start;max-height:190px;overflow:auto">${EP.map((e) => `<span onclick="CF.e='${e}';cd()" style="font-size:24px;padding:4px;border-radius:12px;${CF.e == e ? "outline:3px solid var(--g)" : ""}">${e}</span>`).join("")}</div><div class=row style="justify-content:flex-start">${CO.map((c) => `<span onclick="CF.co='${c}';cd()" style="width:30px;height:30px;border-radius:50%;background:${c};${CF.co == c ? "outline:3px solid var(--t)" : ""}"></span>`).join("")}</div><small style="color:var(--r)">${m}</small><button class=btn onclick=cs()>Save</button>${CF.i < 0 ? "" : `<button class=btn style="background:var(--r)" onclick=cx()>Delete</button>`}`,
  );
}
function cs() {
  const n = CF.n.trim();
  if (!n) return cd("Enter a name");
  if (C.some((c) => c[0].toLowerCase() == n.toLowerCase() && c[0] != CF.o))
    return cd("That name is already used");
  const c = [n, CF.e, CF.co, CF.k == "e" ? CF.p : "", CF.k];
  if (CF.i < 0) {
    S.cc.push(c);
    C.push(c);
  } else {
    const o = CF.o;
    S.cc[CF.i] = c;
    C[NB + CF.i] = c;
    if (o != n) {
      S.t.forEach((t) => {
        if (t.c == o) t.c = n;
      });
      S.b.forEach((b) => {
        if (b.c == o) b.c = n;
      });
      S.bl.forEach((b) => {
        if (b.c == o) b.c = n;
      });
      C.forEach((x) => {
        if (x[3] == o) x[3] = n;
      });
    }
  }
  save();
  cl();
  render();
}
function cx() {
  const o = CF.o,
    u =
      S.t.filter((t) => t.c == o).length +
      S.b.filter((b) => b.c == o).length +
      S.bl.filter((b) => b.c == o).length +
      C.filter((x) => x[3] == o).length;
  if (u) return cd("In use by " + u + " item(s). Move or delete them first.");
  S.cc.splice(CF.i, 1);
  C.splice(NB + CF.i, 1);
  save();
  cl();
  render();
}
const G = {
  "Bills & Utilities":
    '<path d="M5 3h14v18l-2.3-1.6L14.3 21 12 19.4 9.7 21 7.3 19.4 5 21z" fill="#fff"/><path d="M9 8h6M9 11h6" stroke="#3a3a3c" stroke-width="1.4"/><circle cx="12" cy="15.5" r="2" fill="#f6c945"/>',
  "Electricity Bill":
    '<path d="M5 3h14v18l-2.3-1.6L14.3 21 12 19.4 9.7 21 7.3 19.4 5 21z" fill="#fff"/><path d="M13 6l-4 6h3l-1 5 4-6h-3z" fill="#f6c945"/>',
  "Internet Bill":
    '<path d="M5 3h14v18l-2.3-1.6L14.3 21 12 19.4 9.7 21 7.3 19.4 5 21z" fill="#fff"/><circle cx="12" cy="12" r="4.5" fill="#3fb59a"/><path d="M7.5 12h9M12 7.5v9" stroke="#fff" stroke-width="1"/>',
  "Phone Bill":
    '<path d="M5 3h14v18l-2.3-1.6L14.3 21 12 19.4 9.7 21 7.3 19.4 5 21z" fill="#fff"/><path d="M9 8c0 5 3 8 7 8l1-2-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z" fill="#a8433a"/>',
  Rentals:
    '<path d="M5 3h14v18l-2.3-1.6L14.3 21 12 19.4 9.7 21 7.3 19.4 5 21z" fill="#fff"/><path d="M12 7l5 4.5V16H7v-4.5z" fill="#f08a24"/><rect x="11" y="12.5" width="2" height="3.5" fill="#1d3557"/>',
  "Water Bill":
    '<path d="M5 3h14v18l-2.3-1.6L14.3 21 12 19.4 9.7 21 7.3 19.4 5 21z" fill="#fff"/><path d="M12 7c2.5 3 3.5 4.5 3.5 6a3.5 3.5 0 01-7 0c0-1.5 1-3 3.5-6z" fill="#2a9fd6"/>',
  Education:
    '<path d="M12 6L2 11l10 5 10-5z" fill="#fff"/><path d="M6 13v4c3 2 9 2 12 0v-4l-6 3z" fill="#fff" opacity=".8"/><path d="M21 11v6" stroke="#f6c945" stroke-width="1.5"/>',
  Entertainment:
    '<rect x="3" y="8" width="18" height="10" rx="5" fill="#fff"/><path d="M8 11v4M6 13h4" stroke="#2a9fd6" stroke-width="1.6"/><circle cx="16" cy="12" r="1.2" fill="#ef5350"/><circle cx="18" cy="14.5" r="1.2" fill="#f6c945"/>',
  Family:
    '<path d="M12 4l9 8h-3v8H6v-8H3z" fill="#fff"/><rect x="10" y="14" width="4" height="6" fill="#ef5350"/>',
  "Food & Beverage":
    '<path d="M5 6h14l-7 8z" fill="#fff"/><path d="M12 14v6M8 20h8" stroke="#fff" stroke-width="1.6"/><circle cx="17" cy="5" r="2" fill="#ef5350"/>',
  "Gifts & Donations":
    '<rect x="4" y="10" width="16" height="10" fill="#fff"/><rect x="3" y="7" width="18" height="4" fill="#fff"/><path d="M12 7v13" stroke="#ef5350" stroke-width="2"/><path d="M12 7c-3-4-6 0-3 0M12 7c3-4 6 0 3 0" stroke="#ef5350" stroke-width="1.6" fill="none"/>',
  "Health & Fitness":
    '<rect x="3" y="7" width="18" height="13" rx="2" fill="#fff"/><path d="M9 7V5h6v2" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M12 10v7M8.5 13.5h7" stroke="#c0392b" stroke-width="2.4"/>',
  Insurances:
    '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z" fill="#fff"/><path d="M12 8v8M9 12h6" stroke="#1d3557" stroke-width="1.8"/>',
  Investment:
    '<rect x="3" y="4" width="18" height="13" rx="1.5" fill="#fff"/><path d="M6 14l4-4 3 3 5-6" stroke="#e0b030" stroke-width="2" fill="none"/><path d="M12 17v4M8 21h8" stroke="#fff" stroke-width="1.6"/>',
  Shopping:
    '<path d="M4 10h16l-2 10H6z" fill="#fff"/><path d="M8 10l3-5M16 10l-3-5" stroke="#f6c945" stroke-width="1.8"/>',
  Transportation:
    '<path d="M5 11l2-5h10l2 5v7H5z" fill="#fff"/><rect x="7" y="8" width="10" height="3" fill="#e0b030"/><circle cx="8" cy="15" r="1.4" fill="#ef5350"/><circle cx="16" cy="15" r="1.4" fill="#ef5350"/>',
  "Other Expense":
    '<path d="M12 3l8 4v10l-8 4-8-4V7z" fill="#e8c53a"/><path d="M12 11v10M4 7l8 4 8-4" stroke="#b8901a" stroke-width="1.2" fill="none"/>',
  "Other Income":
    '<path d="M12 3l8 4v10l-8 4-8-4V7z" fill="#e8c53a"/><path d="M12 11v10M4 7l8 4 8-4" stroke="#b8901a" stroke-width="1.2" fill="none"/>',
  Salary:
    '<rect x="2" y="7" width="20" height="11" rx="1.5" fill="#3fb59a"/><circle cx="12" cy="12.5" r="3" fill="#fff"/><path d="M12 10.8v3.4" stroke="#3fb59a" stroke-width="1.4"/>',
  "Collect Interest":
    '<path d="M6 18L18 6" stroke="#fff" stroke-width="2.4"/><circle cx="8" cy="8" r="2.6" fill="#fff"/><circle cx="16" cy="16" r="2.6" fill="#fff"/>',
  Debt: '<rect x="3" y="9" width="18" height="10" rx="1.5" fill="#3fb59a"/><circle cx="12" cy="14" r="2.6" fill="#fff"/><path d="M8 4h8M13 1.5L16 4l-3 2.5" stroke="#c0392b" stroke-width="1.8" fill="none"/>',
  Loan: '<rect x="3" y="9" width="18" height="10" rx="1.5" fill="#3fb59a"/><circle cx="12" cy="14" r="2.6" fill="#fff"/><path d="M16 4H8M11 1.5L8 4l3 2.5" stroke="#c0392b" stroke-width="1.8" fill="none"/>',
  "Debt Collection":
    '<path d="M2 14h6l4 1h5a1.5 1.5 0 010 3H11" stroke="#fff" stroke-width="1.8" fill="none"/><rect x="11" y="5" width="10" height="6" rx="1" fill="#3fb59a"/>',
  Repayment:
    '<path d="M9 5h6l-1.5 3c4 1.5 6 5 6 8 0 3-3 5-8 5s-8-2-8-5c0-3 2-6.5 6-8z" fill="#f2c744"/><path d="M12 11v7M10 13c0-1.5 4-1.5 4 0s-4 1.5-4 3 4 1.5 4 0" stroke="#12343b" stroke-width="1.2" fill="none"/>',
  Wallet:
    '<rect x="3" y="7" width="18" height="13" rx="2" fill="#f08a24"/><rect x="14" y="11" width="7" height="5" rx="1.5" fill="#c4620f"/><circle cx="16.5" cy="13.5" r="1" fill="#fff"/><path d="M4 7l12-3 1 3z" fill="#f6c945"/>',
  "Incoming transfer":
    '<rect x="3" y="7" width="18" height="13" rx="2" fill="#f08a24"/><rect x="14" y="11" width="7" height="5" rx="1.5" fill="#c4620f"/><circle cx="16.5" cy="13.5" r="1" fill="#fff"/><path d="M4 7l12-3 1 3z" fill="#f6c945"/><path d="M12 1v6M9.5 4.5L12 7l2.5-2.5" stroke="#4fc3f7" stroke-width="1.8" fill="none"/>',
  "Outgoing transfer":
    '<rect x="3" y="7" width="18" height="13" rx="2" fill="#f08a24"/><rect x="14" y="11" width="7" height="5" rx="1.5" fill="#c4620f"/><circle cx="16.5" cy="13.5" r="1" fill="#fff"/><path d="M4 7l12-3 1 3z" fill="#f6c945"/><path d="M12 7V1M9.5 3.5L12 1l2.5 2.5" stroke="#ff9d3b" stroke-width="1.8" fill="none"/>',
  Total:
    '<circle cx="12" cy="12" r="9" fill="#2f4858"/><path d="M3 12h18M12 3c-4 4-4 14 0 18M12 3c4 4 4 14 0 18" stroke="#3fb59a" stroke-width="1.5" fill="none"/><path d="M5 8h14M5 16h14" stroke="#e0b030" stroke-width="1.5"/>',
};
function wsw() {
  sh(
    `<div class=row><b>Select wallet</b><a onclick=cl()>✕</a></div><div class=li onclick="W='all';cl();render()">${ic("Total", 40)}<div>Total${W == "all" ? " ✓" : ""}</div><span>₱ ${fb(total())}</span></div>${aw()
      .map(
        (w) =>
          `<div class=li onclick="W=${w.id};cl();render()">${wic(w, 40, "Wallet")}<div>${w.n}${W == w.id ? " ✓" : ""}</div>${wl(w)}</div>`,
      )
      .join("")}`,
  );
}
Object.assign(G, {
  "ic:heart":
    '<path d="M12 20S4 14.5 4 9a4 4 0 018-1.5A4 4 0 0120 9c0 5.5-8 11-8 11z" fill="#fff"/>',
  "ic:fork":
    '<path d="M8 3v7a2 2 0 004 0V3M10 10v11M17 3c-2 2-2.5 5-2 8h2v10" stroke="#fff" stroke-width="1.8" fill="none"/>',
  "ic:coffee":
    '<path d="M5 9h11v5a5 5 0 01-5 5h-1a5 5 0 01-5-5z" fill="#fff"/><path d="M16 10h2a2 2 0 010 4h-2" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M8 3c-1 1 1 2 0 3M12 3c-1 1 1 2 0 3" stroke="#fff" stroke-width="1.2" fill="none"/>',
  "ic:cart":
    '<path d="M3 4h3l2 11h10l2-8H7" stroke="#fff" stroke-width="1.8" fill="none"/><circle cx="9" cy="19" r="1.6" fill="#fff"/><circle cx="17" cy="19" r="1.6" fill="#fff"/>',
  "ic:film":
    '<rect x="3" y="5" width="18" height="14" rx="2" fill="#fff"/><path d="M8 5v14M16 5v14M3 10h5M3 14h5M16 10h5M16 14h5" stroke="#666" stroke-width="1"/>',
  "ic:plane": '<path d="M2 14l8-3-3-7 2-1 6 7 6-2a2 2 0 011 3l-6 3 1 7-2 1-4-6-6 2z" fill="#fff"/>',
  "ic:cross":
    '<rect x="4" y="4" width="16" height="16" rx="3" fill="#fff"/><path d="M12 8v8M8 12h8" stroke="#c0392b" stroke-width="2.4"/>',
  "ic:paw":
    '<circle cx="7" cy="10" r="2" fill="#fff"/><circle cx="11" cy="6.5" r="2" fill="#fff"/><circle cx="16" cy="7.5" r="2" fill="#fff"/><circle cx="19" cy="12" r="1.8" fill="#fff"/><path d="M12 11c-3 0-6 4-4 7 1.5 2 6 .5 7.5 0 2-1 1-7-3.5-7z" fill="#fff"/>',
  "ic:book":
    '<path d="M12 6c-2-2-6-2-8-1v13c2-1 6-1 8 1 2-2 6-2 8-1V5c-2-1-6-1-8 1z" fill="#fff"/><path d="M12 6v13" stroke="#666" stroke-width="1"/>',
  "ic:case":
    '<rect x="3" y="8" width="18" height="12" rx="2" fill="#fff"/><path d="M9 8V6h6v2" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M3 13h18" stroke="#777" stroke-width="1.2"/>',
  "ic:ball":
    '<circle cx="12" cy="12" r="9" fill="#fff"/><path d="M12 3v18M3 12h18M6 5c4 4 4 10 0 14M18 5c-4 4-4 10 0 14" stroke="#666" stroke-width="1" fill="none"/>',
  "ic:music":
    '<path d="M9 17V6l10-2v11" stroke="#fff" stroke-width="1.8" fill="none"/><circle cx="7" cy="17" r="2.6" fill="#fff"/><circle cx="17" cy="15" r="2.6" fill="#fff"/>',
  "ic:bank":
    '<path d="M12 3L3 8h18z" fill="#fff"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" stroke="#fff" stroke-width="2"/>',
  "ic:bus":
    '<rect x="4" y="3" width="16" height="15" rx="3" fill="#fff"/><path d="M4 11h16" stroke="#666" stroke-width="1.2"/><circle cx="8" cy="15" r="1.3" fill="#666"/><circle cx="16" cy="15" r="1.3" fill="#666"/><path d="M7 18v3M17 18v3" stroke="#fff" stroke-width="2"/>',
  "ic:pizza":
    '<path d="M3 6c6-3 12-3 18 0l-9 15z" fill="#fff"/><circle cx="10" cy="9" r="1.3" fill="#e0452f"/><circle cx="14" cy="10" r="1.3" fill="#e0452f"/><circle cx="12" cy="14" r="1.3" fill="#e0452f"/>',
  "ic:bulb":
    '<path d="M12 3a6 6 0 00-3.5 11c.7.6 1 1.3 1 2h5c0-.7.3-1.4 1-2A6 6 0 0012 3z" fill="#fff"/><path d="M10 19h4M10.5 21h3" stroke="#fff" stroke-width="1.6"/>',
  "ic:mobile":
    '<rect x="7" y="2" width="10" height="20" rx="2" fill="#fff"/><circle cx="12" cy="18.5" r="1" fill="#666"/>',
  "ic:palette":
    '<path d="M12 3a9 9 0 000 18c2 0 2-2 1-3s0-3 2-3h3a3 3 0 003-3c0-5-4-9-9-9z" fill="#fff"/><circle cx="8" cy="10" r="1.3" fill="#ef5350"/><circle cx="12" cy="7" r="1.3" fill="#2a9fd6"/><circle cx="16" cy="9" r="1.3" fill="#f6c945"/>',
  "ic:plant":
    '<path d="M12 21v-9M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 14c0-3 2-5 6-5 0 3-2 5-6 5z" fill="#fff" stroke="#fff" stroke-width="1"/>',
  "ic:star":
    '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="#fff"/>',
  "ic:clock":
    '<circle cx="12" cy="12" r="9" fill="#fff"/><path d="M12 7v5l3 2" stroke="#666" stroke-width="1.8" fill="none"/>',
  "ic:camera":
    '<rect x="3" y="7" width="18" height="13" rx="2" fill="#fff"/><path d="M8 7l1.5-3h5L16 7" fill="#fff"/><circle cx="12" cy="13.5" r="3.5" fill="#666"/>',
  "ic:gym":
    '<path d="M3 10v4M6 8v8M18 8v8M21 10v4M6 12h12" stroke="#fff" stroke-width="2.2" fill="none"/>',
  "ic:umbrella":
    '<path d="M3 12a9 9 0 0118 0z" fill="#fff"/><path d="M12 12v7a2 2 0 004 0" stroke="#fff" stroke-width="1.8" fill="none"/>',
  "ic:cake":
    '<rect x="4" y="12" width="16" height="8" rx="1.5" fill="#fff"/><path d="M4 15c3 2 5-2 8 0s5-2 8 0" stroke="#e0452f" stroke-width="1.4" fill="none"/><path d="M8 12V9M12 12V8M16 12V9" stroke="#fff" stroke-width="1.8"/>',
  "ic:key":
    '<circle cx="8" cy="12" r="4" fill="#fff"/><path d="M12 12h9M18 12v4M21 12v3" stroke="#fff" stroke-width="2" fill="none"/>',
  "ic:shirt": '<path d="M8 3l-5 4 3 3 2-1v12h8V9l2 1 3-3-5-4a4 4 0 01-8 0z" fill="#fff"/>',
  "ic:scissors":
    '<circle cx="6" cy="18" r="2.8" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="6" cy="6" r="2.8" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M8 8l13 10M8 16L21 6" stroke="#fff" stroke-width="1.6"/>',
  "ic:pump":
    '<rect x="4" y="3" width="10" height="18" rx="1.5" fill="#fff"/><rect x="6" y="6" width="6" height="4" fill="#666"/><path d="M14 8h3l2 2v8a1.5 1.5 0 01-3 0v-4h-2" stroke="#fff" stroke-width="1.6" fill="none"/>',
  "ic:beer":
    '<rect x="5" y="6" width="10" height="14" rx="1.5" fill="#fff"/><path d="M15 9h3a2 2 0 012 2v3a2 2 0 01-2 2h-3" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M5 6c0-3 5-3 5-1 0-2 5-2 5 1" fill="#fff"/>',
  "ic:piggy":
    '<path d="M5 12a7 5 0 0113-3l3-1-1 4c1 1 1 3 0 4l-1 3h-3v-2H9v2H6l-1-3a4 4 0 010-4z" fill="#fff"/><circle cx="16" cy="11" r="1" fill="#666"/>',
  "ic:gem":
    '<path d="M12 21L2 9l4-5h12l4 5z" fill="#fff"/><path d="M2 9h20M8 9l4 12 4-12M6 4l2 5M18 4l-2 5" stroke="#666" stroke-width=".9" fill="none"/>',
  "ic:rocket":
    '<path d="M12 2c4 2 6 7 5 12l-2 2H9l-2-2c-1-5 1-10 5-12z" fill="#fff"/><circle cx="12" cy="9" r="2" fill="#666"/><path d="M9 16l-2 5 3-2M15 16l2 5-3-2" stroke="#fff" stroke-width="1.6" fill="none"/>',
  "ic:tree":
    '<path d="M12 3l6 8h-3l4 6H5l4-6H6z" fill="#fff"/><rect x="11" y="17" width="2" height="4" fill="#fff"/>',
  "ic:home":
    '<path d="M12 3l9 8h-3v9H6v-9H3z" fill="#fff"/><rect x="10" y="14" width="4" height="6" fill="#666"/>',
  "ic:bike":
    '<circle cx="6" cy="16" r="4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="18" cy="16" r="4" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M6 16l4-8h5l3 8M10 8l3 8" stroke="#fff" stroke-width="1.8" fill="none"/>',
  "ic:wifi":
    '<path d="M2 9a14 14 0 0120 0M5 13a9 9 0 0114 0M8.5 16.5a4 4 0 017 0" stroke="#fff" stroke-width="2" fill="none"/><circle cx="12" cy="20" r="1.5" fill="#fff"/>',
  "ic:fire":
    '<path d="M12 2c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#fff"/>',
});
const IK = Object.keys(G).filter((k) => k.startsWith("ic:"));
let PK = { ic: "👛", co: "#2f4858" };
const wic = (o, z, d) =>
    `<span class=ic style="width:${z}px;height:${z}px;font-size:${z / 2}px;background:${o.co || "#2f4858"}">${em(o.ic || d)}</span>`,
  dop = (v) =>
    Array.from(
      { length: 28 },
      (_, i) => `<option value=${i + 1} ${v == i + 1 ? "selected" : ""}>${i + 1}</option>`,
    ).join(""),
  nd = (d) => {
    const n = new Date();
    return iso(new Date(n.getFullYear(), n.getMonth() + (n.getDate() <= d ? 0 : 1), d));
  },
  pk = (k, el) => {
    PK.ic = k;
    document.querySelectorAll(".ip").forEach((x) => (x.style.outline = ""));
    el.style.outline = "3px solid var(--g)";
  },
  pc = (c, el) => {
    PK.co = c;
    document.querySelectorAll(".pc").forEach((x) => (x.style.outline = ""));
    el.style.outline = "3px solid var(--t)";
    document.querySelectorAll(".ip .ic").forEach((x) => (x.style.background = c));
  },
  pg = () =>
    `<small>Icon</small><div class=row style="flex-wrap:wrap;justify-content:flex-start;max-height:190px;overflow:auto">${EP.map((e) => `<span class=ip onclick="pk('${e}',this)" style="font-size:24px;padding:4px;border-radius:12px;${PK.ic == e ? "outline:3px solid var(--g)" : ""}">${e}</span>`).join("")}</div><div class=row style="justify-content:flex-start;margin:6px 0">${["#2f4858", ...CO].map((c) => `<span class=pc onclick="pc('${c}',this)" style="width:28px;height:28px;border-radius:50%;background:${c};${PK.co == c ? "outline:3px solid var(--t)" : ""}"></span>`).join("")}</div>`;
function te(id) {
  const t = S.t.find((x) => x.id == id);
  if (t.tr)
    return sh(
      `<b>Delete this transfer?</b><button class=btn style="background:var(--r)" onclick="dd(${id})">Delete</button>`,
    );
  A = {
    id,
    k: (cat(t.c) || [])[4] || "e",
    w: t.w,
    to: aw()[0].id,
    c: t.c,
    e: String(Math.abs(t.a)),
    n: t.n,
    d: t.d,
    x: t.xr || 0,
  };
  ad();
}
let PM = "m";
const rl = (o) => {
  const [a, b] = rg(o, PM);
  return fd(a) + " – " + fd(b);
};
const EMJ = {
    Wallet: "👛",
    "ic:heart": "❤️",
    "ic:fork": "🍴",
    "ic:coffee": "☕",
    "ic:cart": "🛒",
    "ic:film": "🎬",
    "ic:plane": "✈️",
    "ic:cross": "🏥",
    "ic:paw": "🐾",
    "ic:book": "📚",
    "ic:case": "💼",
    "ic:ball": "⚽",
    "ic:music": "🎵",
    "ic:bank": "🏦",
    "ic:bus": "🚌",
    "ic:pizza": "🍕",
    "ic:bulb": "💡",
    "ic:mobile": "📱",
    "ic:palette": "🎨",
    "ic:plant": "🌱",
    "ic:star": "⭐",
    "ic:clock": "🕐",
    "ic:camera": "📷",
    "ic:gym": "🏋️",
    "ic:umbrella": "☂️",
    "ic:cake": "🎂",
    "ic:key": "🔑",
    "ic:shirt": "👕",
    "ic:scissors": "✂️",
    "ic:pump": "⛽",
    "ic:beer": "🍺",
    "ic:piggy": "🐷",
    "ic:gem": "💎",
    "ic:rocket": "🚀",
    "ic:tree": "🌲",
    "ic:home": "🏠",
    "ic:bike": "🚲",
    "ic:wifi": "📶",
    "ic:fire": "🔥",
  },
  em = (k) => EMJ[k] || k,
  EP = [
    ...new Set([
      ...Object.values(EMJ).slice(1),
      ...[
        "🍔",
        "🍟",
        "🌮",
        "🍜",
        "🍣",
        "🥗",
        "🍎",
        "🥦",
        "🍰",
        "🍩",
        "🍫",
        "🥤",
        "🍷",
        "🥂",
        "🛍️",
        "👗",
        "👟",
        "👜",
        "💄",
        "💍",
        "⌚",
        "🎧",
        "💻",
        "🖥️",
        "🎮",
        "🎲",
        "🎤",
        "🎸",
        "🎹",
        "🏀",
        "🏈",
        "🎾",
        "⛳",
        "🏊",
        "🧘",
        "🚴",
        "🚕",
        "🚇",
        "🚆",
        "🛵",
        "⛵",
        "🏨",
        "🏖️",
        "🏔️",
        "🎡",
        "🎟️",
        "💐",
        "🧸",
        "👶",
        "🍼",
        "🐶",
        "🐱",
        "🐟",
        "🌳",
        "🔧",
        "🔨",
        "🧹",
        "🧺",
        "🧼",
        "🛁",
        "🛏️",
        "🪑",
        "💊",
        "🦷",
        "👓",
        "✏️",
        "🎓",
        "🏫",
        "💰",
        "💵",
        "💳",
        "🏧",
        "📈",
        "📉",
        "🧾",
        "📦",
        "🚚",
        "✉️",
        "📞",
        "🕯️",
        "⚡",
        "💧",
        "🚿",
        "♻️",
        "⛪",
        "🕌",
        "🎯",
        "🏡",
        "🎒",
        "🧳",
        "🗺️",
        "🚁",
        "🏍️",
        "🛒",
        "🧴",
        "🪥",
        "💈",
        "🧵",
        "🪴",
        "🔌",
        "📺",
        "🖨️",
        "📷",
        "🔔",
      ],
    ]),
  ];
let HT = "s",
  HW = "m",
  IP;
addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  IP = e;
  if (T == "a") render();
});
const ia = async () => {
  if (IP) {
    IP.prompt();
    IP = null;
    return;
  }
  const ua = navigator.userAgent,
    inapp = /FBAN|FBAV|Messenger|Instagram|Line\/|; wv\)/.test(ua),
    ios = /iPhone|iPad|iPod/.test(ua);
  sh(
    `<div class=row><b>Install the app</b><a onclick=cl()>✕</a></div>${inapp ? "<p><b>You seem to be inside another app (like Messenger or Facebook).</b> Open this page in Chrome or Safari first. The install option is not available inside other apps.</p>" : ""}<p>${ios ? "On iPhone: open this page in <b>Safari</b>, tap the <b>Share</b> button, then <b>Add to Home Screen</b>." : "On Android: open this page in <b>Chrome</b>, tap the <b>⋮</b> menu, then <b>Install app</b> (or <b>Add to Home screen</b>)."}</p><button class=btn onclick=chk()>Run install check</button><div id=ck style="margin-top:8px"></div><small>If you do not see the option, reload the page once and try again.</small>`,
  );
};
const eye = (h) =>
  `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>${h ? '<path d="M4 4l16 16"/>' : ""}</svg>`;
const grp = (t) =>
  C.filter((c) => c[4] == t && !c[3]).flatMap((p) => [p, ...C.filter((c) => c[3] == p[0])]);
function catv() {
  const sec = (t, l) =>
    `<small>${l}</small>` +
    grp(t)
      .map((c) => {
        const x = C.indexOf(c);
        return `<div class=li style="padding-left:${c[3] ? 30 : 0}px">${ic(c[0], 36)}<div>${c[0]}</div>${x >= NB ? `<a onclick="cf(${x - NB})">Edit</a>` : ""}</div>`;
      })
      .join("");
  return `<div class=row><a onclick="T='a';render()" style="font-size:24px;text-decoration:none">←</a><h2 style="margin:6px">Categories</h2><a onclick="cf(-1)">+ New</a></div><div class=card>${sec("e", "EXPENSE")}${sec("i", "INCOME")}${sec("d", "DEBT / LOAN")}</div>`;
}
const dd0 = (a, b) => Math.round((new Date(a) - new Date(b)) / 864e5);
const cum = (o, sg) => {
  const [a, b] = rg(o),
    v = Array(dd0(b, a) + 1).fill(0);
  S.t
    .filter(
      (t) =>
        !t.tr &&
        !t.xr &&
        t.d >= a &&
        t.d <= b &&
        (sg < 0 ? t.a < 0 : t.a > 0) &&
        (W == "all" || t.w == W),
    )
    .forEach((t) => {
      v[dd0(t.d, a)] += Math.abs(t.a);
    });
  for (let i = 1; i < v.length; i++) v[i] += v[i - 1];
  return v;
};
function chart(sg) {
  const [a, b] = rg(0),
    cur = cum(0, sg),
    L = cur.length,
    td = Math.max(0, Math.min(dd0(TD, a), L - 1)),
    pv = [1, 2, 3].map((k) => cum(-k, sg)),
    avg = Array.from(
      { length: L },
      (_, i) => pv.reduce((s, v) => s + v[Math.min(i, v.length - 1)], 0) / 3,
    ),
    mx = Math.max(1, ...cur.slice(0, td + 1), ...avg),
    X = (i) => 10 + (i * 280) / Math.max(L - 1, 1),
    Y = (v) => 110 - (v / mx) * 95,
    pth = (arr, n) =>
      arr
        .slice(0, n + 1)
        .map((v, i) => (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1))
        .join(" "),
    c = sg < 0 ? "#E5484D" : "#1E9E6A";
  return `<svg viewBox="0 0 300 125" width="100%"><path d="${pth(avg, L - 1)}" stroke="#bbb" stroke-dasharray="4 3" fill="none" stroke-width="1.5"/><path d="${pth(cur, td)} L${X(td)} 110 L${X(0)} 110z" fill="${c}22"/><path d="${pth(cur, td)}" stroke="${c}" stroke-width="2" fill="none"/><circle cx="${X(td)}" cy="${Y(cur[td])}" r="3.5" fill="#fff" stroke="${c}" stroke-width="2"/><text x="10" y="123" font-size="9" fill="#999">${fd(a)}</text><text x="290" y="123" font-size="9" fill="#999" text-anchor="end">${fd(b)}</text></svg>`;
}
function donut(l, tot) {
  let o = 0;
  const R = 40,
    Cc = 2 * Math.PI * R;
  return `<svg viewBox="0 0 100 100" width="110">${l
    .map(([n, v]) => {
      const d = (v / tot) * Cc,
        e = `<circle cx="50" cy="50" r="${R}" fill="none" stroke="${(cat(n) || ["", "", "#888"])[2]}" stroke-width="16" stroke-dasharray="${d} ${Cc - d}" stroke-dashoffset="${-o}" transform="rotate(-90 50 50)"/>`;
      o += d;
      return e;
    })
    .join("")}</svg>`;
}
if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js");
function savv() {
  const L = aw().filter((w) => w.k == "g"),
    sv = L.reduce((a, w) => a + wb(w), 0),
    tg = L.reduce((a, w) => a + w.v, 0);
  return `<div class=row><a onclick="T='a';render()" style="font-size:24px">←</a><h2 style="margin:6px">Savings</h2><a onclick=sgn()>+ New goal</a></div>
<div class=card style="text-align:center">Total saved<div class=big style="color:var(--g)">₱ ${f(sv)}</div><small>of ₱ ${f(tg)} in goals${tg ? " · " + Math.round((sv / tg) * 100) + "%" : ""}</small></div>
${
  L.map((w) => {
    const b = wb(w),
      q = w.v ? Math.max(0, Math.min(b / w.v, 1)) : 0,
      dl = w.ed ? dd0(w.ed, TD) : null,
      need = w.ed && dl > 0 && b < w.v ? Math.ceil((w.v - b) / Math.max(dl / 30, 1)) : 0;
    return `<div class=card><div class=li>${wic(w, 44, "Wallet")}<div>${w.n}<br><small>₱ ${f(b)} of ₱ ${f(w.v)}</small></div><b>${Math.round(q * 100)}%</b></div><div class=bar><i style="width:${q * 100}%;background:var(--g)"></i></div><small>${b >= w.v ? "🎉 Goal reached" : dl == null ? "No end date" : dl < 0 ? "Past the end date" : dl + " days left" + (need ? " · save about ₱ " + f(need) + " a month" : "")} · <a onclick="we(${w.id})">Edit</a></small><div class=row style="margin-top:8px"><button class=btn style="margin:0" onclick="sm(${w.id},1)">Add</button><button class=btn style="margin:0;background:var(--l);color:var(--t)" onclick="sm(${w.id},0)">Withdraw</button></div></div>`;
  }).join("") ||
  '<p style="text-align:center;color:var(--m)">No savings goals yet. Tap + New goal.</p>'
}`;
}
function sm(id, add) {
  const w = S.w.find((x) => x.id == id),
    o = aw().filter((x) => x.id != id && x.k != "g");
  sh(
    `<div class=row><b>${add ? "Add to" : "Withdraw from"} ${w.n}</b><a onclick=cl()>✕</a></div><select id=sw>${o.map((x) => `<option value=${x.id}>${add ? "From" : "To"}: ${x.n}</option>`).join("")}</select><input id=sa type=number placeholder="Amount (₱)"><small id=sme style="color:var(--r)"></small><button class=btn onclick="sx(${id},${add})">Save</button>`,
  );
}
function sx(id, add) {
  const a = +$("#sa").value,
    o = +$("#sw").value,
    w = S.w.find((x) => x.id == id),
    e = (m) => ($("#sme").textContent = m);
  if (!(a > 0)) return e("Enter an amount");
  if (!o) return e("You need another wallet to move money from or to");
  if (!add && a > wb(w)) return e("That is more than the amount saved");
  const t = Date.now();
  S.t.push(
    { id: t, w: add ? o : id, c: "Outgoing transfer", a: -a, n: "Savings", d: TD, tr: 1 },
    { id: t + 1, w: add ? id : o, c: "Incoming transfer", a: a, n: "Savings", d: TD, tr: 1 },
  );
  save();
  cl();
  render();
}
function sgn() {
  PK = { ic: "🎯", co: "#2f4858" };
  sh(
    `<div class=row><b>New savings goal</b><a onclick=cl()>✕</a></div><input id=gn placeholder="Goal name (for example, Emergency fund)"><input id=gv type=number placeholder="Goal value (₱)"><input id=gi type=number placeholder="Starting amount (₱)"><small>End date (optional)</small><input id=ge type=date>${pg()}<small id=sge style="color:var(--r)"></small><button class=btn onclick=sgs()>Create goal</button>`,
  );
}
const sgs = () => {
  const n = $("#gn").value.trim(),
    v = +$("#gv").value;
  if (!n || !(v > 0)) return ($("#sge").textContent = "Enter a name and a goal value");
  S.w.push({
    id: Date.now(),
    n,
    i: +$("#gi").value || 0,
    x: 0,
    k: "g",
    v,
    ed: $("#ge").value,
    ic: PK.ic,
    co: PK.co,
  });
  save();
  cl();
  render();
};
function cpk() {
  const L = grp(A.k);
  sh(
    `<div class=row><a onclick=ad() style="font-size:24px;text-decoration:none">←</a><b>Select category</b><span></span></div>${L.map((c, i) => `<div class=li style="padding-left:${c[3] ? 30 : 0}px" onclick="A.c=grp(A.k)[${i}][0];ad()">${ic(c[0], 38)}<div>${c[0]}</div>${A.c == c[0] ? "✓" : ""}</div>`).join("")}`,
  );
}
async function chk() {
  const t = async (u, ty) => {
      try {
        const r = await fetch(u, { cache: "no-store", credentials: "include" }),
          c = r.headers.get("content-type") || "";
        return [r.ok && c.includes(ty), u + ": " + r.status + " " + c.split(";")[0]];
      } catch (e) {
        return [0, u + ": failed to load"];
      }
    },
    o = [
      await t("/manifest.json", "json"),
      await t("/icon-192.png", "png"),
      await t("/icon-512.png", "png"),
      await t("/sw.js", "javascript"),
    ],
    g = navigator.serviceWorker ? await navigator.serviceWorker.getRegistration() : 0;
  o.push(
    [
      !!(g && (g.active || g.waiting || g.installing)),
      "Service worker: " +
        (g ? (g.active ? "active" : "registered, not active yet") : "not registered"),
    ],
    [location.protocol == "https:", "Secure address (https)"],
  );
  $("#ck").innerHTML = o.map(([k, l]) => `<div>${k ? "✅" : "❌"} ${l}</div>`).join("");
}
const lnl = () =>
    S.ln
      .filter((l) => l.nt || S.t.some((t) => t.id == l.id))
      .map((l) => ({
        ...l,
        a: l.nt ? l.am : Math.abs(S.t.find((t) => t.id == l.id).a),
        pay: l.pay
          .map((x) => {
            const t = S.t.find((y) => y.id == x.id);
            return {
              ...x,
              a: x.nt ? x.am : Math.abs((t || { a: 0 }).a),
              d: x.nt ? x.d : (t || {}).d,
            };
          })
          .filter((x) => x.a > 0),
      })),
  lf = (id) => lnl().find((x) => x.id == id),
  lpd0 = (l) => l.pay.reduce((s, x) => s + x.a, 0);
function lnv() {
  const L = lnl(),
    tl = L.reduce((s, l) => s + l.a, 0),
    tr = L.reduce((s, l) => s + lpd0(l), 0);
  return `<div class=row><a onclick="T='a';render()" style="font-size:24px;text-decoration:none">←</a><h2 style="margin:6px">Loans I gave</h2><a onclick=lnn()>+ New loan</a></div>
<div class=card><div class=row><div>Total lent<br><b>₱ ${f(tl)}</b></div><div style="text-align:center">Received<br><b class=inc>₱ ${f(tr)}</b></div><div style="text-align:right">Still owed<br><b class=exp>₱ ${f(tl - tr)}</b></div></div></div>
${
  L.map((l) => {
    const pd = lpd0(l),
      b = l.a - pd,
      q = Math.min(pd / l.a, 1),
      od = l.due && b > 0 && l.due < TD;
    return `<div class=card><div class=li><div><b>${l.p}</b><br><small>Lent ${fd(l.d)}${l.due ? " · expected " + fd(l.due) : ""}</small></div><div style="text-align:right">₱ ${f(pd)} of ₱ ${f(l.a)}<br><small style="color:${b > 0 ? "var(--r)" : "var(--g)"}">${b > 0 ? "₱ " + f(b) + " left" : "Fully paid ✓"}${od ? " · overdue" : ""}</small></div></div><div class=bar><i style="width:${q * 100}%;background:var(--g)"></i></div><div class=row style="margin-top:8px">${b > 0 ? `<button class=btn style="margin:0" onclick="lpay(${l.id})">Record payment</button>` : ""}<button class=btn style="margin:0;background:var(--l);color:var(--t)" onclick="ldt(${l.id})">Details</button></div></div>`;
  }).join("") ||
  '<p style="text-align:center;color:var(--m)">No loans yet. Tap + New loan to record money you lent.</p>'
}`;
}
function lnn() {
  sh(
    `<div class=row><b>New loan</b><a onclick=cl()>✕</a></div><input id=lp2 placeholder="Who did you lend to?"><input id=la type=number placeholder="Amount (₱)"><select id=lw>${aw()
      .map((w) => `<option value=${w.id}>From: ${w.n}</option>`)
      .join(
        "",
      )}</select><small>Date lent</small><input id=ld type=date value="${TD}"><small>Expected payback date (optional)</small><input id=lu2 type=date><small id=lme style="color:var(--r)"></small><button class=btn onclick=lns()>Save</button>`,
  );
}
function lns() {
  const p = $("#lp2").value.trim(),
    a = +$("#la").value;
  if (!p || !(a > 0)) return ($("#lme").textContent = "Enter a name and an amount");
  const id = Date.now(),
    d = $("#ld").value || TD;
  S.t.push({ id, w: +$("#lw").value, c: "Loan", a: -a, n: p, d });
  S.ln.push({ id, p, d, due: $("#lu2").value, pay: [] });
  save();
  cl();
  render();
}
function lpay(id) {
  const l = lf(id),
    b = l.a - lpd0(l);
  sh(
    `<div class=row><b>Payment from ${l.p}</b><a onclick=cl()>✕</a></div><small>Still owed: ₱ ${f(b)}</small><input id=pa type=number placeholder="Amount received (₱)" value="${b}"><select id=pw>${aw()
      .map((w) => `<option value=${w.id}>To: ${w.n}</option>`)
      .join(
        "",
      )}</select><input id=pd type=date value="${TD}"><small id=pme style="color:var(--r)"></small><button class=btn onclick="lps(${id})">Save payment</button>`,
  );
}
function lps(id) {
  const l = lf(id),
    b = l.a - lpd0(l),
    a = +$("#pa").value;
  if (!(a > 0)) return ($("#pme").textContent = "Enter an amount");
  if (a > b) return ($("#pme").textContent = "That is more than the " + f(b) + " still owed");
  const t = Date.now();
  S.t.push({ id: t, w: +$("#pw").value, c: "Debt Collection", a, n: l.p, d: $("#pd").value || TD });
  S.ln.find((x) => x.id == id).pay.push({ id: t });
  save();
  cl();
  render();
}
function ldt(id) {
  const l = lf(id);
  sh(
    `<div class=row><b>${l.p}</b><a onclick=cl()>✕</a></div><div class=li><div>Lent on ${fd(l.d)}</div><b>₱ ${f(l.a)}</b></div>${l.pay.map((x) => `<div class=li><div>Paid on ${fd((S.t.find((t) => t.id == x.id) || {}).d || TD)}</div><b class=inc>₱ ${f(x.a)}</b><a onclick="lpx(${id},${x.id})">✕</a></div>`).join("") || "<small>No payments yet</small>"}<button class=btn style="background:var(--r)" onclick="lx(${id})">Delete this loan</button>`,
  );
}
const lpx = (id, pid) => {
  S.ln.find((x) => x.id == id).pay = S.ln.find((x) => x.id == id).pay.filter((x) => x.id != pid);
  S.t = S.t.filter((t) => t.id != pid);
  save();
  ldt(id);
  render();
};
const lx = (id) =>
    sh(
      `<b>Delete this loan?</b><p>This also removes the money you lent and every payment from your transactions and wallet balances.</p><button class=btn style="background:var(--r)" onclick="ly(${id})">Delete</button><button class=btn style="background:var(--l);color:var(--t)" onclick="ldt(${id})">Cancel</button>`,
    ),
  ly = (id) => {
    const ids = [id, ...S.ln.find((x) => x.id == id).pay.map((x) => x.id)];
    S.t = S.t.filter((t) => !ids.includes(t.id));
    S.ln = S.ln.filter((x) => x.id != id);
    save();
    cl();
    render();
  };
let HS = "o",
  DK = "d",
  DA = 0,
  BF;
const dtx = {
  d: {
    n: "debt",
    c: "Debt",
    pc: "Repayment",
    own: "Total owed",
    did: "Paid",
    left: "Still to pay",
    who: "Who did you borrow from?",
    fl: "Into",
    pl: "From",
    act: "Pay",
  },
  l: {
    n: "loan",
    c: "Loan",
    pc: "Debt Collection",
    own: "Total lent",
    did: "Received",
    left: "Still owed",
    who: "Who did you lend to?",
    fl: "From",
    pl: "To",
    act: "Record payment",
  },
};
function dbt() {
  const X = dtx[DK],
    L = lnl().filter((l) => (l.k || "l") == DK),
    dn = (l) => lpd0(l) >= l.a,
    ac = L.filter((l) => !dn(l)),
    ar = L.filter(dn),
    tl = L.reduce((s, l) => s + l.a, 0),
    tr = L.reduce((s, l) => s + lpd0(l), 0);
  return `<div class=row><a onclick="T='a';render()" style="font-size:24px">←</a><h2 style="margin:6px">Debts</h2><span></span></div><div class=seg>${[
    ["d", "Payable"],
    ["l", "Receivable"],
  ]
    .map(([k, l]) => `<b class="${DK == k ? "on" : ""}" onclick="DK='${k}';render()">${l}</b>`)
    .join(
      "",
    )}</div><div class=card><div class=row><div>${X.own}<br><b>₱ ${f(tl)}</b></div><div style="text-align:center">${X.did}<br><b class=inc>₱ ${f(tr)}</b></div><div style="text-align:right">${X.left}<br><b class=exp>₱ ${f(tl - tr)}</b></div></div></div>
<div class=row><div class=seg style="flex:1;margin:0">${[
    [0, "Active (" + ac.length + ")"],
    [1, "Archived (" + ar.length + ")"],
  ]
    .map(([k, l]) => `<b class="${DA == k ? "on" : ""}" onclick="DA=${k};render()">${l}</b>`)
    .join("")}</div><a onclick=dnn() style="margin-left:10px">+ New</a></div>
${
  (DA ? ar : ac)
    .map((l) => {
      const pd = lpd0(l),
        b = l.a - pd,
        q = Math.min(pd / l.a, 1),
        od = l.due && b > 0 && l.due < TD;
      return `<div class=card><div class=li><div><b>${l.p}</b><br><small>${fd(l.d)}${l.due ? " · due " + fd(l.due) : ""}</small></div><div style="text-align:right">₱ ${f(pd)} of ₱ ${f(l.a)}<br><small style="color:${b > 0 ? "var(--r)" : "var(--g)"}">${b > 0 ? "₱ " + f(b) + " left" : "Fully paid ✓"}${od ? " · overdue" : ""}</small></div></div><div class=bar><i style="width:${q * 100}%;background:var(--g)"></i></div><div class=row style="margin-top:8px">${b > 0 ? `<button class=btn style="margin:0" onclick="dpay(${l.id})">${X.act}</button>` : ""}<button class=btn style="margin:0;background:var(--l);color:var(--t)" onclick="ddt(${l.id})">Details</button></div></div>`;
    })
    .join("") ||
  `<p style="text-align:center;color:var(--m)">${DA ? "Nothing archived yet. Fully paid items move here automatically." : "No " + X.n + "s yet. Tap + New."}</p>`
}`;
}

const dpx = (id, pid) => {
    const r = S.ln.find((x) => x.id == id);
    r.pay = r.pay.filter((x) => x.id != pid);
    S.t = S.t.filter((t) => t.id != pid);
    save();
    ddt(id);
    render();
  },
  dx = (id) =>
    sh(
      `<b>Delete this record?</b><p>This also removes its transactions and payments from your wallet balances.</p><button class=btn style="background:var(--r)" onclick="ly(${id})">Delete</button><button class=btn style="background:var(--l);color:var(--t)" onclick="ddt(${id})">Cancel</button>`,
    );
const qr = (o) => {
    const n = new Date(),
      q = Math.floor(n.getMonth() / 3) + o,
      y = n.getFullYear();
    return [iso(new Date(y, q * 3, 1)), iso(new Date(y, q * 3 + 3, 0))];
  },
  brg = (p, o = 0) => (p == "q" ? qr(o) : rg(o, p)),
  bpr = (b) => ((b.per && b.per != "c" && b.rep) || !b.per ? brg(b.per || "m") : [b.s, b.e]),
  bcs = (b) => b.cats || C.filter((c) => c[0] == b.c || c[3] == b.c).map((c) => c[0]);
const bsp = (b) => {
  const [a, e] = bpr(b),
    cs = bcs(b);
  return -S.t
    .filter(
      (t) =>
        t.a < 0 &&
        !t.tr &&
        !t.xr &&
        t.d >= a &&
        t.d <= e &&
        cs.includes(t.c) &&
        (!b.w || b.w == "all" || t.w == b.w),
    )
    .reduce((s, t) => s + t.a, 0);
};
const bc = (b) => {
  const s = bsp(b),
    q = s / b.m,
    c = q >= 1 ? "var(--r)" : q > 0.6 ? "var(--o)" : "var(--pos)";
  return `<div class=card><div class=li onclick="bdl(${b.ix})">${ic(b.ico || b.nm || b.c, 44)}<div>${b.nm || b.c}<br><small>${fd(b.r[0])} - ${fd(b.r[1])}${b.rep ? " · repeats" : ""}</small></div><b>${f(b.m)}</b></div><div class=bar><i style="width:${Math.min(q * 100, 100)}%;background:${c}"></i></div><small>Spent ${f(s)} · Left ${f(Math.max(b.m - s, 0))}</small></div>`;
};
function budv() {
  const R = S.b.map((b, i) => ({ ...b, ix: i, r: bpr(b) })),
    run = R.filter((b) => b.r[0] <= TD && TD <= b.r[1]),
    tb = run.reduce((s, b) => s + +b.m, 0),
    ts = run.reduce((s, b) => s + bsp(b), 0),
    dl = Math.min(...run.map((b) => dd0(b.r[1], TD)), 999);
  return `<div class=row><h2 style="margin:6px">Running Budgets</h2><a onclick=bfin()>Finished (${R.length - run.length})</a></div><div class=card style="text-align:center">Amount you can spend<div class=big style="color:var(--g)">${f(Math.max(tb - ts, 0))}</div><div class=row><span>${f(tb)}<br><small>Total budgets</small></span><span>${f(ts)}<br><small>Total spent</small></span><span>${run.length ? dl + " days" : "-"}<br><small>End of period</small></span></div><button class=btn onclick=bnew()>Create Budget</button></div>${run.map(bc).join("")}`;
}
const bfin = () => {
    const R = S.b
      .map((b, i) => ({ ...b, ix: i, r: bpr(b) }))
      .filter((b) => !(b.r[0] <= TD && TD <= b.r[1]));
    sh(
      `<div class=row><b>Finished budgets</b><a onclick=cl()>✕</a></div>${R.map(bc).join("") || "<small>No finished budgets</small>"}`,
    );
  },
  bdl = (i) =>
    sh(
      `<b>Delete this budget?</b><button class=btn style="background:var(--r)" onclick="S.b.splice(${i},1);save();cl();render()">Delete</button>`,
    );
function bnew() {
  BF = { cats: [], all: 0, m: "", per: "m", cs: TD, ce: TD, w: "all", rep: 0 };
  bform();
}
function bform(m = "") {
  const t = BF.all
    ? "All categories"
    : BF.cats.length
      ? BF.cats.slice(0, 2).join(", ") + (BF.cats.length > 2 ? " +" + (BF.cats.length - 2) : "")
      : "Select category";
  sh(
    `<div class=row><b>Add Budget</b><a onclick=cl()>✕</a></div><div class=li onclick="bcp()" style="border:1px solid var(--l);border-radius:10px;padding:8px 10px">${ic(BF.all ? "Total" : BF.cats[0] || "?", 36)}<div>${t}</div><span>›</span></div><small>Amount (₱)</small><input type=number value="${BF.m}" oninput="BF.m=this.value"><small>Period</small><select onchange="BF.per=this.value;bform()">${[
      ["w", "This week"],
      ["m", "This month"],
      ["q", "This quarter"],
      ["y", "This year"],
      ["c", "Custom"],
    ]
      .map(
        ([k, l]) =>
          `<option value=${k} ${BF.per == k ? "selected" : ""}>${l}${k != "c" ? " (" + brg(k).map(fd).join(" - ") + ")" : ""}</option>`,
      )
      .join(
        "",
      )}</select>${BF.per == "c" ? `<small>From</small><input type=date value="${BF.cs}" onchange="BF.cs=this.value"><small>To</small><input type=date value="${BF.ce}" onchange="BF.ce=this.value">` : `<label class=row style="padding:10px 0;justify-content:flex-start">Repeat this budget (renews automatically) <input type=checkbox style="width:auto" ${BF.rep ? "checked" : ""} onchange="BF.rep=+this.checked"></label>`}<small>Wallet</small><select onchange="BF.w=this.value=='all'?'all':+this.value">${[["all", "Total"], ...aw().map((w) => [w.id, w.n])].map(([v, l]) => `<option value="${v}" ${BF.w == v ? "selected" : ""}>${l}</option>`).join("")}</select><small style="color:var(--r)">${m}</small><button class=btn onclick=bsv()>Save</button>`,
  );
}
function bcp() {
  const sw = (on, fn) =>
    `<input type=checkbox style="width:auto" ${on ? "checked" : ""} onchange="${fn}">`;
  sh(
    `<div class=row><a onclick=bform() style="font-size:24px;text-decoration:none">←</a><b>Select category</b><a onclick=bform()>DONE</a></div><div class=li><div>All categories</div>${sw(BF.all, "BF.all=+this.checked;bcp()")}</div><small>EXPENSE</small>${grp(
      "e",
    )
      .map(
        (c, i) =>
          `<div class=li style="padding-left:${c[3] ? 30 : 0}px">${ic(c[0], 36)}<div>${c[0]}</div>${sw(BF.all || BF.cats.includes(c[0]), `bt(${i},this.checked)`)}</div>`,
      )
      .join("")}`,
  );
}
function bt(i, on) {
  const L = grp("e"),
    c = L[i],
    ids = c[3] ? [c[0]] : L.filter((x) => x[0] == c[0] || x[3] == c[0]).map((x) => x[0]);
  if (BF.all) {
    BF.cats = L.map((x) => x[0]);
    BF.all = 0;
  }
  BF.cats = on ? [...new Set([...BF.cats, ...ids])] : BF.cats.filter((n) => !ids.includes(n));
  bcp();
}
function bsv() {
  const m = +BF.m,
    cs = BF.all ? C.filter((c) => c[4] == "e").map((c) => c[0]) : BF.cats;
  if (!(m > 0)) return bform("Enter an amount");
  if (!cs.length) return bform("Select at least one category");
  const [s, e] = BF.per == "c" ? [BF.cs, BF.ce] : brg(BF.per);
  if (!s || !e || e < s) return bform("Check the dates");
  const p = C.find(
      (c) =>
        !c[3] && cs.includes(c[0]) && C.filter((x) => x[3] == c[0]).every((x) => cs.includes(x[0])),
    ),
    nm = BF.all
      ? "All categories"
      : cs.length == 1
        ? cs[0]
        : p && cs.length == 1 + C.filter((x) => x[3] == p[0]).length
          ? p[0]
          : cs[0] + " +" + (cs.length - 1);
  S.b.push({
    id: Date.now(),
    nm,
    ico: BF.all ? "Total" : cs[0],
    cats: cs,
    all: BF.all,
    m,
    per: BF.per,
    s,
    e,
    w: BF.w,
    rep: BF.per != "c" && BF.rep ? 1 : 0,
  });
  save();
  cl();
  render();
}
let WO = 0;
let KT = { e: "" },
  KD = "am",
  KS,
  WC = 0;
const kpd = () =>
    `<div class=kp>${["C", "÷", "×", "⌫", "7", "8", "9", "−", "4", "5", "6", "+", "1", "2", "3", "=", "0", "000", ".", "✓"].map((k) => `<b onclick="kp('${k}')" ${k == "✓" ? 'style="background:var(--g);color:var(--gt)"' : ""}>${k}</b>`).join("")}</div>`,
  wopt = () =>
    `<small>When I save this</small><select id=wo><option value=1>Update my wallet (money moves)</option><option value=0>Only track it, do not change my wallet</option></select>`;
function adj(w) {
  const v = $("#eb").value;
  if (v === "" || +v === WC) return;
  const df = +v - wb(w),
    m = $("#em2").value;
  if (!df) return;
  if (m == "i") w.i += df;
  else
    S.t.push({
      id: Date.now(),
      w: w.id,
      c: df > 0 ? "Other Income" : "Other Expense",
      a: df,
      n: "Balance adjustment",
      d: TD,
      xr: m == "x" ? 1 : 0,
    });
}
function dnn() {
  const X = dtx[DK];
  KT = { e: "" };
  KD = "lam";
  KS = dns;
  sh(
    `<div class=row><b>New ${X.n}</b><a onclick=cl()>✕</a></div><input id=lp2 placeholder="${X.who}"><div class=amt id=lam>0</div><small>${X.fl} wallet</small><select id=lw>${aw()
      .map((w) => `<option value=${w.id}>${w.n}</option>`)
      .join(
        "",
      )}</select>${wopt()}<small>Date</small><input id=ld type=date value="${TD}"><small>Due date (optional)</small><input id=lu2 type=date><small id=lme style="color:var(--r)"></small>${kpd()}`,
  );
}
function dns() {
  const X = dtx[DK],
    p = $("#lp2").value.trim(),
    a = Math.abs(ev());
  if (!p || !(a > 0)) return ($("#lme").textContent = "Enter a name and an amount");
  const id = Date.now(),
    d = $("#ld").value || TD,
    up = $("#wo").value == "1";
  if (up) S.t.push({ id, w: +$("#lw").value, c: X.c, a: DK == "d" ? a : -a, n: p, d });
  S.ln.push({ id, p, d, due: $("#lu2").value, pay: [], k: DK, am: a, nt: up ? 0 : 1 });
  save();
  cl();
  render();
}
function dpay(id) {
  const l = lf(id),
    X = dtx[l.k || "l"],
    b = l.a - lpd0(l);
  KT = { e: String(b) };
  KD = "pam";
  KS = () => dps(id);
  sh(
    `<div class=row><b>${X.act}: ${l.p}</b><a onclick=cl()>✕</a></div><small>${X.left}: ₱ ${f(b)}</small><div class=amt id=pam>${b}</div><small>${X.pl} wallet</small><select id=pw>${aw()
      .map((w) => `<option value=${w.id}>${w.n}</option>`)
      .join(
        "",
      )}</select>${wopt()}<input id=pd type=date value="${TD}"><small id=pme style="color:var(--r)"></small>${kpd()}`,
  );
}
function dps(id) {
  const l = lf(id),
    X = dtx[l.k || "l"],
    b = l.a - lpd0(l),
    a = Math.abs(ev());
  if (!(a > 0)) return ($("#pme").textContent = "Enter an amount");
  if (a > b + 0.005) return ($("#pme").textContent = "That is more than the " + f(b) + " left");
  const t = Date.now(),
    d = $("#pd").value || TD,
    up = $("#wo").value == "1",
    r = S.ln.find((x) => x.id == id);
  if (up) {
    S.t.push({ id: t, w: +$("#pw").value, c: X.pc, a: l.k == "d" ? -a : a, n: l.p, d });
    r.pay.push({ id: t });
  } else r.pay.push({ id: t, nt: 1, am: a, d });
  save();
  cl();
  render();
}
function ddt(id) {
  const l = lf(id);
  sh(
    `<div class=row><b>${l.p}</b><a onclick=cl()>✕</a></div><div class=li><div>${l.k == "d" ? "Borrowed" : "Lent"} on ${fd(l.d)}${l.nt ? " · tracked only" : ""}</div><b>₱ ${f(l.a)}</b></div>${l.pay.map((x) => `<div class=li><div>Paid on ${fd(x.d || TD)}${x.nt ? " · tracked only" : ""}</div><b class=inc>₱ ${f(x.a)}</b><a onclick="dpx(${id},${x.id})">✕</a></div>`).join("") || "<small>No payments yet</small>"}<button class=btn style="background:var(--r)" onclick="dx(${id})">Delete</button>`,
  );
}
const fb = (n) => (n < 0 ? "−" : "") + f(n);
const fee = () =>
  `<label class=row style="justify-content:flex-start;padding:8px 0">Transfer fee <input type=checkbox style="width:auto" ${A.fe ? "checked" : ""} onchange="A.fe=+this.checked;ad()"></label>${A.fe ? `<input type=number placeholder="Fee amount (₱)" value="${A.fa || ""}" oninput="A.fa=this.value"><select onchange="A.fp=this.value"><option value=f ${A.fp != "t" ? "selected" : ""}>Fee charged to the sending wallet</option><option value=t ${A.fp == "t" ? "selected" : ""}>Fee charged to the receiving wallet</option></select>` : ""}`;
const wcard = (k, l) => {
  const w = S.w.find((x) => x.id == A[k]) || aw()[0],
    c = w.co || "#2f4858";
  return `<div class=li onclick="wpk('${k}')" style="background:${c}22;border:2px solid ${c};border-radius:14px;padding:10px 12px;margin:8px 0">${wic(w, 40, "Wallet")}<div><small>${l} · tap to change</small><br><b style="font-size:17px">${w.n}</b></div><span>₱ ${fb(wb(w))} ▾</span></div>`;
};
function wpk(k) {
  sh(
    `<div class=row><a onclick=ad() style="font-size:24px;text-decoration:none">←</a><b>Select wallet</b><span></span></div>${aw()
      .map(
        (w, i) =>
          `<div class=li onclick="A.${k}=aw()[${i}].id;ad()">${wic(w, 40, "Wallet")}<div>${w.n}${A[k] == w.id ? " ✓" : ""}</div>${wl(w)}</div>`,
      )
      .join("")}`,
  );
}
function login(m = "") {
  $("#v").innerHTML =
    `<div class=card style="margin-top:12vh"><h2>Money Manager</h2><input id=lu placeholder="Email or username" autocapitalize=none><input id=lp type=password placeholder="Password"><small style="color:var(--r)">${m}</small><button class=btn onclick="go('login')">Sign in</button><button class=btn style="background:var(--l);color:var(--t)" onclick="go('register')">Create account</button><p style="text-align:center"><a onclick=fp()>Forgot password?</a></p></div>`;
  $("nav").style.display = "none";
  LOADED = 0;
  setSy("ok");
}
async function go(a) {
  const r = await api("auth", "POST", { a, u: $("#lu").value, p: $("#lp").value });
  if (!r.ok)
    return login(
      r.net
        ? "No internet connection. Signing in needs internet."
        : r.j.error || "Something went wrong",
    );
  TK = r.j.token;
  try {
    localStorage.setItem("mmt", TK);
  } catch (e) {}
  boot();
}
/* ---------- themes ---------- */
const esc = (s) =>
  String(s == null ? "" : s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const PAL = [
  {
    id: "cream",
    n: "Bento Cream",
    bg: "#FFF3E4",
    hero: "#1F1B3A",
    t: ["#CDB9FF", "#FFD39A", "#BFEFD4"],
    ac: "#FF6F4E",
  },
  {
    id: "ocean",
    n: "Ocean",
    bg: "#EAF4FB",
    hero: "#0B2545",
    t: ["#BFDFFF", "#FFE29A", "#C6F1E2"],
    ac: "#1E7BFF",
  },
  {
    id: "forest",
    n: "Forest",
    bg: "#F0F5EA",
    hero: "#1D3B2A",
    t: ["#D3E8B0", "#F6E0A4", "#BFE6D5"],
    ac: "#2E9E5B",
  },
  {
    id: "blush",
    n: "Blush",
    bg: "#FFF0F3",
    hero: "#3A1C2E",
    t: ["#FFC6D8", "#FFDDB5", "#D6F0E4"],
    ac: "#E8416F",
  },
  {
    id: "grape",
    n: "Grape",
    bg: "#F4F0FF",
    hero: "#2B1B5C",
    t: ["#D9C9FF", "#FFD1E3", "#C4F0F0"],
    ac: "#7C4DFF",
  },
  {
    id: "mono",
    n: "Graphite",
    bg: "#F3F3F1",
    hero: "#161616",
    t: ["#E1E1DE", "#D2D2CE", "#E9E9E5"],
    ac: "#161616",
    ad: "#F2F2F2",
    gtd: "#111",
  },
];
function applyTheme() {
  const p = PAL.find((x) => x.id == S.th) || PAL[0],
    dk = S.dark == "dark" || (!S.dark && matchMedia("(prefers-color-scheme: dark)").matches),
    h = p.hero,
    mx = (a, n, b) => `color-mix(in srgb,${a} ${n}%,${b})`,
    v = dk
      ? {
          "--bg": mx(h, 14, "#0d0c12"),
          "--c": mx(h, 26, "#15141c"),
          "--l": mx(h, 34, "#1d1c26"),
          "--t": "#F5F3FB",
          "--m": "#A09DB3",
          "--hero": mx(h, 78, "#ffffff"),
          "--ht": "#fff",
          "--t1": mx(p.t[0], 30, "#14131b"),
          "--t2": mx(p.t[1], 30, "#14131b"),
          "--t3": mx(p.t[2], 30, "#14131b"),
          "--tt": "#F5F3FB",
          "--g": p.ad || p.ac,
          "--gt": p.gtd || "#fff",
          "--pos": "#4ADE9C",
          "--r": "#FF7A80",
          "--o": "#FFB84D",
          "--gf": "#7FE3B1",
          "--trk": "rgba(255,255,255,.12)",
        }
      : {
          "--bg": p.bg,
          "--c": "#fff",
          "--l": mx(h, 8, p.bg),
          "--t": h,
          "--m": mx(h, 55, p.bg),
          "--hero": h,
          "--ht": "#fff",
          "--t1": p.t[0],
          "--t2": p.t[1],
          "--t3": p.t[2],
          "--tt": h,
          "--g": p.ac,
          "--gt": "#fff",
          "--pos": "#1E9E6A",
          "--r": "#E5484D",
          "--o": "#F5A623",
          "--gf": "#14633B",
          "--trk": "rgba(255,255,255,.7)",
        },
    R = document.documentElement;
  Object.entries(v).forEach(([k, x]) => R.style.setProperty(k, x));
  R.dataset.sty = S.sty || "p";
  R.style.colorScheme = dk ? "dark" : "light";
  const mt = document.querySelector("meta[name=theme-color]");
  if (mt) mt.content = dk ? "#15141c" : p.bg;
  LS.s("mmth", JSON.stringify({ th: S.th, dark: S.dark, sty: S.sty }));
}
const thUI = () =>
    `<small>Color theme</small><div class=pal>${PAL.map((p) => `<div class="sw${S.th == p.id ? " on" : ""}" data-id=${p.id} onclick="setTh('${p.id}')"><div>${[p.hero, p.t[0], p.t[1], p.t[2], p.ac].map((c) => `<span style="background:${c}"></span>`).join("")}</div><small>${p.n}</small></div>`).join("")}</div><small>Style</small><div class=seg id=sty>${[
      ["p", "Playful"],
      ["c", "Clean"],
    ]
      .map(
        ([k, l]) =>
          `<b data-k=${k} class="${(S.sty || "p") == k ? "on" : ""}" onclick="setSty('${k}')">${l}</b>`,
      )
      .join("")}</div>`,
  setTh = (id) => {
    S.th = id;
    applyTheme();
    save();
    document.querySelectorAll(".sw").forEach((x) => x.classList.toggle("on", x.dataset.id == id));
  },
  setSty = (k) => {
    S.sty = k;
    applyTheme();
    save();
    document.querySelectorAll("#sty b").forEach((x) => x.classList.toggle("on", x.dataset.k == k));
  };
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (!S.dark) applyTheme();
});

/* ---------- offline-first storage + safe sync ---------- */
