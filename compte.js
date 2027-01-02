// Tout le monde peut visiter le site. Le compte est demandé au moment de lancer des questions,
// une bataille ou un message (voir GUARDED).
// Les comptes sont gardés dans le navigateur (nom + code PIN), comme avant.
(function () {
  var ACCOUNTS = "qcm_local_accounts_v1", SIGNED = "qcm_signed_user", CLAIM = "qcm_claim_guest";

  // Navigateur qui refuse d'enregistrer : on ne peut pas garder de compte, donc on ne bloque pas.
  function canStore() {
    try { localStorage.setItem("qcm_test", "1"); localStorage.removeItem("qcm_test"); return true; } catch (e) { return false; }
  }
  function accounts() {
    try { return JSON.parse(localStorage.getItem(ACCOUNTS) || "{}") || {}; } catch (e) { return {}; }
  }
  function has(all, name) { return Object.prototype.hasOwnProperty.call(all, name); }
  function me() {
    try {
      var name = (localStorage.getItem(SIGNED) || "").trim();
      return name && has(accounts(), name) ? name : "";
    } catch (e) { return ""; }
  }

  // Boutons qui demandent un compte
  var GUARDED = '.btn-start, #startTrain, #startExam, #acct-btn, #create-account-btn, #login-account-btn, #chat-send-btn, #chat-mini-send,' +
    '[onclick^="startQuiz"], [onclick^="createRoom"], [onclick^="joinRoom"], [onclick^="playVsAI"], [onclick^="sendQuizChatMessage"]';
  var GUARDED_INPUTS = "#chat-input, #chat-mini-input, #quiz-chat-input";

  var css =
    "#acc-gate{position:fixed;inset:0;z-index:99999;overflow:auto;display:flex;padding:20px;background:var(--bg);color:var(--text)}" +
    "#acc-gate form{margin:auto;width:100%;max-width:400px;padding:24px;border:1px solid var(--line);border-radius:14px;background:var(--surface);text-align:left}" +
    "#acc-gate h2{font-size:1.35rem;margin:0 0 6px;color:var(--text)}" +
    "#acc-gate p{margin:0;color:var(--muted);font-size:.92rem;line-height:1.45}" +
    "#acc-gate .keep{margin-top:14px;padding:12px;border-radius:8px;background:var(--ok-soft);color:var(--text)}" +
    "#acc-gate label{display:block;margin:16px 0 6px;font-weight:700;font-size:.92rem;color:var(--text)}" +
    "#acc-gate input{width:100%;box-sizing:border-box;margin:0;padding:12px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--text);font:inherit}" +
    "#acc-gate .go{width:100%;margin-top:18px;padding:13px;border:0;border-radius:8px;background:var(--accent);color:var(--on-accent);font:inherit;font-weight:700;cursor:pointer}" +
    "#acc-gate .alt{width:100%;margin-top:10px;padding:11px;border:1px solid var(--line);border-radius:8px;background:transparent;color:var(--text);font:inherit;font-weight:600;cursor:pointer}" +
    "#acc-gate .msg{min-height:20px;margin-top:12px;color:var(--ko);font-weight:600}";

  function show() {
    if (document.getElementById("acc-gate")) return;
    if (!document.getElementById("acc-css")) {
      var style = document.createElement("style");
      style.id = "acc-css";
      style.textContent = css;
      document.head.appendChild(style);
    }
    var before = document.activeElement;
    var gate = document.createElement("div");
    gate.id = "acc-gate";
    gate.innerHTML =
      '<form role="dialog" aria-modal="true" aria-labelledby="acc-title"><h2 id="acc-title"></h2><p id="acc-sub"></p>' +
      '<p class="keep"><b>Tes scores sont conservés.</b> Ceux que tu as déjà faits sur cet appareil passent à ton nom.</p>' +
      '<label for="acc-user">Ton prénom ou ton pseudo</label><input id="acc-user" maxlength="20" autocomplete="username" autocapitalize="none">' +
      '<label for="acc-pin">Ton code PIN (4 à 8 chiffres)</label><input id="acc-pin" type="password" inputmode="numeric" maxlength="8">' +
      '<div class="msg" id="acc-msg" role="alert"></div><button class="go" type="submit"></button><button class="alt" type="button"></button><button class="alt" id="acc-close" type="button">Continuer à visiter</button></form>';
    document.body.appendChild(gate);
    var hidden = Array.prototype.filter.call(document.body.children, function (el) { return el !== gate && !el.inert; });
    hidden.forEach(function (el) { el.inert = true; });
    document.documentElement.style.overflow = "hidden";
    function close() {
      gate.remove();
      hidden.forEach(function (el) { el.inert = false; });
      document.documentElement.style.overflow = "";
      if (before && before.focus) before.focus();
    }
    gate.onkeydown = function (e) { if (e.key === "Escape") close(); };

    var $ = function (id) { return document.getElementById(id); };
    $("acc-close").onclick = close;
    var go = gate.querySelector(".go"), alt = gate.querySelector(".alt");
    var create = !Object.keys(accounts()).length, confirmed = "";
    function paint() {
      $("acc-title").textContent = create ? "Crée ton compte" : "Connecte-toi";
      $("acc-sub").textContent = create
        ? "Il faut un compte pour t'entraîner. C'est gratuit et sans email. Ton nom et tes scores seront visibles dans le classement."
        : "Entre ton pseudo et ton code PIN.";
      go.textContent = create ? "Créer mon compte" : "Me connecter";
      alt.textContent = create ? "J'ai déjà un compte sur cet appareil" : "Créer un nouveau compte";
      $("acc-pin").autocomplete = create ? "new-password" : "current-password";
      $("acc-msg").textContent = "";
      confirmed = "";
    }
    function enter(name) {
      localStorage.setItem(SIGNED, name);
      localStorage.setItem(CLAIM, name); // ses scores d'invité passent à son nom après le rechargement
      location.reload(); // les pages lisent le pseudo à l'ouverture
    }
    alt.onclick = function () { create = !create; paint(); $("acc-user").focus(); };
    gate.querySelector("form").onsubmit = function (e) {
      e.preventDefault();
      var name = $("acc-user").value.trim().toLowerCase(), pin = $("acc-pin").value.trim(), all = accounts();
      var msg = function (t) { $("acc-msg").textContent = t; };
      if (!name) return msg("Écris ton prénom ou un pseudo.");
      if (!create) {
        if (!has(all, name)) return msg("Ce compte n'existe pas sur cet appareil.");
        if (all[name].pin !== pin) return msg("Le code PIN n'est pas bon.");
        return enter(name);
      }
      if (/^(invit[ée]|guest|admin|ia)\b/.test(name)) return msg("Ce pseudo n'est pas possible, choisis-en un autre.");
      if (has(all, name)) return msg("Ce compte existe déjà ici. Clique sur « J'ai déjà un compte ».");
      if (!/^\d{4,8}$/.test(pin)) return msg("Le code PIN doit avoir 4 à 8 chiffres.");
      var save = function () {
        all[name] = { pin: pin, history: [] };
        localStorage.setItem(ACCOUNTS, JSON.stringify(all));
        enter(name);
      };
      var remote = window.QCM_REMOTE;
      if (confirmed === name || !remote || !remote.fetchResults) return save();
      // Le pseudo apparaît déjà dans le classement : on prévient, sans bloquer.
      go.disabled = true;
      var late = new Promise(function (ok) { setTimeout(function () { ok([]); }, 2500); });
      Promise.race([remote.fetchResults({ limit: 1000 }), late])
        .catch(function () { return []; })
        .then(function (rows) {
          go.disabled = false;
          var taken = rows.some(function (r) { return String(r.user).trim().toLowerCase() === name; });
          if (!taken) return save();
          confirmed = name;
          go.textContent = "C'est bien moi";
          msg("Ce pseudo est déjà dans le classement. Si c'est toi sur un autre appareil, continue. Sinon, change-le.");
        });
    };
    $("acc-user").oninput = function () { if (confirmed) { confirmed = ""; go.textContent = "Créer mon compte"; $("acc-msg").textContent = ""; } };
    paint();
    $("acc-user").focus();
  }

  function claim(name) {
    var remote = window.QCM_REMOTE;
    if (localStorage.getItem(CLAIM) !== name || !remote || !remote.claimGuestScores) return;
    remote.claimGuestScores(name).then(function (done) { if (done) localStorage.removeItem(CLAIM); });
  }
  function check() {
    if (!canStore()) return;
    var name = me();
    if (name) claim(name);
  }
  // Écoute avant les boutons de la page : sans compte, l'action est remplacée par l'écran de compte.
  function guard(e, selector) {
    var t = e.target;
    if (!t || !t.closest || !t.closest(selector) || me() || !canStore()) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    show();
  }
  window.addEventListener("click", function (e) { guard(e, GUARDED); }, true);
  ["keydown", "keypress"].forEach(function (type) {
    window.addEventListener(type, function (e) { if (e.key === "Enter" && !e.shiftKey) guard(e, GUARDED_INPUTS); }, true);
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", check);
  else check();
})();
