// Chiffres de l'accueil (chapitres, QCM par quiz, timer) qui suivent les réglages.
// Utilisé par Douleur, Procédure, Procédure II (les autres matières passent par sandbox.js).
(function () {
  function $(id) { return document.getElementById(id); }
  function refresh() {
    var mod = typeof activeModule !== "undefined" ? activeModule : "sandbox";
    var qc = $("question-count");
    var el = mod === "partiel" ? $("partiel-size") : $("exam-size");
    var n = parseInt(el && el.value, 10);
    if (qc && isFinite(n)) qc.textContent = String(n);
    var t = $("stat-timer"), gt = $("global-timer");
    if (t && gt) {
      var m = parseInt(gt.value, 10);
      t.textContent = isFinite(m) && m > 0 ? m + "'" : "—";
    }
  }
  // Boutons de chapitres du mode « S'entraîner » (rien de choisi = tous les chapitres).
  function chapterChips() {
    var list = $("chapter-quick-list"), select = $("chapter-filter");
    if (!list || !select || select.options.length < 2) return;
    var options = Array.prototype.slice.call(select.options);
    var all = options[0];
    function paint() {
      Array.prototype.forEach.call(list.children, function (chip, i) {
        chip.classList.toggle("active", options[i].selected);
        chip.setAttribute("aria-pressed", String(options[i].selected));
      });
    }
    options.forEach(function (option) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chapter-chip";
      chip.textContent = option.textContent;
      chip.onclick = function () {
        if (option === all) options.forEach(function (o) { o.selected = o === all; });
        else {
          option.selected = !option.selected;
          all.selected = !options.some(function (o) { return o !== all && o.selected; });
        }
        select.dispatchEvent(new Event("change"));
        paint();
        refresh();
      };
      list.appendChild(chip);
    });
    all.selected = true;
    paint();
  }
  function setup() {
    chapterChips();
    var grid = document.querySelector(".stat-grid");
    if (!grid) return;
    Array.prototype.slice.call(grid.querySelectorAll(".stat")).forEach(function (stat) {
      var span = stat.querySelector("span");
      if (!span) return;
      if (/QCM \/ partiel/.test(stat.textContent)) {
        span.id = "question-count";
        stat.lastChild.textContent = "QCM par quiz";
      } else if (/Timer/.test(stat.textContent)) span.id = "stat-timer";
      else if (/Partiels possibles/.test(stat.textContent)) stat.remove();
    });
    // La durée se règle déjà en haut (« Durée du quiz »), on cache le doublon du partiel.
    var pt = $("partiel-timer");
    if (pt && $("global-timer") && pt.parentElement) pt.parentElement.style.display = "none";
    ["exam-size", "partiel-size", "global-timer"].forEach(function (id) {
      var e = $(id);
      if (e) { e.addEventListener("change", refresh); e.addEventListener("input", refresh); }
    });
    if (typeof window.switchModule === "function") {
      var orig = window.switchModule;
      window.switchModule = function () {
        var r = orig.apply(this, arguments);
        refresh();
        return r;
      };
    }
    refresh();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup);
  else setup();
})();
