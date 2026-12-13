const LS = {
    g: (k) => {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    s: (k, v) => {
      try {
        localStorage.setItem(k, v);
        return 1;
      } catch (e) {
        return 0;
      }
    },
    d: (k) => {
      try {
        localStorage.removeItem(k);
      } catch (e) {}
    },
  },
  uid = () => {
    try {
      return JSON.parse(atob(TK.split(".")[0].replace(/-/g, "+").replace(/_/g, "/"))).id;
    } catch (e) {
      return 0;
    }
  },
  KK = (x) => "mm:" + uid() + ":" + x,
  J = JSON.stringify,
  cln = (o) => JSON.parse(J(o)),
  fpr = (o) =>
    (o._v || 0) +
    ":" +
    ["t", "w", "b", "ln", "bl", "cc", "ev"].map((k) => (o[k] || []).length).join(":"),
  sheetOpen = () => $("#sh").style.display == "block";
let srt,
  LOADED = 0,
  DIRTY = 0,
  SYN = "ok",
  BASE = null,
  busy = 0,
  bgb = 0,
  fails = 0,
  rev = 0,
  cfl = 0,
  rt,
  wasBad = 0;
const persist = () => {
    LS.s(KK("S"), J(S));
    LS.s(KK("D"), DIRTY ? "1" : "0");
  },
  saveBase = () => LS.s(KK("B"), J(BASE || {}));
const save = () => {
  if (!LOADED) return;
  clean(S);
  rev++;
  DIRTY = 1;
  persist();
  setSy();
  clearTimeout(tm);
  tm = setTimeout(pushNow, 400);
};
function syTxt() {
  return SYN == "auth"
    ? "Sign in again to sync"
    : !navigator.onLine
      ? "Offline" + (DIRTY ? " · saved on this phone" : "")
      : DIRTY
        ? "Syncing…"
        : SYN == "err"
          ? "Retrying…"
          : "All changes saved";
}
function setSy(x) {
  if (x) SYN = x;
  const e = $("#sy");
  if (!e) return;
  const m =
    {
      off: DIRTY
        ? "📴 Offline · changes saved on this phone, will sync automatically"
        : "📴 Offline · you can keep using the app",
      sync: DIRTY ? "Syncing…" : "",
      err: "Couldn't sync yet · changes are safe on this phone, retrying…",
      auth: "Session expired · tap to sign in again to sync",
      done: "✓ Back online · all changes synced",
    }[SYN] || "";
  e.textContent = m;
  e.style.display = m && LOADED ? "block" : "none";
  e.onclick = SYN == "auth" ? relog : null;
}
// 3-way merge of two edited copies, using the last synced copy (B) as the common ancestor.
const MK = { cc: (x) => x[0] },
  mk = (k, x) => (MK[k] ? MK[k](x) : x && typeof x == "object" && x.id != null ? x.id : J(x));
function mArr(k, B, L, R) {
  const bm = new Map(B.map((x) => [mk(k, x), x])),
    lm = new Map(L.map((x) => [mk(k, x), x])),
    rm = new Map(R.map((x) => [mk(k, x), x])),
    o = [];
  R.forEach((r) => {
    const i = mk(k, r);
    if (bm.has(i) && !lm.has(i)) return;
    const l = lm.get(i);
    o.push(lm.has(i) && J(l) != J(bm.get(i)) ? l : r);
  });
  L.forEach((l) => {
    const i = mk(k, l);
    if (rm.has(i)) return;
    if (!bm.has(i) || J(l) != J(bm.get(i))) o.push(l);
  });
  return o;
}
function merge(B, L, R) {
  const o = {},
    ks = new Set([...Object.keys(B), ...Object.keys(L), ...Object.keys(R)]);
  ks.delete("_v");
  ks.forEach((k) => {
    const b = B[k],
      l = L[k],
      r = R[k],
      A = (x) => (Array.isArray(x) ? x : []);
    if (Array.isArray(l) || Array.isArray(r)) o[k] = mArr(k, A(b), A(l), A(r));
    else if (k == "set") {
      const s = {};
      new Set([...Object.keys(b || {}), ...Object.keys(l || {}), ...Object.keys(r || {})]).forEach(
        (x) => {
          s[x] = J((l || {})[x]) != J((b || {})[x]) ? (l || {})[x] : (r || {})[x];
        },
      );
      o[k] = s;
    } else o[k] = J(l) != J(b) ? l : r;
  });
  return o;
}
// Stored text is shown inside HTML, so remove anything that could turn it into code.
const txt = (s) =>
  s
    .replace(
      /[<>"'`\\]/g,
      (c) => ({ "<": "‹", ">": "›", '"': "”", "'": "’", "`": "‘", "\\": "⧵" })[c],
    )
    .replace(/&(?=#|\w+;)/g, "＆");
const clean = (o) => {
  for (const k of Object.keys(o)) {
    let v = o[k];
    const nk = txt(k);
    if (typeof v == "string") {
      if (/^(id|w|to|ev|i|a|m|v|am)$/.test(k) && v !== "" && v != "all") v = Number(v) || 0;
      else if (/^(d|due|ed)$/.test(k) && !/^[\d-]*$/.test(v)) v = "";
      else v = txt(v);
    } else if (v && typeof v == "object") clean(v);
    if (nk !== k) delete o[k];
    o[nk] = v;
  }
  return o;
};
function adopt(o) {
  S = clean(Object.assign(seed(), o));
  S.set = Object.assign(seed().set, S.set || {});
  C.length = NB;
  S.cc.forEach((c) => C.push(c));
  applyTheme();
}
function reconcile(R) {
  if (!R || typeof R != "object") {
    S._v = 0;
    BASE = null;
    DIRTY = 1;
    persist();
    return;
  }
  if (DIRTY) {
    const v = R._v || 0;
    adopt(merge(BASE || {}, S, R));
    S._v = v;
  } else if (fpr(R) != fpr(S)) {
    adopt(R);
  } else {
    S._v = R._v || 0;
  }
  BASE = cln(R);
  saveBase();
  persist();
  if (!sheetOpen()) render();
}
async function pushNow() {
  clearTimeout(rt);
  if (!LOADED || busy || !DIRTY) return;
  if (!navigator.onLine) {
    wasBad = 1;
    setSy("off");
    return;
  }
  busy = 1;
  setSy("sync");
  const r0 = rev,
    snap = J(S),
    r = await api("data", "PUT", { d: JSON.parse(snap), b: S._v || 0 });
  busy = 0;
  if (r.ok) {
    BASE = JSON.parse(snap);
    BASE._v = r.j.v;
    S._v = r.j.v;
    fails = 0;
    cfl = 0;
    if (rev == r0) DIRTY = 0;
    saveBase();
    persist();
    SYN = wasBad ? "done" : "ok";
    if (wasBad) {
      wasBad = 0;
      setTimeout(() => {
        if (SYN == "done") {
          SYN = "ok";
          setSy();
        }
      }, 2500);
    }
    setSy();
    if (DIRTY) tm = setTimeout(pushNow, 100);
  } else if (r.s == 409 && cfl++ < 5) {
    reconcile(r.j.data);
    pushNow();
  } else if (r.s == 401) {
    wasBad = 1;
    setSy("auth");
  } else {
    wasBad = 1;
    fails++;
    setSy(navigator.onLine ? "err" : "off");
    if (navigator.onLine) rt = setTimeout(pushNow, Math.min(60000, 3000 * 2 ** Math.min(fails, 5)));
  }
}
async function sync() {
  if (!LOADED || bgb || busy) return;
  if (!navigator.onLine) {
    wasBad = 1;
    setSy("off");
    return;
  }
  bgb = 1;
  const r = await api("data");
  bgb = 0;
  if (r.ok) {
    reconcile(r.j.data);
    if (DIRTY) pushNow();
    else {
      SYN = wasBad ? "done" : "ok";
      if (wasBad) {
        wasBad = 0;
        setTimeout(() => {
          if (SYN == "done") {
            SYN = "ok";
            setSy();
          }
        }, 2500);
      }
      setSy();
    }
  } else if (r.s == 401) setSy("auth");
  else {
    wasBad = 1;
    setSy("off");
    clearTimeout(srt);
    srt = setTimeout(sync, 20000);
  }
}
const syncNow = () => {
  fails = 0;
  cl();
  sync();
};
addEventListener("online", () => {
  fails = 0;
  sync();
});
addEventListener("offline", () => setSy("off"));
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState == "visible") sync();
});

/* ---------- backup / reset / sign-out ---------- */
function xb() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([J(S, null, 1)], { type: "application/json" }));
  a.download = "money-manager-backup-" + TD + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();
}
function ib(m = "") {
  sh(
    `<div class=row><b>Import backup</b><a onclick=cl()>✕</a></div><p>Choose a backup file you exported earlier. This replaces everything in the app with what is in the file.</p><input id=imf type=file accept=".json,application/json"><small style="color:var(--r)">${m}</small><button class=btn onclick=ibs()>Restore from file</button>`,
  );
}
async function ibs() {
  const f = $("#imf").files[0];
  if (!f) return ib("Choose a file first");
  try {
    const o = JSON.parse(await f.text());
    if (!Array.isArray(o.t) || !Array.isArray(o.w) || !o.w.length) throw 0;
    const v = S._v;
    adopt(o);
    S._v = v;
    save();
    cl();
    render();
  } catch (e) {
    ib("That doesn't look like a Money Manager backup");
  }
}
const rsq = () =>
    sh(
      `<b>Reset all your data?</b><p>This deletes every wallet, transaction, budget and debt. It cannot be undone. Consider exporting a backup first.</p><button class=btn style="background:var(--r)" onclick="rs()">Delete everything</button><button class=btn style="background:var(--l);color:var(--t)" onclick="cl()">Cancel</button>`,
    ),
  rs = () => {
    const k = { _v: S._v, th: S.th, dark: S.dark, sty: S.sty };
    adopt(Object.assign(seed(), k));
    save();
    cl();
    render();
  };
