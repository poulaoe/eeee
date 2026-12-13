/* ecg.js — dessine des tracés ECG (SVG) pour les cas pratiques.
   window.ecgSVG(spec) -> chaîne SVG.
   spec = {r:'sinus'|'tachy'|'brady'|'fa'|'flutter'|'bav1'|'mob1'|'mob2'|'bav3'|'esv'|'tv'|'fv'|'asys'|'jonc', hr, seed}
        ou {l12:'normal'|'inferieur'|'anterieur'|'lateral'|'pericardite'|'posterieur'|'nstemi'} (12 dérivations)
   Papier 25 mm/s, 10 mm/mV : 1 mm = 4 px, 1 s = 100 px, 1 mV = 40 px. */
(function () {
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const g = (t, c, w) => Math.exp(-((t - c) * (t - c)) / (2 * w * w));
  const sig = (x) => 1 / (1 + Math.exp(-x));

  // forme de base d'une dérivation
  const BASE = {
    I: { p: 0.1, q: 0.05, r: 0.7, s: 0.1, t: 0.25 },
    II: { p: 0.15, q: 0.05, r: 1.0, s: 0.15, t: 0.3 },
    III: { p: 0.06, q: 0.05, r: 0.45, s: 0.2, t: 0.12 },
    aVR: { p: -0.1, q: 0, r: 0.12, s: 0.75, t: -0.25 },
    aVL: { p: 0.05, q: 0.05, r: 0.4, s: 0.3, t: 0.1 },
    aVF: { p: 0.1, q: 0.05, r: 0.7, s: 0.12, t: 0.2 },
    V1: { p: 0.08, q: 0, r: 0.15, s: 1.0, t: 0.08 },
    V2: { p: 0.08, q: 0, r: 0.3, s: 1.3, t: 0.4 },
    V3: { p: 0.08, q: 0, r: 0.7, s: 0.8, t: 0.45 },
    V4: { p: 0.08, q: 0.05, r: 1.3, s: 0.4, t: 0.45 },
    V5: { p: 0.08, q: 0.08, r: 1.4, s: 0.2, t: 0.4 },
    V6: { p: 0.08, q: 0.08, r: 1.1, s: 0.1, t: 0.3 },
  };
  const ST = {
    normal: {},
    inferieur: { II: 0.3, III: 0.4, aVF: 0.35, I: -0.15, aVL: -0.25 },
    anterieur: { V1: 0.25, V2: 0.45, V3: 0.45, V4: 0.35, II: -0.1, III: -0.15, aVF: -0.12 },
    lateral: { I: 0.25, aVL: 0.3, V5: 0.3, V6: 0.25, II: -0.1, III: -0.25, aVF: -0.18 },
    pericardite: { I: 0.15, II: 0.2, aVF: 0.15, III: 0.08, aVL: 0.05, V2: 0.2, V3: 0.22, V4: 0.22, V5: 0.2, V6: 0.15, aVR: -0.15 },
    posterieur: { V1: -0.25, V2: -0.3, V3: -0.2 },
    nstemi: { V4: -0.2, V5: -0.25, V6: -0.2, I: -0.12, aVL: -0.1, II: -0.1 },
  };

  // un battement (temps relatif au sommet R)
  function beat(t, b, o) {
    let v = 0;
    if (o.wide) {
      v += b.r * 1.1 * g(t, 0, 0.035) - b.s * 0.9 * g(t, 0.07, 0.03) - b.t * 1.2 * g(t, 0.3, 0.07);
      return v;
    }
    v += -b.q * g(t, -0.03, 0.01) + b.r * g(t, 0, 0.012) - b.s * g(t, 0.028, 0.011);
    const st = o.st || 0;
    if (st) {
      const plat = sig((t - 0.045) / 0.006) * sig((0.32 - t) / 0.03);
      v += st * plat * (o.concave ? 0.6 + 0.4 * g(t, 0.2, 0.08) : 1);
    }
    let tA = b.t;
    if (st > 0.2 && !o.concave) tA = b.t + st * 0.5;
    if (st < -0.15) tA = -Math.abs(b.t) * 0.7;
    v += tA * g(t, 0.25, 0.045);
    return v;
  }
  const pw = (t, b) => b.p * g(t, 0, 0.04);

  // séquence d'événements pour un rythme sur [0,dur]
  function events(spec, dur) {
    const R = rng(spec.seed || 7);
    const ev = { P: [], Q: [], base: null };
    const hr = spec.hr;
    const push = (t, pr, wide) => {
      if (pr != null) ev.P.push(t - pr);
      ev.Q.push({ t, wide: !!wide });
    };
    let t = 0.35;
    switch (spec.r) {
      case "fa": {
        const m = 60 / (hr || 115);
        while (t < dur) { push(t, null); t += m * (0.55 + R() * 0.9); }
        const f = [5.3 + R(), 6.4 + R(), 7.6 + R(), 8.9 + R()], ph = f.map(() => R() * 6);
        ev.base = (x) => f.reduce((s, fr, i) => s + 0.03 * Math.sin(2 * Math.PI * fr * x + ph[i]), 0);
        break;
      }
      case "flutter": {
        const F = 0.2; // 300/min
        ev.base = (x) => { const u = ((x + 0.05) % F) / F; return u < 0.75 ? -0.32 * (u / 0.75) + 0.12 : -0.2 + 0.32 * ((u - 0.75) / 0.25); };
        const k = spec.cond || 2;
        t = 0.3;
        while (t < dur) { push(t, null); t += F * k; }
        break;
      }
      case "bav1": {
        const m = 60 / (hr || 72);
        while (t < dur) { push(t + 0.3, 0.32); t += m; }
        break;
      }
      case "mob1": {
        const prs = [0.18, 0.28, 0.36, null];
        let i = 0, m = 0.78;
        while (t < dur) { const pr = prs[i % 4]; if (pr == null) ev.P.push(t); else push(t + pr, pr); t += m; i++; }
        break;
      }
      case "mob2": {
        let i = 0, m = 0.75;
        while (t < dur) { if (i % 3 === 2) ev.P.push(t); else push(t + 0.17, 0.17); t += m; i++; }
        break;
      }
      case "bav3": {
        let tp = 0.15; while (tp < dur) { ev.P.push(tp); tp += 0.72; }
        let tq = 0.6; while (tq < dur) { ev.Q.push({ t: tq, wide: true }); tq += 60 / 35; }
        break;
      }
      case "esv": {
        const m = 60 / (hr || 75);
        let i = 0;
        while (t < dur) {
          if (i === 3) { push(t - m * 0.45, null, true); t += m; i++; continue; }
          push(t + 0.16, 0.16); t += m; i++;
        }
        break;
      }
      case "tv": {
        const m = 60 / (hr || 180);
        while (t < dur) { push(t, null, true); t += m; }
        break;
      }
      case "fv": {
        const ph = R() * 6;
        ev.base = (x) => (0.35 + 0.25 * Math.sin(0.9 * x + ph)) * Math.sin(2 * Math.PI * (4.6 + 0.8 * Math.sin(0.7 * x)) * x + ph) + 0.08 * Math.sin(2 * Math.PI * 9.3 * x);
        break;
      }
      case "asys": {
        ev.base = (x) => 0.02 * Math.sin(2 * Math.PI * 0.35 * x) + 0.008 * Math.sin(2 * Math.PI * 3.1 * x);
        break;
      }
      case "jonc": {
        const m = 60 / (hr || 45);
        while (t < dur) { push(t, null); t += m; }
        break;
      }
      default: {
        const m = 60 / (hr || 75);
        while (t < dur) { push(t + 0.16, 0.16); t += m; }
      }
    }
    return ev;
  }

  function signal(ev, b, o, x) {
    let v = ev.base ? ev.base(x) : 0;
    for (const p of ev.P) if (Math.abs(x - p) < 0.15) v += pw(x - p, b);
    for (const q of ev.Q) {
      const d = x - q.t;
      if (d > -0.12 && d < 0.55) v += beat(d, b, { ...o, wide: q.wide });
      if (o.prdep && d > -0.14 && d < -0.035) v -= o.prdep;
    }
    return v;
  }

  let UID = 0, GRID = "", GB = "";
  function newGrid() {
    const n = ++UID;
    GB = "url(#ecgB" + n + ")";
    GRID =
      '<defs><pattern id="ecgS' + n + '" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0H0V4" fill="none" stroke="#f3c4c4" stroke-width=".5"/></pattern>' +
      '<pattern id="ecgB' + n + '" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="url(#ecgS' + n + ')"/><path d="M20 0H0V20" fill="none" stroke="#e39a9a" stroke-width="1"/></pattern></defs>';
  }

  function trace(ev, b, o, x0, y0, dur) {
    let d = "";
    for (let i = 0; i <= dur * 250; i++) {
      const x = i / 250;
      const v = signal(ev, b, o, x + (o.off || 0));
      d += (i ? "L" : "M") + (x0 + x * 100).toFixed(1) + " " + (y0 - v * 40).toFixed(1);
    }
    return `<path d="${d}" fill="none" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/>`;
  }

  function strip(spec) {
    const dur = 6, W = dur * 100, H = 140;
    const ev = events(spec, dur + 1);
    const b = { ...BASE.II, p: 0.22 };
    if (spec.r === "tv") { b.r = 1.4; b.s = 0.5; }
    if (spec.r === "flutter") b.t = 0.08;
    return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:760px;min-width:600px;display:block;border-radius:8px;background:#fff6f6" xmlns="http://www.w3.org/2000/svg">${GRID}<rect width="${W}" height="${H}" fill="${GB}"/>${trace(ev, b, {}, 0, 85, dur)}<text x="6" y="16" font-size="13" font-family="sans-serif" font-weight="700" fill="#333">DII</text><text x="${W - 6}" y="${H - 6}" text-anchor="end" font-size="10" font-family="sans-serif" fill="#777">25 mm/s · 10 mm/mV</text></svg>`;
  }

  function twelve(pat) {
    const layout = [["I", "aVR", "V1", "V4"], ["II", "aVL", "V2", "V5"], ["III", "aVF", "V3", "V6"]];
    const st = ST[pat] || {};
    const W = 1000, RH = 120, H = RH * 3 + 130;
    const ev = events({ r: "sinus", hr: 80 }, 11);
    let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:900px;min-width:820px;display:block;border-radius:8px;background:#fff6f6" xmlns="http://www.w3.org/2000/svg">${GRID}<rect width="${W}" height="${H}" fill="${GB}"/>`;
    layout.forEach((row, ri) =>
      row.forEach((L, ci) => {
        const b = { ...BASE[L] };
        if (pat === "posterieur" && /V[123]/.test(L)) { b.r += 0.6; b.s *= 0.4; }
        const o = { st: (st[L] || 0) * 1.6, concave: pat === "pericardite", prdep: pat === "pericardite" ? (L === "aVR" ? -0.08 : 0.07) : 0, off: ci * 2.5 };
        const x0 = ci * 250, y0 = 75 + ri * RH;
        s += trace(ev, b, o, x0, y0, 2.5);
        s += `<text x="${x0 + 6}" y="${y0 - 45}" font-size="14" font-family="sans-serif" font-weight="700" fill="#333">${L}</text>`;
        if (ci) s += `<line x1="${x0}" y1="${y0 - 12}" x2="${x0}" y2="${y0 + 12}" stroke="#111" stroke-width="1.4"/>`;
      })
    );
    s += trace(ev, BASE.II, { st: (st.II || 0) * 1.6, concave: pat === "pericardite", prdep: pat === "pericardite" ? 0.05 : 0 }, 0, 75 + 3 * RH + 15, 10);
    s += `<text x="6" y="${3 * RH + 50}" font-size="14" font-family="sans-serif" font-weight="700" fill="#333">II</text>`;
    s += `<text x="${W - 6}" y="${H - 6}" text-anchor="end" font-size="11" font-family="sans-serif" fill="#777">25 mm/s · 10 mm/mV</text></svg>`;
    return s;
  }

  window.ecgSVG = function (spec) {
    if (!spec) return "";
    try {
      newGrid();
      const svg = spec.l12 ? twelve(spec.l12) : strip(spec);
      return `<div class="ecg-wrap" style="margin:10px 0 12px;overflow-x:auto">${svg}</div>`;
    } catch (e) {
      return "";
    }
  };
})();
