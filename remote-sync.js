(function () {
  var DEFAULT_TABLE = "leaderboard";
  var lastResultSignature = "";
  var lastResultAt = 0;

  function getConfig() {
    var cfg = window.QCM_SUPABASE || {};
    var url = String(cfg.url || "").replace(/\/$/, "");
    var key = String(cfg.anonKey || "").trim();
    var table = String(cfg.table || DEFAULT_TABLE).trim() || DEFAULT_TABLE;
    return { url: url, key: key, table: table };
  }

  function hasRemote() {
    var cfg = getConfig();
    return !!(cfg.url && cfg.key);
  }

  function toNumber(value, fallback) {
    var n = Number(value);
    return Number.isFinite(n) ? n : fallback;
  }

  function toIsoDate(value) {
    if (!value) return new Date().toISOString();
    var d = new Date(value);
    if (Number.isNaN(d.getTime())) return new Date().toISOString();
    return d.toISOString();
  }

  function normalizeEntry(item) {
    var raw = item || {};
    var normalizeSubject = function (value) {
      var subject = String(value || "Inconnu")
        .trim()
        .toLowerCase();
      if (subject === "patho" || subject === "pathologie") return "Pathologie";
      if (subject === "anat" || subject === "anatomie") return "Anat";
      if (subject === "douleur") return "Douleur";
      if (
        subject === "proced" ||
        subject === "procédure" ||
        subject === "procedure"
      )
        return "Procédure";
      if (subject === "general" || subject === "général") return "Général";
      return String(value || "Inconnu").slice(0, 120);
    };
    return {
      date: toIsoDate(raw.date),
      subject: normalizeSubject(raw.subject),
      user: String(raw.user || "Invite").slice(0, 120),
      score: toNumber(raw.score, 0),
      max: toNumber(raw.max, 0),
      pct: toNumber(raw.pct, 0),
    };
  }

  function request(path, init) {
    var cfg = getConfig();
    if (!cfg.url || !cfg.key) {
      return Promise.resolve({ ok: false, reason: "missing-config" });
    }

    var headers = Object.assign(
      {
        apikey: cfg.key,
        Authorization: "Bearer " + cfg.key,
      },
      (init && init.headers) || {},
    );

    var options = Object.assign({}, init || {}, { headers: headers });
    if (
      !options.cache &&
      String(options.method || "GET").toUpperCase() === "GET"
    ) {
      options.cache = "no-store";
    }

    return fetch(cfg.url + path, options);
  }

  function parseErrorResponse(response) {
    if (!response)
      return Promise.resolve({ status: 0, message: "Aucune reponse reseau" });
    return response
      .json()
      .then(function (payload) {
        var message =
          payload && (payload.message || payload.error || payload.hint)
            ? String(payload.message || payload.error || payload.hint)
            : "HTTP " + response.status;
        return { status: response.status, message: message };
      })
      .catch(function () {
        return { status: response.status, message: "HTTP " + response.status };
      });
  }

  function normalizeChatSubject(value) {
    var subject = String(value || "General")
      .trim()
      .toLowerCase();
    if (subject === "patho" || subject === "pathologie") return "Pathologie";
    if (subject === "anat" || subject === "anatomie") return "Anat";
    if (
      subject === "proced" ||
      subject === "procedures" ||
      subject === "procédures"
    )
      return "Proced";
    if (subject === "douleur") return "Douleur";
    if (subject === "general" || subject === "général") return "General";
    return String(value || "General").slice(0, 120);
  }

  function leaderboardSignature(entry) {
    var normalized = normalizeEntry(entry);
    return [
      normalized.date,
      normalized.subject,
      normalized.user,
      normalized.score,
      normalized.max,
      normalized.pct,
    ].join("|");
  }

  // Les invités (sans compte) reçoivent un numéro propre à l'appareil,
  // pour qu'on puisse les différencier dans le classement.
  function isGuestName(name) {
    var n = String(name || "").trim().toLowerCase();
    return !n || n === "invité" || n === "invite" || n === "guest";
  }

  function guestName(name) {
    if (!isGuestName(name)) return name;
    var code = "";
    try {
      code = localStorage.getItem("qcm_guest_code") || "";
      if (!/^\d{4}$/.test(code)) {
        code = String(Math.floor(1000 + Math.random() * 9000));
        localStorage.setItem("qcm_guest_code", code);
      }
    } catch (e) {
      code = "";
    }
    return code ? "Invité #" + code : "Invité";
  }

  // Un invité qui crée son compte récupère ses scores : une ligne de plus dans la table feedback,
  // « [compte] 1234 léa », et le classement affiche ce nom pour « Invité #1234 ».
  var ACCOUNT_MARK = "[compte]";
  function isAccountRow(row) {
    return !!row && row.type === "contact" && String(row.message || "").indexOf(ACCOUNT_MARK + " ") === 0;
  }
  function claimGuestScores(name) {
    var code = "";
    try { code = localStorage.getItem("qcm_guest_code") || ""; } catch (e) {}
    if (!hasRemote()) return Promise.resolve(false);
    var guest = "Invité #" + code;
    // Sur cet appareil : ses résultats passent à son nom, puis le numéro d'invité est oublié.
    [MINE_KEY, PENDING_KEY, "qcm_leaderboard_v1"].forEach(function (key) {
      var list = readList(key);
      if (!list.length) return;
      list.forEach(function (x) {
        var entry = x && x.p ? x.p : x;
        if (entry && (entry.user === guest || isGuestName(entry.user))) entry.user = name;
      });
      writeList(key, list);
    });
    if (!/^\d{4}$/.test(code)) return Promise.resolve(true);
    try { localStorage.removeItem("qcm_guest_code"); } catch (e) {}
    // Si l'envoi échoue, pushFeedback garde la ligne et la renvoie plus tard.
    return pushFeedback({
      date: new Date().toISOString(), subject: "General", user: name, type: "contact",
      message: ACCOUNT_MARK + " " + code + " " + name,
    }).then(function () { return true; });
  }
  // rows : lignes « [compte] ». Renvoie une fonction qui donne le nom à afficher pour un résultat.
  function accountNamer(rows) {
    var owners = {};
    rows.filter(isAccountRow).forEach(function (row) {
      var m = String(row.message).match(/^\[compte\] (\d{4}) (.+)$/), at = new Date(row.date).getTime();
      if (!m || !at) return;
      (owners["Invité #" + m[1]] = owners["Invité #" + m[1]] || []).push({ at: at, name: m[2] });
    });
    return function (entry) {
      // Le premier compte créé après ce score ; un score plus récent vient d'un autre invité.
      var at = new Date(entry.date).getTime(), best = null;
      (owners[entry.user] || []).forEach(function (o) {
        if (o.at >= at && (!best || o.at < best.at)) best = o;
      });
      return best ? best.name : entry.user;
    };
  }
  function fetchAccountRows() {
    return request("/rest/v1/feedback?select=date,type,message&type=eq.contact&message=like." +
      encodeURIComponent(ACCOUNT_MARK + " *") + "&order=date.desc&limit=1000", { method: "GET" })
      .then(function (response) { return response && response.ok ? response.json() : []; })
      .then(function (rows) { return Array.isArray(rows) ? rows : []; })
      .catch(function () { return []; });
  }

  function pushResult(entry) {
    if (!hasRemote())
      return Promise.resolve({ ok: false, reason: "missing-config" });

    var cfg = getConfig();
    var payload = normalizeEntry(entry);
    payload.user = guestName(payload.user);
    var signature = leaderboardSignature(payload);
    var now = Date.now();

    if (signature === lastResultSignature && now - lastResultAt < 5000) {
      return Promise.resolve({
        ok: true,
        skipped: true,
        reason: "duplicate-result",
      });
    }

    lastResultSignature = signature;
    lastResultAt = now;

    rememberMine(payload);
    return sendResult(payload).then(function (res) {
      if (!res.ok) queuePending(payload);
      return res;
    });
  }

  // Envoi d'un résultat. keepalive : l'envoi continue même si on quitte la page.
  function sendResult(payload) {
    var cfg = getConfig();
    return request("/rest/v1/" + encodeURIComponent(cfg.table), {
      method: "POST",
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(payload),
    })
      .then(function (response) {
        return {
          ok: !!(response && response.ok),
          status: response ? response.status : 0,
        };
      })
      .catch(function () {
        return { ok: false, reason: "network-error" };
      });
  }

  // Résultats pas encore envoyés (réseau coupé, page fermée...) : renvoyés au prochain chargement.
  var PENDING_KEY = "qcm_pending_results_v1";
  var MINE_KEY = "qcm_my_results_v1";
  function readList(key) {
    try {
      var v = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(v) ? v : [];
    } catch (e) {
      return [];
    }
  }
  function writeList(key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch (e) {}
  }
  function queuePending(payload) {
    var list = readList(PENDING_KEY);
    var sig = leaderboardSignature(payload);
    if (list.some(function (x) { return leaderboardSignature(x.p) === sig; })) return;
    list.push({ p: payload, tries: 0 });
    writeList(PENDING_KEY, list.slice(-50));
  }
  // Historique de cet appareil : affiché dans le classement même si l'envoi a échoué.
  function rememberMine(payload) {
    var list = readList(MINE_KEY);
    list.unshift(payload);
    writeList(MINE_KEY, list.slice(0, 300));
  }
  function getMyResults() {
    return readList(MINE_KEY);
  }
  var flushing = false;
  function flushPending() {
    if (flushing || !hasRemote()) return Promise.resolve();
    var list = readList(PENDING_KEY);
    if (!list.length) return Promise.resolve();
    flushing = true;
    var left = [];
    return list
      .reduce(function (chain, item) {
        return chain.then(function () {
          return sendResult(item.p).then(function (res) {
            if (!res.ok && (item.tries || 0) < 10) left.push({ p: item.p, tries: (item.tries || 0) + 1 });
          });
        });
      }, Promise.resolve())
      .then(function () {
        writeList(PENDING_KEY, left);
        flushing = false;
      });
  }

  function fetchResults(options) {
    if (!hasRemote()) return Promise.resolve([]);

    var cfg = getConfig();
    var limit = toNumber(options && options.limit, 300);
    if (!Number.isFinite(limit) || limit < 1) limit = 300;
    if (limit > 1000) limit = 1000;

    var query =
      "/rest/v1/" +
      encodeURIComponent(cfg.table) +
      "?select=date,subject,user,score,max,pct" +
      "&order=date.desc" +
      "&limit=" +
      limit;

    var results = request(query, { method: "GET" })
      .then(function (response) {
        if (!response || !response.ok) return [];
        return response.json().catch(function () {
          return [];
        });
      });
    return Promise.all([results, fetchAccountRows()])
      .then(function (both) {
        if (!Array.isArray(both[0])) return [];
        var nameOf = accountNamer(both[1]);
        return both[0].map(normalizeEntry).map(function (entry) {
          entry.user = nameOf(entry);
          return entry;
        });
      })
      .catch(function () {
        return [];
      });
  }

  // Envoi d'un signalement ou d'un message. Si ça ne part pas, il est gardé et renvoyé plus tard.
  var PENDING_FB_KEY = "qcm_pending_feedback_v1";
  function sendFeedback(payload) {
    return request("/rest/v1/feedback", {
      method: "POST",
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(payload),
    })
      .then(function (response) {
        return {
          ok: !!(response && response.ok),
          status: response ? response.status : 0,
        };
      })
      .catch(function () {
        return { ok: false, reason: "network-error" };
      });
  }
  function pushFeedback(report) {
    if (!hasRemote())
      return Promise.resolve({ ok: false, reason: "missing-config" });

    var payload = {
      date: toIsoDate(report.date),
      subject: String(report.subject || "Inconnu").slice(0, 120),
      user: String(report.user || "Invité").slice(0, 120),
      type: String(report.type || "report").slice(0, 50),
      chapter: String(report.chapter || "").slice(0, 120),
      question: String(report.question || "").slice(0, 500),
      description: String(report.description || "").slice(0, 2000),
      message: String(report.message || "").slice(0, 2000),
    };
    return sendFeedback(payload).then(function (res) {
      if (!res.ok) {
        var list = readList(PENDING_FB_KEY);
        list.push({ p: payload, tries: 0 });
        writeList(PENDING_FB_KEY, list.slice(-50));
      }
      return res;
    });
  }
  var flushingFb = false;
  function flushPendingFeedback() {
    var list = readList(PENDING_FB_KEY);
    if (flushingFb || !hasRemote() || !list.length) return Promise.resolve();
    flushingFb = true;
    // La file est vidée d'abord : un envoi fait pendant ce temps peut s'y ajouter sans être perdu.
    writeList(PENDING_FB_KEY, []);
    return list
      .reduce(function (chain, item) {
        return chain.then(function () {
          return sendFeedback(item.p).then(function (res) {
            var tries = (item.tries || 0) + 1;
            if (!res.ok && tries < 10)
              writeList(PENDING_FB_KEY, readList(PENDING_FB_KEY).concat([{ p: item.p, tries: tries }]));
          });
        });
      }, Promise.resolve())
      .then(function () { flushingFb = false; });
  }
  function isFeedbackPending(date) {
    return readList(PENDING_FB_KEY).some(function (x) { return x.p.date === toIsoDate(date); });
  }

  // Questions signalées. « Traité » est une ligne de plus dans la même table (type contact,
  // déjà utilisé par le site) : tous les appareils voient ainsi que la question est réglée.
  var RESOLVED_MARK = "[signalement traité]";
  function cleanText(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, " ").trim();
  }
  // Un signalement contient « énoncé | Réponse du site : … » : seul l'énoncé identifie la question.
  // Marche vidéo pose le même énoncé pour plusieurs patients : on ajoute le patient.
  function flagKey(subject, chapter, question) {
    var q = String(question || "").split(/\s*\|\s*R[ée]ponse du site\s*:/i)[0].replace(/\s*\(vidéo : .*\)\s*$/, "");
    var key = cleanText(q).slice(0, 200);
    if (key && subject === "Marche vidéo")
      key += " # " + cleanText(String(chapter || "").replace(/\s*\[[^\]]*\]\s*$/, "")).slice(0, 80);
    return key;
  }
  function isResolvedRow(row) {
    return !!row && row.message === RESOLVED_MARK;
  }
  // rows : lignes de la table feedback. Renvoie { clé: true } pour les questions encore signalées.
  function openFlags(rows) {
    var reported = {}, resolved = {}, open = {};
    rows.forEach(function (r) {
      var isDone = isResolvedRow(r);
      if (!isDone && r.type !== "report") return;
      var k = flagKey(r.subject, r.chapter, r.question), t = new Date(r.date).getTime() || 0;
      if (!k) return;
      var target = isDone ? resolved : reported;
      target[k] = Math.max(target[k] || 0, t);
    });
    Object.keys(reported).forEach(function (k) {
      if (!(resolved[k] >= reported[k])) open[k] = true;
    });
    return open;
  }
  function fetchFlags() {
    if (!hasRemote()) return Promise.reject(new Error("missing-config"));
    return request("/rest/v1/feedback?select=date,type,subject,chapter,question,message&question=neq.&order=date.desc&limit=1000", { method: "GET" })
      .then(function (response) {
        if (!response || !response.ok) throw new Error("fetchFlags failed");
        return response.json();
      })
      .then(function (rows) { return openFlags(Array.isArray(rows) ? rows : []); });
  }
  function resolveFeedback(report, date) {
    return pushFeedback({
      date: date || new Date().toISOString(),
      subject: report.subject,
      user: "Admin",
      type: "contact",
      chapter: report.chapter,
      question: report.question,
      message: RESOLVED_MARK,
    });
  }

  // « Supprimer » dans Admin : une ligne de plus dans la table, avec les clés à cacher sur tous
  // les appareils. Le signalement d'origine reste dans la base.
  var DELETED_MARK = "[signalements supprimés]";
  function feedbackKey(row) {
    var text = [row.user, row.question, row.description, row.message].join("|"), h = 0;
    for (var i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
    return (new Date(row.date).getTime() || 0) + "-" + h.toString(36);
  }
  function isDeletedRow(row) {
    return !!row && row.type === "contact" && String(row.message || "").indexOf(DELETED_MARK) === 0;
  }
  function deletedKeys(rows) {
    var keys = {};
    rows.filter(isDeletedRow).forEach(function (r) {
      r.message.slice(DELETED_MARK.length).split(/\s+/).forEach(function (k) { if (k) keys[k] = true; });
    });
    return keys;
  }
  function deleteFeedback(rows) {
    var keys = rows.map(feedbackKey), sends = [];
    // 60 clés par ligne : le message est limité à 2000 caractères.
    for (var i = 0; i < keys.length; i += 60)
      sends.push(pushFeedback({
        date: new Date().toISOString(), subject: "General", user: "Admin", type: "contact",
        message: DELETED_MARK + " " + keys.slice(i, i + 60).join(" "),
      }));
    return Promise.all(sends).then(function (all) {
      return { ok: all.every(function (x) { return x.ok; }) };
    });
  }

  function fetchFeedback() {
    if (!hasRemote()) return Promise.resolve([]);

    return request("/rest/v1/feedback?order=date.desc&limit=1000", {
      method: "GET",
      headers: { Accept: "application/json" },
    })
      .then(function (response) {
        if (!response || !response.ok) {
          return parseErrorResponse(response).then(function (err) {
            throw new Error(
              "fetchFeedback failed (" + err.status + "): " + err.message,
            );
          });
        }
        if (!response.json) return [];
        return response.json();
      })
      .then(function (data) {
        return Array.isArray(data) ? data : [];
      })
      .catch(function (error) {
        throw error;
      });
  }

  function pushChatMessage(message) {
    if (!hasRemote())
      return Promise.resolve({ ok: false, reason: "missing-config" });

    var payload = {
      user: String(message.user || "Invité").slice(0, 120),
      subject: normalizeChatSubject(message.subject),
      message: String(message.message || "").slice(0, 2000),
    };

    return request("/rest/v1/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(payload),
    })
      .then(function (response) {
        if (!response || !response.ok) {
          return parseErrorResponse(response).then(function (err) {
            throw new Error(
              "pushChatMessage failed (" + err.status + "): " + err.message,
            );
          });
        }
        return { ok: true, status: response.status };
      })
      .catch(function (error) {
        throw error;
      });
  }

  function fetchChatMessages(subject, limit) {
    if (!hasRemote()) return Promise.resolve([]);

    var subj = encodeURIComponent(normalizeChatSubject(subject));
    var lim = Math.min(Number(limit) || 100, 500);

    return request(
      "/rest/v1/chat?subject=eq." +
        subj +
        "&order=created_at.desc&limit=" +
        lim,
      {
        method: "GET",
        headers: { Accept: "application/json" },
      },
    )
      .then(function (response) {
        if (!response || !response.ok) {
          return parseErrorResponse(response).then(function (err) {
            throw new Error(
              "fetchChatMessages failed (" + err.status + "): " + err.message,
            );
          });
        }
        if (!response.json) return [];
        return response.json();
      })
      .then(function (data) {
        return Array.isArray(data) ? data.reverse() : [];
      })
      .catch(function (error) {
        throw error;
      });
  }

  window.QCM_REMOTE = {
    isConfigured: hasRemote,
    pushResult: pushResult,
    fetchResults: fetchResults,
    flushPending: flushPending,
    getMyResults: getMyResults,
    pendingCount: function () { return readList(PENDING_KEY).length; },
    normalizeEntry: normalizeEntry,
    pushFeedback: pushFeedback,
    fetchFeedback: fetchFeedback,
    isFeedbackPending: isFeedbackPending,
    flagKey: flagKey,
    isResolvedRow: isResolvedRow,
    openFlags: openFlags,
    fetchFlags: fetchFlags,
    resolveFeedback: resolveFeedback,
    feedbackKey: feedbackKey,
    isDeletedRow: isDeletedRow,
    isAccountRow: isAccountRow,
    claimGuestScores: claimGuestScores,
    deletedKeys: deletedKeys,
    deleteFeedback: deleteFeedback,
    pushChatMessage: pushChatMessage,
    fetchChatMessages: fetchChatMessages,
  };

  setTimeout(function () { flushPending(); flushPendingFeedback(); }, 1500);
  try { window.addEventListener("online", function () { flushPending(); flushPendingFeedback(); }); } catch (e) {}
})();