const so = () =>
  DIRTY
    ? sh(
        `<b>Sign out?</b><p>Some changes haven't synced yet. They stay saved on this phone and will sync the next time you sign in here.</p><button class=btn onclick="so2(0)">Sign out</button><button class=btn style="background:var(--l);color:var(--t)" onclick="cl()">Cancel</button>`,
      )
    : so2(1);
function so2(wipe) {
  cl();
  if (wipe) {
    ["S", "B", "D"].forEach((x) => LS.d(KK(x)));
  }
  LS.d("mmt");
  TK = "";
  LOADED = 0;
  DIRTY = 0;
  BASE = null;
  adopt({});
  setSy("ok");
  login();
}
function relog() {
  LS.d("mmt");
  TK = "";
  LOADED = 0;
  setSy("ok");
  login();
}

/* ---------- boot ---------- */
const loading = () => {
    $("nav").style.display = "none";
    $("#v").innerHTML =
      '<div style="text-align:center;margin-top:30vh"><h2>Money Manager</h2><small>Loading your data…</small></div>';
  },
  nodata = () => {
    $("nav").style.display = "none";
    $("#v").innerHTML =
      `<div class=card style="margin-top:12vh;text-align:center"><h2>No connection</h2><p>We couldn't load your data, and there is no saved copy on this phone yet. Nothing has been changed or lost. Connect to the internet and try again.</p><button class=btn onclick=boot()>Try again</button></div>`;
  },
  start = () => {
    $("nav").style.display = "flex";
    render();
    setSy();
  };
