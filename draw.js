// Tirage des questions, commun à toutes les matières :
// 1. les chapitres sont tous représentés (et le nombre par chapitre reste équilibré) ;
// 2. les questions jamais vues passent d'abord, puis celles vues il y a le plus longtemps ;
// 3. l'ordre est mélangé, en évitant deux questions de suite du même chapitre.
(function () {
  const PREFIX = "qcm_recent_questions_v1::";
  const MAX_KEYS = 2000;

  function mix(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Clés des questions déjà tirées, de la plus récente à la plus ancienne.
  function load(subject) {
    try {
      const v = JSON.parse(localStorage.getItem(PREFIX + subject) || "[]");
      return Array.isArray(v) ? v.filter(Boolean) : [];
    } catch (e) {
      return [];
    }
  }

  function remember(subject, keys) {
    const all = Array.from(new Set(keys.concat(load(subject)))).slice(0, MAX_KEYS);
    try {
      localStorage.setItem(PREFIX + subject, JSON.stringify(all));
    } catch (e) {}
  }

  // Même clé partout, pour que l'historique serve à toutes les pages.
  const clean = (v) => String(v || "").replace(/\s+/g, " ").trim().toLowerCase();
  const questionKey = (q) => `${clean(q.ch)}::${clean(q.q)}`;

  const chapterOf = (q) => q.ch || "Sans chapitre";

  // Mélange final : on garde l'ordre au hasard qui met le moins de voisins du même chapitre.
  function spread(list) {
    let best = list, bestScore = Infinity;
    for (let t = 0; t < 40 && bestScore > 0; t++) {
      const a = mix(list);
      for (let i = 1; i < a.length; i++) {
        if (chapterOf(a[i]) !== chapterOf(a[i - 1])) continue;
        const j = a.findIndex((q, k) => k > i && chapterOf(q) !== chapterOf(a[i - 1]));
        if (j > 0) [a[i], a[j]] = [a[j], a[i]];
      }
      let score = 0;
      for (let i = 1; i < a.length; i++) if (chapterOf(a[i]) === chapterOf(a[i - 1])) score++;
      if (score < bestScore) { best = a; bestScore = score; }
    }
    return best;
  }

  // options : key (clé d'une question), weights (poids par début de chapitre),
  // already (questions déjà retenues pour ce même sujet).
  function pick(pool, count, subject, options) {
    const { key, weights, already } = options;
    const wanted = Math.min(count, pool.length);
    if (wanted <= 0) return [];
    const rank = new Map(load(subject).map((k, i) => [k, i]));
    // 0 = vue à l'instant ; Infinity = jamais vue
    const age = (q) => (rank.has(key(q)) ? rank.get(key(q)) : Infinity);
    const older = (a, b) => (a === b ? 0 : b > a ? 1 : -1);

    const map = new Map();
    mix(pool).forEach((q) => {
      const ch = chapterOf(q);
      if (!map.has(ch)) map.set(ch, { ch, list: [], n: 0, share: 0 });
      map.get(ch).list.push(q);
    });
    const buckets = mix(Array.from(map.values()));
    buckets.forEach((b) => {
      b.lastSeen = Math.min(...b.list.map(age));
      b.list.sort((x, y) => older(age(x), age(y)));
      b.fresh = b.list.filter((q) => age(q) === Infinity).length;
      b.size = b.list.length;
    });
    (already || []).forEach((q) => { const b = map.get(chapterOf(q)); if (b) b.n++; });

    const out = [];
    const take = (b) => { out.push(b.list.shift()); b.n++; if (b.fresh > 0) b.fresh--; };

    if (weights && buckets.length > 1) {
      // Chapitres importants : part fixée par leur poids.
      buckets.forEach((b) => {
        const k = Object.keys(weights).find((p) => b.ch.startsWith(p));
        b.w = k ? weights[k] : 1;
      });
      const sum = buckets.reduce((s, b) => s + b.w, 0) || 1;
      buckets.forEach((b) => {
        const exact = (wanted * b.w) / sum;
        b.rest = exact - Math.floor(exact);
        for (let i = Math.floor(exact); i > 0 && b.list.length; i--) take(b);
      });
      buckets.slice().sort((a, b) => b.rest - a.rest).forEach((b) => {
        if (out.length < wanted && b.list.length) take(b);
      });
    } else {
      // Une question par chapitre d'abord. S'il y a moins de questions que de chapitres,
      // les chapitres laissés de côté la dernière fois passent en premier.
      buckets.slice().sort((a, b) => older(a.lastSeen, b.lastSeen)).forEach((b) => {
        if (out.length < wanted && !b.n && b.list.length) take(b);
      });
    }
    // Le reste va aux chapitres qui ont le plus de questions jamais vues, sans qu'un seul
    // chapitre dépasse deux fois la part moyenne.
    const cap = 2 * Math.ceil((wanted + (already || []).length) / buckets.length);
    while (out.length < wanted) {
      const open = buckets.filter((b) => b.list.length);
      if (!open.length) break;
      const under = open.filter((b) => b.n < cap);
      const score = (b) => (b.fresh || b.size / 1000) / (b.n + 1);
      take((under.length ? under : open).reduce((m, b) => (score(b) > score(m) ? b : m)));
    }
    const order = spread(out);
    remember(subject, order.map(key));
    return order;
  }

  window.QcmDraw = { pick, spread, mix, load, questionKey };
})();