async function boot() {
  if (RT) return np();
  if (!TK) return login();
  let L = null,
    Bv = null;
  try {
    L = JSON.parse(LS.g(KK("S")) || "null");
    Bv = JSON.parse(LS.g(KK("B")) || "null");
  } catch (e) {}
  if (L && Array.isArray(L.t) && Array.isArray(L.w)) {
    adopt(L);
    DIRTY = LS.g(KK("D")) == "1" ? 1 : 0;
    BASE = Bv || (DIRTY ? null : cln(L));
    LOADED = 1;
    SYN = navigator.onLine ? "ok" : "off";
    start();
    sync();
    return;
  }
  loading();
  const r = await api("data");
  if (r.ok) {
    adopt(r.j.data || {});
    S._v = (r.j.data && r.j.data._v) || 0;
    BASE = r.j.data ? cln(r.j.data) : null;
    DIRTY = 0;
    LOADED = 1;
    SYN = "ok";
    saveBase();
    persist();
    start();
  } else if (r.s == 401) login();
  else nodata();
}

try {
  const o = JSON.parse(localStorage.getItem("mmth") || "{}");
  if (o.th) S.th = o.th;
  if (o.sty) S.sty = o.sty;
  if (o.dark != null) S.dark = o.dark;
} catch (e) {}
applyTheme();
boot();
