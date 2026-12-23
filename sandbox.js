let SUBJECT_NAME = "Matière";
let SUBJECT_DESC = "Utilise cette page pour réviser avec un bac à sable dédié.";
let BANK = [];
let QC_BANK = [];

let currentSession = [];
let currentQC = [];
let qcAnswers = [];
let answers = [];
let shuffledOpts = [];
let shuffledCorrects = [];
let currentQ = 0;
let examFinished = false;
let startTime = null;
let timerInterval = null;
let remainingSeconds = 0;
let correctPoints = 0.25;
let wrongPoints = 0.083;
let currentUser = null;
let lastSessionSignature = "";
let lastDrawQuestionKeys = [];
let activeModule = "sandbox";
let selectedChapterQuick = [];
const RECENT_QUESTIONS_STORAGE_PREFIX = "qcm_recent_questions_v1::";
const IS_ANAT_SUBJECT = () =>
  String(SUBJECT_NAME || "").toLowerCase() === "anat";

const ACCOUNTS_STORAGE_KEY = "qcm_local_accounts_v1";
const LEADERBOARD_STORAGE_KEY = "qcm_leaderboard_v1";
const FEEDBACK_STORAGE_KEY = "qcm_feedback_reports_v1";
const memoryStorageFallback = {};
const windowNameStoragePrefix = "QCM_STATE::";

function readWindowNameStorage() {
  if (
    typeof window.name !== "string" ||
    !window.name.startsWith(windowNameStoragePrefix)
  )
    return {};
  try {
    const parsed = JSON.parse(
      window.name.slice(windowNameStoragePrefix.length),
    );
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (e) {
    return {};
  }
}

function writeWindowNameStorage(store) {
  try {
    window.name = windowNameStoragePrefix + JSON.stringify(store);
  } catch (e) {
    return;
  }
}

function safeGetItem(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    const persisted = readWindowNameStorage();
    if (Object.prototype.hasOwnProperty.call(persisted, key))
      return persisted[key];
    return Object.prototype.hasOwnProperty.call(memoryStorageFallback, key)
      ? memoryStorageFallback[key]
      : null;
  }
}

function safeSetItem(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    memoryStorageFallback[key] = String(value);
    const persisted = readWindowNameStorage();
    persisted[key] = String(value);
    writeWindowNameStorage(persisted);
  }
}

function safeRemoveItem(key) {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    delete memoryStorageFallback[key];
    const persisted = readWindowNameStorage();
    delete persisted[key];
    writeWindowNameStorage(persisted);
  }
}

function safeCssEscape(value) {
  if (window.CSS && typeof window.CSS.escape === "function")
    return window.CSS.escape(value);
  return String(value).replace(/(["'\\.#:\[\](),>+~*^$|=\s])/g, "\\$1");
}

function setMessageZone(text) {
  const zone = document.getElementById("message-zone");
  if (zone) zone.textContent = text || "";
}

function showFatalInitError(error) {
  const message =
    error && error.message ? error.message : String(error || "Erreur inconnue");
  const stack =
    error && error.stack
      ? `<pre style="white-space:pre-wrap;margin-top:10px;color:var(--text)">${error.stack}</pre>`
      : "";
  document.body.innerHTML = `
    <div style="max-width:820px;margin:40px auto;padding:20px;border-radius:12px;background:var(--surface2);border:1px solid var(--accent);color:var(--text);font-family:Segoe UI,system-ui,sans-serif">
      <h2 style="margin-bottom:10px;color:var(--accent)">Erreur de chargement de la page</h2>
      <p style="margin-bottom:8px">La page a rencontré une erreur JavaScript pendant l'initialisation.</p>
      <p style="margin-bottom:8px"><strong>Détail :</strong> ${message}</p>
      <p style="margin-bottom:0">Recharge la page (Ctrl+F5). Si l'erreur persiste, envoie ce message.</p>
      ${stack}
    </div>
  `;
}

function loadAccounts() {
  try {
    const raw = safeGetItem(ACCOUNTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") return parsed;
  } catch (e) {
    console.warn("Impossible de charger les comptes locaux", e);
  }
  return {};
}

function saveAccounts(accounts) {
  safeSetItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
}

function loadLeaderboard() {
  try {
    const raw = safeGetItem(LEADERBOARD_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.warn("Impossible de charger le classement local", e);
  }
  return [];
}

function saveLeaderboard(entries) {
  safeSetItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(entries));
}

function recordLeaderboardResult(result) {
  const normalized = normalizeStoredResult(result);
  const entries = loadLeaderboard();
  entries.unshift(normalized);
  saveLeaderboard(entries.slice(0, 100));
  if (window.QCM_REMOTE && typeof window.QCM_REMOTE.pushResult === "function")
    window.QCM_REMOTE.pushResult(normalized);
}

function getSignedUser() {
  return (safeGetItem("qcm_signed_user") || "").trim();
}

function setSignedUser(name) {
  if (!name) {
    safeRemoveItem("qcm_signed_user");
    currentUser = null;
    return;
  }
  safeSetItem("qcm_signed_user", name);
  currentUser = name;
}

function normalizeUsername(value) {
  return (value || "").trim().toLowerCase().slice(0, 30);
}
function validatePin(pin) {
  return /^\d{4,8}$/.test(pin || "");
}

function parseStoredDate(value) {
  if (!value) return null;
  const direct = new Date(value);
  if (!Number.isNaN(direct.getTime())) return direct;
  const match = String(value).match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{2,4})(?:\s+(\d{1,2}):(\d{2}))?$/,
  );
  if (!match) return null;
  const day = Number(match[1]),
    month = Number(match[2]) - 1;
  const year = Number(match[3].length === 2 ? `20${match[3]}` : match[3]);
  const hour = Number(match[4] || 0),
    minute = Number(match[5] || 0);
  const parsed = new Date(year, month, day, hour, minute);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function buildResultTimestamp() {
  return new Date().toISOString();
}

function formatStoredDateForDisplay(value) {
  const parsed = parseStoredDate(value);
  return parsed ? parsed.toLocaleString("fr-FR") : String(value || "");
}

function normalizeStoredResult(result) {
  const raw = result || {};
  const parsedDate = parseStoredDate(raw.date);
  return {
    date: parsedDate ? parsedDate.toISOString() : buildResultTimestamp(),
    subject: String(raw.subject || SUBJECT_NAME || "Inconnu"),
    user: String(raw.user || "Invité"),
    score: Number(raw.score),
    max: Number(raw.max),
    pct: Number(raw.pct),
  };
}

function getSelectedQuickChapter() {
  return Array.isArray(selectedChapterQuick) ? [...selectedChapterQuick] : [];
}
function normalizeQuestionText(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}
function normalizeOptionKey(value) {
  return normalizeQuestionText(value).toLowerCase();
}

function sanitizeQuestionEntry(entry) {
  const source = entry || {};
  const originalOptions = Array.isArray(source.opts) ? source.opts : [];
  const parsedAnswerIndex = Number.isInteger(source.a)
    ? source.a
    : parseInt(source.a, 10);
  const safeAnswerIndex = Number.isFinite(parsedAnswerIndex)
    ? parsedAnswerIndex
    : 0;
  const correctText = originalOptions[safeAnswerIndex];
  const uniqueOptions = [],
    seenOptions = new Set();
  let removedOptionCount = 0;
  originalOptions.forEach((option) => {
    const raw = String(option == null ? "" : option);
    const key = normalizeOptionKey(raw);
    if (!key) {
      removedOptionCount += 1;
      return;
    }
    if (seenOptions.has(key)) {
      removedOptionCount += 1;
      return;
    }
    seenOptions.add(key);
    uniqueOptions.push(raw);
  });
  let nextAnswerIndex = uniqueOptions.findIndex(
    (option) => normalizeOptionKey(option) === normalizeOptionKey(correctText),
  );
  if (nextAnswerIndex < 0) {
    if (correctText != null && normalizeOptionKey(correctText)) {
      uniqueOptions.unshift(String(correctText));
      nextAnswerIndex = 0;
    } else nextAnswerIndex = 0;
  }
  if (!uniqueOptions.length) {
    uniqueOptions.push("Option indisponible");
    nextAnswerIndex = 0;
  }
  return {
    entry: {
      ...source,
      q: String(source.q || ""),
      opts: uniqueOptions,
      a: nextAnswerIndex,
    },
    removedOptionCount,
  };
}

function prepareQuestionPool(pool) {
  const uniqueQuestions = [],
    seenQuestions = new Set();
  let duplicateQuestionCount = 0,
    duplicateOptionCount = 0;
  (Array.isArray(pool) ? pool : []).forEach((entry) => {
    const sanitized = sanitizeQuestionEntry(entry);
    const key = questionKey(sanitized.entry);
    if (!key) return;
    if (seenQuestions.has(key)) {
      duplicateQuestionCount += 1;
      duplicateOptionCount += sanitized.removedOptionCount;
      return;
    }
    seenQuestions.add(key);
    duplicateOptionCount += sanitized.removedOptionCount;
    uniqueQuestions.push(sanitized.entry);
  });
  return {
    questions: uniqueQuestions,
    duplicateQuestionCount,
    duplicateOptionCount,
  };
}

function syncChapterFilterSelection(chapters) {
  const filter = document.getElementById("chapter-filter");
  if (!filter) return;
  const wanted = new Set(chapters || []);
  Array.from(filter.options).forEach((option) => {
    option.selected =
      option.value === "all" ? wanted.size === 0 : wanted.has(option.value);
  });
}

function getCurrentGradingConfig() {
  const gradingMode =
    document.getElementById("partiel-grading")?.value || "bac";
  if (gradingMode === "simple")
    return { good: 1, bad: 0, label: "Simple (+1 / 0)" };
  if (gradingMode === "patho")
    return { good: 1, bad: 1 / 3, label: "+1 / −1/3" };
  if (gradingMode === "demi")
    return { good: 1, bad: 1 / 2, label: "+1 / −1/2" };
  if (gradingMode === "custom") {
    const parseCustomValue = (value, fallback) => {
      const normalized = String(value ?? "")
        .replace(",", ".")
        .trim();
      const parsed = parseFloat(normalized);
      return Number.isFinite(parsed) ? parsed : fallback;
    };
    const good = parseCustomValue(
      document.getElementById("custom-good")?.value,
      0.25,
    );
    const bad = parseCustomValue(
      document.getElementById("custom-bad")?.value,
      0.083,
    );
    return { good, bad, label: "Personnalisé" };
  }
  return { good: 0.25, bad: 0.083, label: "Bac (+0,25 / -0,083)" };
}

function styleOptionsPanel() {
  if (document.getElementById("sandbox-enhanced-style")) return;
  const style = document.createElement("style");
  style.id = "sandbox-enhanced-style";
  style.textContent = `
    .options-shell{background:var(--surface2);border:1px solid var(--line);border-radius:14px;padding:14px 14px 12px;box-shadow:none}
    .options-shell .option-heading{font-size:.82rem;font-weight:800;letter-spacing:.08em;color:var(--text);text-transform:uppercase;margin-bottom:10px}
    .options-shell label{display:block;color:var(--text);font-size:.86rem;margin-bottom:8px}
    .options-shell select,.options-shell input[type='number'],.options-shell input[type='text'],.options-shell input[type='password']{width:100%;margin-top:5px;padding:9px 10px;border-radius:10px;border:1px solid var(--accent);background:var(--surface2);color:var(--text)}
    .options-row{display:grid;grid-template-columns:1fr;gap:10px}
    .option-chip{display:inline-flex;align-items:center;gap:8px;padding:7px 10px;border:1px solid var(--accent);background:var(--surface2);border-radius:999px;color:var(--text);font-size:.82rem;margin-right:7px;margin-bottom:8px}
    .option-chip input{width:auto;margin:0}
    .account-shell{margin-top:14px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px}
    .account-shell h3{font-size:.95rem;color:var(--accent);margin-bottom:8px}
    .account-shell p{color:var(--muted);font-size:.82rem;line-height:1.45;margin-bottom:10px}
    .account-actions{display:flex;gap:8px;flex-wrap:wrap}
    .account-btn{padding:8px 12px;border-radius:9px;border:1px solid var(--line);background:var(--surface2);color:var(--text);cursor:pointer;font-weight:700;font-size:.82rem}
    .account-btn:hover{filter:brightness(1.08)}
    .account-badge{display:inline-block;padding:5px 9px;border-radius:999px;background:var(--surface2);color:var(--accent);font-size:.78rem;font-weight:700;margin-bottom:10px}
    .history-list{margin-top:10px;max-height:180px;overflow:auto;border-top:1px solid var(--line);padding-top:8px}
    .history-item{font-size:.78rem;color:var(--text);padding:7px 0;border-bottom:1px solid var(--line)}
    .chapter-chip.active{border-color:var(--accent);background:var(--accent-soft);color:var(--text)}
  `;
  document.head.appendChild(style);
  const sandboxOptions =
    document.getElementById("sandbox-options") ||
    document.getElementById("module-sandbox");
  const commonOptions =
    document.getElementById("common-options") ||
    document.getElementById("module-partiel");
  if (sandboxOptions) {
    sandboxOptions.classList.add("options-shell");
    if (!sandboxOptions.querySelector(".option-heading")) {
      const heading = document.createElement("div");
      heading.className = "option-heading";
      heading.textContent = "Filtres de questions";
      sandboxOptions.prepend(heading);
    }
  }
  if (commonOptions) {
    commonOptions.classList.add("options-shell");
    if (!commonOptions.querySelector(".option-heading")) {
      const heading = document.createElement("div");
      heading.className = "option-heading";
      heading.textContent = "Paramètres de session";
      commonOptions.prepend(heading);
    }
    commonOptions.querySelectorAll("label").forEach((label, idx) => {
      if (
        idx <= 2 &&
        label.querySelector(
          'input[type="checkbox"],input[type="number"],select',
        )
      )
        label.classList.add("option-chip");
    });
  }
}

function ensureHeaderControls() {
  const header = document.getElementById("header");
  if (!header) return;
  let controls = document.getElementById("header-controls");
  if (!controls) {
    controls = document.createElement("div");
    controls.id = "header-controls";
    controls.style.display = "flex";
    controls.style.alignItems = "center";
    controls.style.gap = "8px";
    header.appendChild(controls);
  }
  if (!document.getElementById("header-back-btn")) {
    const backBtn = document.createElement("button");
    backBtn.id = "header-back-btn";
    backBtn.type = "button";
    backBtn.className = "home-btn";
    backBtn.textContent = "Retour";
    backBtn.onclick = goBack;
    controls.appendChild(backBtn);
  }
  if (!document.getElementById("header-home-btn")) {
    const homeBtn = document.createElement("button");
    homeBtn.id = "header-home-btn";
    homeBtn.type = "button";
    homeBtn.className = "home-btn";
    homeBtn.textContent = "Accueil";
    homeBtn.onclick = goHome;
    controls.appendChild(homeBtn);
  }
  function goBack() {
    if (window.history.length > 1) {
      history.back();
    } else {
      window.location.href = "index.html";
    }
  }
}

function injectAccountPanel() {
  if (document.getElementById("account-zone")) return;
  const homeCard = document.querySelector(".home-card");
  if (!homeCard) return;
  const statGrid = homeCard.querySelector(".stat-grid");
  const panel = document.createElement("div");
  panel.id = "account-zone";
  panel.className = "account-shell";
  panel.innerHTML = `<h3>Compte local</h3><p>Crée un compte local pour sauvegarder ton historique de résultats sur cet appareil.</p><div id="account-content"></div>`;
  if (statGrid && statGrid.nextSibling)
    homeCard.insertBefore(panel, statGrid.nextSibling);
  else homeCard.appendChild(panel);
}

function renderAccountPanel() {
  const content = document.getElementById("account-content");
  if (!content) return;
  const accounts = loadAccounts();
  const signed = getSignedUser();
  if (signed && accounts[signed]) currentUser = signed;
  if (!currentUser || !accounts[currentUser]) {
    content.innerHTML = `
      <div class="options-row">
        <label>Nom d'utilisateur<input id="account-username" type="text" placeholder="ex: sara" maxlength="30"></label>
        <label>Code PIN (4 à 8 chiffres)<input id="account-pin" type="password" placeholder="ex: 1234" maxlength="8"></label>
      </div>
      <div class="account-actions" style="margin-top:8px">
        <button class="account-btn" id="create-account-btn" type="button">Créer le compte</button>
        <button class="account-btn" id="login-account-btn" type="button">Se connecter</button>
      </div>`;
    const createBtn = document.getElementById("create-account-btn");
    const loginBtn = document.getElementById("login-account-btn");
    if (createBtn) createBtn.addEventListener("click", createLocalAccount);
    if (loginBtn) loginBtn.addEventListener("click", loginLocalAccount);
    return;
  }
  const history = accounts[currentUser].history || [];
  content.innerHTML = `
    <div class="account-badge">Connecté: ${currentUser}</div>
    <div class="account-actions"><button class="account-btn" id="logout-account-btn" type="button">Se déconnecter</button></div>
    <div class="history-list" id="account-history">
      ${history.length ? history.map((item) => `<div class="history-item">${formatStoredDateForDisplay(item.date)} • ${item.subject} • ${item.score}/${item.max} (${item.pct}%)</div>`).join("") : '<div class="history-item">Aucun résultat enregistré pour le moment.</div>'}
    </div>`;
  const logoutBtn = document.getElementById("logout-account-btn");
  if (logoutBtn) logoutBtn.addEventListener("click", logoutLocalAccount);
}

function createLocalAccount() {
  const usernameInput = document.getElementById("account-username");
  const pinInput = document.getElementById("account-pin");
  const username = normalizeUsername(usernameInput ? usernameInput.value : "");
  const pin = pinInput ? pinInput.value.trim() : "";
  if (!username) {
    alert("Choisis un nom d'utilisateur.");
    return;
  }
  if (!validatePin(pin)) {
    alert("Le code PIN doit contenir 4 à 8 chiffres.");
    return;
  }
  const accounts = loadAccounts();
  if (accounts[username]) {
    alert('Ce compte existe déjà. Utilise "Se connecter".');
    return;
  }
  accounts[username] = { pin, history: [] };
  saveAccounts(accounts);
  setSignedUser(username);
  renderAccountPanel();
}

function loginLocalAccount() {
  const usernameInput = document.getElementById("account-username");
  const pinInput = document.getElementById("account-pin");
  const username = normalizeUsername(usernameInput ? usernameInput.value : "");
  const pin = pinInput ? pinInput.value.trim() : "";
  const accounts = loadAccounts();
  if (!accounts[username]) {
    alert("Compte introuvable.");
    return;
  }
  if (accounts[username].pin !== pin) {
    alert("PIN incorrect.");
    return;
  }
  setSignedUser(username);
  renderAccountPanel();
}

function logoutLocalAccount() {
  setSignedUser("");
  renderAccountPanel();
}

function saveResultForCurrentUser(result) {
  if (!currentUser) return;
  const accounts = loadAccounts();
  if (!accounts[currentUser]) return;
  const history = Array.isArray(accounts[currentUser].history)
    ? accounts[currentUser].history
    : [];
  history.unshift(result);
  accounts[currentUser].history = history.slice(0, 30);
  saveAccounts(accounts);
  renderAccountPanel();
}

function loadFeedbackReports() {
  try {
    const raw = safeGetItem(FEEDBACK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.warn("Impossible de charger les signalements", e);
  }
  return [];
}

function saveFeedbackReports(reports) {
  safeSetItem(FEEDBACK_STORAGE_KEY, JSON.stringify(reports));
}

function reportQuestion(questionIndex, description) {
  const q = currentSession[questionIndex];
  if (!q) return;
  const report = {
    date: buildResultTimestamp(),
    subject: SUBJECT_NAME,
    user: currentUser || "Invité",
    question: String(q.q || "").slice(0, 500),
    chapter: q.ch,
    description: description || "",
    type: "report",
    questionIndex,
    fullQuestion: q,
  };
  const reports = loadFeedbackReports();
  reports.unshift(report);
  saveFeedbackReports(reports.slice(0, 200));
  if (window.QCM_REMOTE && typeof window.QCM_REMOTE.pushFeedback === "function")
    window.QCM_REMOTE.pushFeedback(report).catch(() => {});
}

function openReportModal(questionIndex) {
  const modal = document.getElementById("report-modal");
  if (!modal) {
    console.error("Modal de signalement non trouvé");
    return;
  }
  document.getElementById("report-question-idx").value = questionIndex;
  document.getElementById("report-description").value = "";
  modal.style.display = "flex";
}

function closeReportModal() {
  const modal = document.getElementById("report-modal");
  if (modal) modal.style.display = "none";
}

function submitReport() {
  const idx = parseInt(document.getElementById("report-question-idx").value);
  const desc = document.getElementById("report-description").value.trim();
  if (!desc) {
    alert("Merci de décrire le problème.");
    return;
  }
  reportQuestion(idx, desc);
  closeReportModal();
  alert("Signalement enregistré. Merci !");
}

function renderFeedbackPanel() {
  const panel = document.getElementById("module-feedback");
  if (!panel) return;
  const reports = loadFeedbackReports();
  let html = `<div class="feedback-section"><h3>Signalements de questions</h3><p style="font-size:.82rem;color:var(--muted);margin-bottom:12px">Questions signalées comme potentiellement erronées</p>`;
  if (reports.length === 0) {
    html +=
      '<div style="color:var(--muted);font-size:.85rem">Aucun signalement pour le moment.</div>';
  } else {
    reports.slice(0, 20).forEach((r) => {
      html += `<div style="background:var(--surface2);border-radius:8px;padding:10px;margin-bottom:8px;border-left:3px solid var(--accent)">
        <div style="font-size:.78rem;color:var(--muted)">${r.date ? new Date(r.date).toLocaleString("fr-FR") : "N/A"} • ${r.chapter} • ${r.subject}</div>
        <div style="font-size:.82rem;color:var(--text);margin:6px 0">${r.question}</div>
        <div style="font-size:.78rem;color:var(--muted);font-style:italic">"${r.description}"</div>
        <div style="font-size:.76rem;color:var(--muted);margin-top:4px">Par: ${r.user}</div>
      </div>`;
    });
  }
  html += `</div>
    <div class="feedback-section" style="margin-top:20px;border-top:1px solid var(--line);padding-top:16px">
      <h3>Formulaire de contact</h3>
      <p style="font-size:.82rem;color:var(--muted);margin-bottom:12px">Envoie un message direct</p>
      <div style="display:flex;flex-direction:column;gap:8px">
        <textarea id="contact-message" placeholder="Écris ton message..." style="background:var(--surface2);border:1px solid var(--line);border-radius:8px;padding:10px;color:var(--text);min-height:80px;font-family:inherit;font-size:.85rem;resize:vertical"></textarea>
        <button onclick="sendContactMessage()" style="background:var(--accent);color:var(--on-accent);border:none;padding:10px 16px;border-radius:8px;font-weight:700;cursor:pointer;font-size:.85rem">Envoyer</button>
      </div>
      <div id="contact-status" style="margin-top:8px;font-size:.78rem;color:var(--muted)"></div>
    </div>`;
  panel.innerHTML = html;
}

function renderChatPanel() {
  const panel = document.getElementById("module-chat");
  if (!panel) return;
  panel.innerHTML = `
    <div class="chat-section" style="display:flex;flex-direction:column;height:400px">
      <h3>Chat public</h3>
      <p style="font-size:.82rem;color:var(--muted);margin-bottom:12px">Discute avec d'autres utilisateurs</p>
      <div id="quiz-chat-messages" style="flex:1;overflow-y:auto;background:var(--surface2);border:1px solid var(--line);border-radius:8px;padding:10px;margin-bottom:10px;font-size:.8rem;display:flex;flex-direction:column;gap:8px">
        <div style="color:var(--muted);text-align:center;padding:20px">Chargement...</div>
      </div>
      <div style="display:flex;gap:8px;align-items:flex-end">
        <textarea id="quiz-chat-input" placeholder="Message rapide..." style="flex:1;background:var(--surface2);border:1px solid var(--line);border-radius:8px;padding:8px;color:var(--text);min-height:40px;max-height:80px;font-family:inherit;font-size:.82rem;resize:vertical" maxlength="2000"></textarea>
        <button onclick="sendQuizChatMessage()" style="background:var(--accent);color:var(--on-accent);border:none;padding:8px 12px;border-radius:8px;font-weight:700;cursor:pointer;font-size:.8rem;white-space:nowrap">Envoyer</button>
      </div>
      <div id="quiz-chat-status" style="margin-top:6px;font-size:.76rem;color:var(--muted)"></div>
    </div>`;
  loadQuizChatMessages();
  if (window.__qcmQuizChatInterval) clearInterval(window.__qcmQuizChatInterval);
  window.__qcmQuizChatInterval = setInterval(loadQuizChatMessages, 5000);
}

async function loadQuizChatMessages() {
  const container = document.getElementById("quiz-chat-messages");
  if (!container) return;
  try {
    const subject = SUBJECT_NAME || "General";
    const status = document.getElementById("quiz-chat-status");
    if (
      !window.QCM_REMOTE ||
      typeof window.QCM_REMOTE.fetchChatMessages !== "function"
    ) {
      if (status) status.textContent = "Supabase non configure";
      return;
    }
    const messages = await window.QCM_REMOTE.fetchChatMessages(subject, 50);
    if (status) status.textContent = "";
    if (!Array.isArray(messages)) {
      container.innerHTML =
        '<div style="color:var(--muted)">Erreur chargement messages</div>';
      return;
    }
    if (messages.length === 0) {
      container.innerHTML =
        '<div style="color:var(--muted);text-align:center;padding:20px">Aucun message. Sois le premier !</div>';
      return;
    }
    container.innerHTML = messages
      .map((msg) => {
        const time = msg.created_at
          ? new Date(msg.created_at).toLocaleTimeString("fr-FR", {
              hour: "2-digit",
              minute: "2-digit",
            })
          : "N/A";
        const isOwn = msg.user === (currentUser || "Invité");
        return `<div style="background:${isOwn ? "var(--accent-soft)" : "var(--surface2)"};border-radius:6px;padding:8px;border-left:2px solid ${isOwn ? "var(--accent)" : "var(--ok)"}">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px">
          <span style="font-weight:700;color:var(--text)">${escapeHtml(msg.user)}</span>
          <span style="color:var(--muted);font-size:.75rem">${time}</span>
        </div>
        <div style="color:var(--text)">${escapeHtml(msg.message)}</div>
      </div>`;
      })
      .join("");
    container.scrollTop = container.scrollHeight;
  } catch (error) {
    console.error("Erreur chat:", error);
    const status = document.getElementById("quiz-chat-status");
    if (status)
      status.textContent =
        "Erreur chat: " + (error && error.message ? error.message : "reseau");
  }
}

async function sendQuizChatMessage() {
  const input = document.getElementById("quiz-chat-input");
  const text = input.value.trim();
  if (!text) return;
  if (
    !window.QCM_REMOTE ||
    typeof window.QCM_REMOTE.pushChatMessage !== "function"
  ) {
    alert("Supabase non configuré");
    return;
  }
  try {
    const status = document.getElementById("quiz-chat-status");
    status.textContent = "Envoi...";
    await window.QCM_REMOTE.pushChatMessage({
      user: currentUser || "Invité",
      subject: SUBJECT_NAME || "General",
      message: text,
    });
    input.value = "";
    status.textContent = "✓ Envoyé";
    setTimeout(() => {
      status.textContent = "";
    }, 2000);
    await loadQuizChatMessages();
  } catch (error) {
    console.error("Erreur envoi:", error);
    document.getElementById("quiz-chat-status").textContent =
      "✗ " + (error && error.message ? error.message : "Erreur");
  }
}

function sendContactMessage() {
  const msg = document.getElementById("contact-message")?.value.trim();
  if (!msg) {
    alert("Veuillez entrer un message.");
    return;
  }
  const contact = {
    date: buildResultTimestamp(),
    subject: SUBJECT_NAME,
    user: currentUser || "Invité",
    message: msg,
    type: "contact",
  };
  const reports = loadFeedbackReports();
  reports.unshift({ ...contact });
  saveFeedbackReports(reports.slice(0, 200));
  if (window.QCM_REMOTE && typeof window.QCM_REMOTE.pushFeedback === "function")
    window.QCM_REMOTE.pushFeedback(contact).catch(() => {});
  document.getElementById("contact-message").value = "";
  document.getElementById("contact-status").textContent =
    "✓ Message enregistré";
  setTimeout(() => {
    document.getElementById("contact-status").textContent = "";
  }, 2000);
}

function removeDuplicateIds(scope, id) {
  const nodes = scope.querySelectorAll(`#${safeCssEscape(id)}`);
  if (nodes.length <= 1) return;
  nodes.forEach((node, idx) => {
    if (idx < nodes.length - 1) node.remove();
  });
}

function cleanupDuplicateHomeUI() {
  const home = document.getElementById("home");
  if (!home) return;
  [
    "tab-sandbox",
    "tab-partiel",
    "tab-chapitres",
    "module-sandbox",
    "module-partiel",
    "module-chapitres",
    "chapter-filter",
    "exam-size",
    "partiel-size",
    "partiel-timer",
    "partiel-grading",
    "custom-good",
    "custom-bad",
    "chapter-quick-list",
    "question-count",
    "sc1",
  ].forEach((id) => removeDuplicateIds(home, id));
  const duplicateRows = home.querySelectorAll(".module-tabs");
  if (duplicateRows.length > 1)
    duplicateRows.forEach((row, idx) => {
      if (idx < duplicateRows.length - 1) row.remove();
    });
}

// ── Questions rédigées : nombre de questions courtes et de cas cliniques réglable ──
function qcSourceList() {
  const src = window.QCBANK || window.QC_BANK || QC_BANK || [];
  return Array.isArray(src) ? src.filter(Boolean) : [];
}

function qcHasKinds() {
  return qcSourceList().some((x) => x.kind === "courte" || x.kind === "grande");
}

function qcSettingsKey() {
  return "qcm_qc_settings::" + (window.SUBJECT_NAME || SUBJECT_NAME || "");
}

function readQcSettings() {
  const defaults = Object.assign({ courtes: 4, grandes: 0 }, window.QC_DEFAULTS || {});
  try {
    const saved = JSON.parse(localStorage.getItem(qcSettingsKey()) || "null");
    if (saved && Number.isFinite(saved.courtes) && Number.isFinite(saved.grandes)) return saved;
  } catch (e) {}
  return defaults;
}

function currentQcSettings() {
  const c = parseInt(document.getElementById("qc-courtes")?.value, 10);
  const g = parseInt(document.getElementById("qc-grandes")?.value, 10);
  const saved = readQcSettings();
  return {
    courtes: Number.isFinite(c) ? c : saved.courtes,
    grandes: Number.isFinite(g) ? g : saved.grandes,
  };
}

function drawWrittenQuestions() {
  const src = qcSourceList();
  const { courtes, grandes } = currentQcSettings();
  const pick = (list, n) => shuffle(list.slice()).slice(0, Math.max(0, n));
  if (!qcHasKinds()) return pick(src, courtes);
  const grandesList = src.filter((x) => x.kind === "grande");
  const courtesList = src.filter((x) => x.kind !== "grande");
  // questions courtes réparties sur des chapitres différents
  const byCh = new Map();
  shuffle(courtesList.slice()).forEach((x) => {
    const k = x.ch || "";
    if (!byCh.has(k)) byCh.set(k, []);
    byCh.get(k).push(x);
  });
  // Les questions déjà vues récemment passent en dernier (variété d'un partiel à l'autre).
  const seen = qcSeenList();
  const age = (x) => { const k = seen.indexOf(qcKey(x)); return k < 0 ? -1 : 1000 - k; };
  const fresh = (a, b) => age(a) - age(b);
  byCh.forEach((list) => list.sort(fresh));
  const buckets = shuffle(Array.from(byCh.values()));
  const chosen = [];
  while (chosen.length < Math.min(courtes, courtesList.length)) {
    buckets.forEach((bk) => { if (chosen.length < courtes && bk.length) chosen.push(bk.shift()); });
  }
  // Cas cliniques : pas vus récemment d'abord, et jamais deux du même thème dans un tirage.
  const gl = shuffle(grandesList.slice()).sort(fresh);
  const gChosen = [], themes = new Set();
  const thg = (t) => String(t || "").split("-")[0]; // ecg-sca, ecg-acr… = même famille
  gl.forEach((x) => { if (gChosen.length < grandes && !(x.th && themes.has(thg(x.th)))) { gChosen.push(x); if (x.th) themes.add(thg(x.th)); } });
  gl.forEach((x) => { if (gChosen.length < grandes && !gChosen.includes(x)) gChosen.push(x); });
  const out = gChosen.concat(chosen);
  qcRememberSeen(out);
  return out;
}

function qcKey(x) { return String((x && x.q) || "").slice(0, 80); }
function qcSeenKey() { return "qc_seen::" + (typeof SUBJECT_NAME !== "undefined" ? SUBJECT_NAME : "x"); }
function qcSeenList() {
  try { const v = JSON.parse(safeGetItem(qcSeenKey()) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; }
}
// Liste du plus récent (index 0) au plus ancien.
function qcRememberSeen(list) {
  const keys = list.map(qcKey);
  const prev = qcSeenList().filter((k) => !keys.includes(k));
  safeSetItem(qcSeenKey(), JSON.stringify(keys.concat(prev).slice(0, 120)));
}

function ensureQcControls() {
  if (document.getElementById("qc-box")) return;
  const src = qcSourceList();
  if (!src.length) return;
  const anchor = document.getElementById("grading-box");
  if (!anchor) return;
  const kinds = qcHasKinds() && src.some((x) => x.kind === "grande");
  const nC = src.filter((x) => x.kind !== "grande").length;
  const nG = src.filter((x) => x.kind === "grande").length;
  const saved = readQcSettings();
  const opts = (max, val) =>
    Array.from({ length: max + 1 }, (_, i) => `<option value="${i}"${i === val ? " selected" : ""}>${i}</option>`).join("");
  const selStyle = "width:100%;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--surface2);color:var(--text)";
  const lblStyle = "display:block;color:var(--text);margin-bottom:6px;font-size:.84rem";
  const box = document.createElement("div");
  box.id = "qc-box";
  box.style.cssText = "background:var(--surface2);border:1px solid var(--line);border-radius:10px;padding:12px;margin-bottom:12px;text-align:left";
  box.innerHTML = `
    <div style="display:grid;grid-template-columns:${kinds ? "1fr 1fr" : "1fr"};gap:10px">
      <div>
        <label for="qc-courtes" style="${lblStyle}">${kinds ? "Questions courtes" : "Questions rédigées"} (${nC} dispo)</label>
        <select id="qc-courtes" style="${selStyle}">${opts(Math.min(nC, 15), Math.min(saved.courtes, nC))}</select>
      </div>
      ${kinds ? `<div>
        <label for="qc-grandes" style="${lblStyle}">Cas cliniques / grandes questions (${nG} dispo)</label>
        <select id="qc-grandes" style="${selStyle}">${opts(Math.min(nG, 6), Math.min(saved.grandes, nG))}</select>
      </div>` : ""}
    </div>
    <div style="font-size:.8rem;color:var(--muted);line-height:1.45;margin-top:8px">À la fin du quiz, sous la note. Mets 0 pour ne pas en avoir.</div>`;
  anchor.insertAdjacentElement("afterend", box);
  const save = () => {
    try { localStorage.setItem(qcSettingsKey(), JSON.stringify(currentQcSettings())); } catch (e) {}
  };
  box.querySelectorAll("select").forEach((el) => el.addEventListener("change", save));
}

function initSandboxPage() {
  cleanupDuplicateHomeUI();
  try { ensureQcControls(); } catch (e) { console.warn(e); }
  try { ensureDisplayToggle(); } catch (e) { console.warn(e); }
  SUBJECT_NAME = window.SUBJECT_NAME || SUBJECT_NAME;
  SUBJECT_DESC = window.SUBJECT_DESC || SUBJECT_DESC;
  BANK = window.BANK || BANK;
  QC_BANK = window.QC_BANK || QC_BANK;

  const homeTitle = document.getElementById("home-title");
  const homeDesc = document.getElementById("home-desc");
  const chapterCount = document.getElementById("sc1");
  const questionCount = document.getElementById("question-count");
  const examSize = document.getElementById("exam-size");
  let messageZone = document.getElementById("message-zone");

  if (!messageZone) {
    const homeCard = document.querySelector(".home-card");
    const accountZone = document.getElementById("account-zone");
    messageZone = document.createElement("div");
    messageZone.id = "message-zone";
    messageZone.style.color = "var(--muted)";
    messageZone.style.fontSize = ".86rem";
    messageZone.style.lineHeight = "1.45";
    messageZone.style.margin = "0 0 10px";
    if (homeCard)
      homeCard.insertBefore(
        messageZone,
        accountZone || homeCard.querySelector(".btn-start") || null,
      );
  }

  if (
    !homeTitle ||
    !homeDesc ||
    !chapterCount ||
    !questionCount ||
    !messageZone ||
    !examSize
  ) {
    throw new Error(
      "Structure HTML incomplète: un ou plusieurs éléments requis sont absents.",
    );
  }

  const prepared = prepareQuestionPool(BANK);
  const questionBank = prepared.questions;
  const customHomeTitle = window.HOME_TITLE || "";
  homeTitle.textContent = customHomeTitle || `Bac à sable ${SUBJECT_NAME}`;
  homeDesc.innerHTML = `${SUBJECT_DESC}<br>Banque de <strong id="total-q-count">${questionBank.length}</strong> questions disponibles.`;
  chapterCount.textContent = Array.from(
    new Set(questionBank.map((q) => q.ch)),
  ).length;
  questionCount.textContent = IS_ANAT_SUBJECT() ? 50 : (window.EXAM_FORMAT && window.EXAM_FORMAT.questions) || 25;
  const statGrid = document.querySelector(".stat-grid");
  if (statGrid && !document.getElementById("bank-total-count")) {
    const stat = document.createElement("div");
    stat.className = "stat";
    stat.innerHTML = `<span id="bank-total-count">${questionBank.length}</span>QCM dans la banque`;
    statGrid.appendChild(stat);
  }
  messageZone.textContent = questionBank.length
    ? ""
    : "Aucune question disponible pour cette matière.";

  populateChapterOptions();
  styleOptionsPanel();
  ensureShuffleLaunchButton();
  injectAccountPanel();
  renderAccountPanel();
  renderChapterList();
  refreshExamSizeFromFilters();
  try { setupHomeStats(); } catch (e) { console.warn(e); }
  if (IS_ANAT_SUBJECT()) {
    const partielSizeSelect = document.getElementById("partiel-size");
    if (partielSizeSelect) {
      partielSizeSelect.innerHTML = '<option value="50">50 QCM</option>';
      partielSizeSelect.value = "50";
    }
    const partielCustom = document.getElementById("partiel-size-custom");
    if (partielCustom) partielCustom.value = "50";
    refreshHomeStats();
  }
  examSize.addEventListener("change", function () {
    questionCount.textContent = this.value;
  });
  const chapterFilter = document.getElementById("chapter-filter");
  if (chapterFilter) {
    chapterFilter.addEventListener("change", () => {
      selectedChapterQuick = [];
      refreshExamSizeFromFilters();
      const quickList = document.getElementById("chapter-quick-list");
      if (quickList)
        quickList
          .querySelectorAll(".chapter-chip")
          .forEach((el) => el.classList.remove("active"));
    });
  }
  ensurePartielCustomQuestionInput();
  const gradingSelect = document.getElementById("partiel-grading");
  const gradingCustom = document.getElementById("partiel-custom-box");
  if (gradingSelect && gradingCustom) {
    const refreshGradingVisibility = () => {
      gradingCustom.style.display =
        gradingSelect.value === "custom" ? "block" : "none";
    };
    gradingSelect.addEventListener("change", refreshGradingVisibility);
    refreshGradingVisibility();
  }
  defaultChapterFilter();
  const globalTimer = document.getElementById("global-timer");
  const partielTimer = document.getElementById("partiel-timer");
  if (globalTimer && partielTimer) {
    globalTimer.addEventListener("change", (e) => {
      partielTimer.value = e.target.value;
    });
    partielTimer.addEventListener("change", (e) => {
      globalTimer.value = e.target.value;
    });
  }
  renderFeedbackPanel();
  renderChatPanel();
  switchModule("sandbox");
}

function populateChapterOptions() {
  const filter = document.getElementById("chapter-filter");
  const prepared = prepareQuestionPool(BANK);
  const questionBank = prepared.questions;
  filter.innerHTML = "";
  const defaultOption = document.createElement("option");
  defaultOption.value = "all";
  defaultOption.textContent = "Tous les chapitres";
  filter.appendChild(defaultOption);
  Array.from(new Set(questionBank.map((q) => q.ch)))
    .sort((a, b) => a.localeCompare(b, "fr"))
    .forEach((ch) => {
      const option = document.createElement("option");
      option.value = ch;
      option.textContent = ch;
      filter.appendChild(option);
    });
}

function renderChapterList() {
  const modulePanel = document.getElementById("module-chapitres");
  const quickList = document.getElementById("chapter-quick-list");
  if (!modulePanel || !quickList) return;
  const prepared = prepareQuestionPool(BANK);
  const questionBank = prepared.questions;
  quickList.innerHTML = "";
  let preview = document.getElementById("chapter-preview-list");
  if (!preview) {
    preview = document.createElement("div");
    preview.id = "chapter-preview-list";
    preview.style.marginTop = "12px";
    modulePanel.insertBefore(
      preview,
      modulePanel.querySelector(".module-hint"),
    );
  }
  preview.innerHTML = "";
  const chapters = Array.from(new Set(questionBank.map((q) => q.ch))).sort(
    (a, b) => a.localeCompare(b, "fr"),
  );
  if (chapters.length === 0) {
    preview.innerHTML =
      '<div style="color:var(--muted);font-size:.9rem">Pas de chapitres disponibles.</div>';
    return;
  }
  chapters.forEach((ch) => {
    const chip = document.createElement("button");
    chip.className = "chapter-chip";
    chip.type = "button";
    chip.textContent = ch;
    chip.onclick = () => {
      const current = new Set(getSelectedQuickChapter());
      if (current.has(ch)) current.delete(ch);
      else current.add(ch);
      selectedChapterQuick = Array.from(current);
      syncChapterFilterSelection(getSelectedQuickChapter());
      refreshExamSizeFromFilters();
      quickList
        .querySelectorAll(".chapter-chip")
        .forEach((el) =>
          el.classList.toggle(
            "active",
            getSelectedQuickChapter().includes(el.textContent),
          ),
        );
      preview.querySelectorAll("[data-preview-chapter]").forEach((block) => {
        const selected = getSelectedQuickChapter();
        const chapter = block.getAttribute("data-preview-chapter");
        block.style.display =
          selected.length === 0 || selected.includes(chapter)
            ? "block"
            : "none";
      });
    };
    quickList.appendChild(chip);
    const list = document.createElement("div");
    list.setAttribute("data-preview-chapter", ch);
    list.style.display = "block";
    list.style.marginTop = "8px";
    list.style.marginBottom = "12px";
    list.style.borderTop = "1px solid var(--line)";
    list.style.paddingTop = "8px";
    list.innerHTML = `<div style="color:var(--text);font-weight:700;margin-bottom:8px">${escapeHtml(ch)}</div>`;
    questionBank
      .filter((q) => q.ch === ch)
      .slice(0, 6)
      .forEach((q) => {
        const qi = document.createElement("div");
        qi.style.padding = "8px";
        qi.style.border = "1px solid var(--line)";
        qi.style.borderRadius = "8px";
        qi.style.marginBottom = "6px";
        qi.style.background = "var(--surface2)";
        qi.innerHTML = `<strong>Q</strong> ${q.q.length > 140 ? q.q.slice(0, 140) + "…" : q.q}`;
        list.appendChild(qi);
      });
    preview.appendChild(list);
  });
}

function ensurePartielCustomQuestionInput() {
  // Un seul champ « Nombre de QCM » pour le partiel (au lieu d'une liste + un champ perso).
  const partielPanel = document.getElementById("module-partiel");
  const sizeSelect = document.getElementById("partiel-size");
  if (!partielPanel || !sizeSelect || document.getElementById("partiel-size-custom")) return;
  const start = parseInt(sizeSelect.value || "20", 10) || 20;
  const holder = sizeSelect.parentElement;
  const label = holder ? holder.querySelector('label[for="partiel-size"]') : null;
  sizeSelect.style.display = "none";
  const input = document.createElement("input");
  input.id = "partiel-size-custom";
  input.type = "number";
  input.min = "5";
  input.step = "1";
  input.value = String(start);
  sizeSelect.insertAdjacentElement("afterend", input);
  if (label) {
    label.setAttribute("for", "partiel-size-custom");
    label.textContent = "Nombre de QCM";
  }
  // La durée se règle déjà en haut (« Durée du quiz »), on cache le doublon.
  const timer = document.getElementById("partiel-timer");
  if (timer && document.getElementById("global-timer") && timer.parentElement)
    timer.parentElement.style.display = "none";
  input.addEventListener("input", refreshHomeStats);
}

function refreshHomeStats() {
  const qc = document.getElementById("question-count");
  if (qc) {
    const el = activeModule === "partiel"
      ? document.getElementById("partiel-size-custom") || document.getElementById("partiel-size")
      : document.getElementById("exam-size");
    const n = parseInt(el && el.value, 10);
    if (Number.isFinite(n)) qc.textContent = String(n);
  }
  const t = document.getElementById("stat-timer");
  const gt = document.getElementById("global-timer");
  if (t && gt) {
    const m = parseInt(gt.value, 10);
    t.textContent = Number.isFinite(m) && m > 0 ? `${m}'` : "—";
  }
}

function setupHomeStats() {
  const grid = document.querySelector(".stat-grid");
  if (!grid) return;
  Array.from(grid.querySelectorAll(".stat")).forEach((stat) => {
    const span = stat.querySelector("span");
    if (!span || span.id) return;
    if (/Timer/.test(stat.textContent)) span.id = "stat-timer";
    else if (/Partiels possibles/.test(stat.textContent)) stat.remove();
  });
  const label = document.getElementById("question-count")?.parentElement;
  if (label && label.lastChild && label.lastChild.nodeType === 3) label.lastChild.textContent = "QCM par quiz";
  document.getElementById("global-timer")?.addEventListener("input", refreshHomeStats);
  document.getElementById("exam-size")?.addEventListener("change", refreshHomeStats);
  refreshHomeStats();
}

function injectExamOptions() {
  return;
}
function createSubjectTabs() {
  return;
}
function switchTab(id) {
  switchModule(id === "tab-chap" ? "chapitres" : id.replace("tab-", ""));
}

function switchModule(moduleId) {
  activeModule = moduleId;
  setTimeout(() => { try { refreshHomeStats(); } catch (e) {} }, 0);
  ["sandbox", "partiel", "chapitres", "feedback", "chat"].forEach((id) => {
    const panel = document.getElementById(`module-${id}`);
    const tab = document.getElementById(`tab-${id}`);
    if (panel) panel.classList.toggle("active", id === moduleId);
    if (tab) tab.classList.toggle("active", id === moduleId);
  });
  if (moduleId === "feedback") renderFeedbackPanel();
  if (moduleId === "chat") renderChatPanel();
  if (moduleId !== "chapitres" && getSelectedQuickChapter().length)
    syncChapterFilterSelection(getSelectedQuickChapter());
}

function defaultChapterFilter() {
  const filter = document.getElementById("chapter-filter");
  if (!filter) return;
  const allOption = filter.querySelector('option[value="all"]');
  if (allOption) allOption.selected = true;
  else if (filter.options.length > 1) filter.options[1].selected = true;
}

function shuffle(arr) {
  let a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getSelectedChapters(filter) {
  if (!filter) return [];
  if (filter.multiple) {
    const selected = Array.from(filter.selectedOptions)
      .map((o) => o.value)
      .filter((v) => v !== "all");
    return selected.length ? selected : [];
  }
  return filter.value && filter.value !== "all" ? [filter.value] : [];
}

function syncExamSizeSelect(
  selectId,
  maxCount,
  presetValues,
  preferredDefault,
) {
  const select = document.getElementById(selectId);
  if (!select) return;
  if (!Number.isFinite(maxCount) || maxCount <= 0) {
    select.innerHTML = '<option value="0">0 QCM disponible</option>';
    select.value = "0";
    select.disabled = true;
    return;
  }
  const previous = parseInt(select.value, 10);
  const candidate =
    Number.isFinite(previous) && previous > 0 ? previous : preferredDefault;
  const values = Array.from(
    new Set(
      (presetValues || []).filter(
        (v) => Number.isFinite(v) && v > 0 && v <= maxCount,
      ),
    ),
  );
  if (!values.includes(maxCount)) values.push(maxCount);
  values.sort((a, b) => a - b);
  select.disabled = false;
  select.innerHTML = "";
  values.forEach((v) => {
    const option = document.createElement("option");
    option.value = String(v);
    option.textContent = `${v} QCM`;
    select.appendChild(option);
  });
  const fallback = values.includes(preferredDefault)
    ? preferredDefault
    : values[values.length - 1];
  select.value = String(values.includes(candidate) ? candidate : fallback);
}

function refreshExamSizeFromFilters() {
  const filter = document.getElementById("chapter-filter");
  const prepared = prepareQuestionPool(BANK);
  const questionBank = prepared.questions;
  const selectedChapters = getSelectedQuickChapter().length
    ? getSelectedQuickChapter()
    : getSelectedChapters(filter);
  const pool = selectedChapters.length
    ? questionBank.filter((q) => selectedChapters.includes(q.ch))
    : questionBank;
  syncExamSizeSelect(
    "exam-size",
    pool.length,
    [10, 15, 20, 25, 30, 40, 50],
    25,
  );
  const questionCount = document.getElementById("question-count");
  const examSize = document.getElementById("exam-size");
  if (questionCount && examSize) questionCount.textContent = examSize.value;
}

function examSignature(questions) {
  return questions
    .map((q) => `${q.ch}::${q.q}`)
    .sort()
    .join("||");
}

function questionKey(item) {
  const q = item || {};
  const chapter = normalizeQuestionText(q.ch).toLowerCase();
  const question = normalizeQuestionText(q.q).toLowerCase();
  return chapter || question ? `${chapter}::${question}` : "";
}

function loadRecentQuestionKeys(subjectName) {
  const key =
    RECENT_QUESTIONS_STORAGE_PREFIX +
    String(subjectName || SUBJECT_NAME || "General");
  try {
    const raw = safeGetItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch (e) {
    return [];
  }
}

function saveRecentQuestionKeys(subjectName, keys) {
  const key =
    RECENT_QUESTIONS_STORAGE_PREFIX +
    String(subjectName || SUBJECT_NAME || "General");
  const unique = [],
    seen = new Set();
  (Array.isArray(keys) ? keys : []).forEach((k) => {
    const value = String(k || "").trim();
    if (!value || seen.has(value)) return;
    seen.add(value);
    unique.push(value);
  });
  safeSetItem(key, JSON.stringify(unique.slice(0, 500)));
}

function pickSessionWithHistory(pool, totalCount, options) {
  // Chaque tirage couvre tous les chapitres (tour à tour), en privilégiant
  // dans chaque chapitre les questions pas vues récemment.
  const wanted = Math.min(totalCount, pool.length);
  if (wanted <= 0) return [];
  const config = options || {};
  const recent = loadRecentQuestionKeys(SUBJECT_NAME);
  const recentWindow = Math.max(wanted * 3, 60);
  const recentSet = new Set(recent.slice(0, recentWindow));
  const previousSet = new Set(config.forceDifferent ? lastDrawQuestionKeys : []);
  const staleness = (q) => {
    const k = questionKey(q);
    return (previousSet.has(k) ? 2 : 0) + (recentSet.has(k) ? 1 : 0);
  };
  const byChapter = new Map();
  pool.forEach((q) => {
    const ch = q.ch || "Sans chapitre";
    if (!byChapter.has(ch)) byChapter.set(ch, []);
    byChapter.get(ch).push(q);
  });
  const buckets = shuffle(Array.from(byChapter.values())).map((list) =>
    shuffle(list).sort((a, b) => staleness(a) - staleness(b)),
  );
  const draw = [];
  // Poids par chapitre (window.CHAPTER_WEIGHTS = {"T10": 2, ...}) : les chapitres
  // importants reçoivent plus de questions, proportionnellement au poids.
  const W = window.CHAPTER_WEIGHTS;
  if (W && buckets.length > 1) {
    const wOf = (b) => {
      const ch = (b[0] && b[0].ch) || "";
      const k = Object.keys(W).find((p) => ch.startsWith(p));
      return k ? W[k] : 1;
    };
    const items = buckets.map((b) => ({ b, w: wOf(b) }));
    const sumW = items.reduce((a, x) => a + x.w, 0) || 1;
    items.forEach((x) => {
      const exact = (wanted * x.w) / sumW;
      x.q = Math.min(Math.floor(exact), x.b.length);
      x.r = exact - Math.floor(exact);
    });
    let left = wanted - items.reduce((a, x) => a + x.q, 0);
    shuffle(items)
      .sort((a, b) => b.r - a.r)
      .forEach((x) => {
        if (left > 0 && x.q < x.b.length) { x.q++; left--; }
      });
    items.forEach((x) => { draw.push(...x.b.splice(0, x.q)); });
  }
  while (draw.length < wanted) {
    let progressed = false;
    for (const bucket of buckets) {
      if (draw.length >= wanted) break;
      if (bucket.length) {
        draw.push(bucket.shift());
        progressed = true;
      }
    }
    if (!progressed) break;
  }
  const finalDraw = shuffle(draw);
  saveRecentQuestionKeys(SUBJECT_NAME, finalDraw.map(questionKey).concat(recent));
  lastDrawQuestionKeys = finalDraw.map(questionKey);
  lastSessionSignature = examSignature(finalDraw);
  return finalDraw;
}

function getBalancedDraw(pool, totalCount) {
  const wanted = Math.min(totalCount, pool.length);
  if (wanted <= 0) return [];
  if (wanted >= pool.length) return shuffle(pool).slice(0, wanted);

  const byChapter = new Map();

  pool.forEach((q) => {
    const chapter = q.ch || "Sans chapitre";
    if (!byChapter.has(chapter)) byChapter.set(chapter, []);
    byChapter.get(chapter).push(q);
  });

  const chapters = Array.from(byChapter.entries()).map(
    ([chapter, questions]) => ({
      chapter,
      questions: shuffle(questions),
      total: questions.length,
      quota: Math.floor((questions.length / pool.length) * wanted),
      remainder: ((questions.length / pool.length) * wanted) % 1,
    }),
  );

  let picked = [];

  chapters.forEach((bucket) => {
    const take = Math.min(bucket.quota, bucket.questions.length);
    picked = picked.concat(bucket.questions.splice(0, take));
  });

  chapters
    .sort((a, b) => b.remainder - a.remainder)
    .forEach((bucket) => {
      if (picked.length < wanted && bucket.questions.length > 0) {
        picked.push(bucket.questions.shift());
      }
    });

  while (picked.length < wanted) {
    const available = chapters.filter((bucket) => bucket.questions.length > 0);
    if (!available.length) break;
    const bucket = available[Math.floor(Math.random() * available.length)];
    picked.push(bucket.questions.shift());
  }

  return shuffle(picked).slice(0, wanted);
}

function getVariedBalancedDraw(pool, totalCount) {
  const wanted = Math.min(totalCount, pool.length);
  if (wanted <= 0) return [];
  for (let i = 0; i < 8; i++) {
    const draw = getBalancedDraw(pool, wanted);
    const sig = examSignature(draw);
    if (sig !== lastSessionSignature || pool.length <= wanted) {
      lastSessionSignature = sig;
      return draw;
    }
  }
  const fallback = getBalancedDraw(pool, wanted);
  lastSessionSignature = examSignature(fallback);
  return fallback;
}

function startFreshShuffleExam() {
  lastSessionSignature = "";
  startExam({ forceDifferent: true });
}

function ensureShuffleLaunchButton() {
  const homeCard = document.querySelector(".home-card");
  const startBtn = homeCard ? homeCard.querySelector(".btn-start") : null;
  if (!homeCard || !startBtn) return;
  let actions = document.getElementById("launch-actions");
  if (!actions) {
    actions = document.createElement("div");
    actions.id = "launch-actions";
    actions.style.display = "flex";
    actions.style.justifyContent = "center";
    actions.style.gap = "10px";
    actions.style.flexWrap = "wrap";
    actions.style.marginTop = "8px";
    startBtn.parentNode.insertBefore(actions, startBtn);
    actions.appendChild(startBtn);
  }
  if (!document.getElementById("shuffle-launch-btn")) {
    const shuffleBtn = document.createElement("button");
    shuffleBtn.id = "shuffle-launch-btn";
    shuffleBtn.type = "button";
    shuffleBtn.className = "btn-start";
    shuffleBtn.textContent = "Nouveau tirage";
    shuffleBtn.style.background = "var(--accent)";
    shuffleBtn.onclick = startFreshShuffleExam;
    actions.appendChild(shuffleBtn);
  }
}

function ensureFloatingClearButton() {
  if (document.getElementById("floating-clear-btn")) return;
  const style = document.createElement("style");
  style.id = "floating-clear-style";
  style.textContent = `#floating-clear-btn{position:fixed;right:16px;bottom:16px;z-index:1200;background:var(--surface);border:2px solid var(--accent);color:var(--text);padding:10px 14px;border-radius:10px;cursor:pointer;font-weight:800;box-shadow:none;display:none;}#floating-clear-btn:hover{background:var(--surface2)}`;
  document.head.appendChild(style);
  const button = document.createElement("button");
  button.id = "floating-clear-btn";
  button.type = "button";
  button.textContent = "Effacer la sélection";
  button.onclick = () => clearOpt(currentQ);
  document.body.appendChild(button);
}

// ============================================================
// TIMER — fonctions définies une seule fois, au niveau global
// ============================================================
function formatTime(s) {
  const m = Math.floor(s / 60);
  return `${m}:${(s % 60).toString().padStart(2, "0")}`;
}

function attachTimerToHeader() {
  const header = document.getElementById("header");
  if (!header) return;
  let timer = document.getElementById("timer");
  if (!timer) {
    timer = document.createElement("div");
    timer.id = "timer";
    timer.style.cssText =
      "font-weight:800;font-size:1rem;color:var(--text);padding:6px 12px;background:var(--surface2);border:1px solid var(--line);border-radius:8px;margin-left:auto";
    header.appendChild(timer);
  }
  timer.style.display = "inline-block";
  timer.textContent = formatTime(remainingSeconds);
}

function startTimer() {
  stopTimer();
  timerInterval = setInterval(() => {
    remainingSeconds--;
    const timer = document.getElementById("timer");
    if (timer) timer.textContent = formatTime(remainingSeconds);
    if (remainingSeconds <= 0) {
      stopTimer();
      submitExam();
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}
// ============================================================

function startExam(options) {
  ensureFloatingClearButton();
  const config = options || {};
  const prepared = prepareQuestionPool(BANK);
  const questionBank = prepared.questions;
  if (!questionBank.length) {
    alert("Aucune question disponible pour cette matière.");
    return;
  }

  const filter = document.getElementById("chapter-filter");
  const quickSelected = getSelectedQuickChapter();
  const sandboxSelectedChapters = quickSelected.length
    ? quickSelected
    : getSelectedChapters(filter);
  const sandboxPool =
    sandboxSelectedChapters.length === 0
      ? questionBank
      : questionBank.filter((q) => sandboxSelectedChapters.includes(q.ch));

  let pool = sandboxPool;
  let requestedCount = parseInt(
    document.getElementById("exam-size")?.value || "25",
    10,
  );
  let timerMins = 0;

  // Barème choisi par l'utilisateur, pour tous les modes
  const gradingConfig = getCurrentGradingConfig();
  correctPoints = gradingConfig.good;
  wrongPoints = gradingConfig.bad;

  if (activeModule === "partiel") {
    const presetCount = parseInt(
      document.getElementById("partiel-size")?.value || "25",
      10,
    );
    const customCount = parseInt(
      document.getElementById("partiel-size-custom")?.value || "",
      10,
    );
    requestedCount = Number.isFinite(customCount) ? customCount : presetCount;
    requestedCount = Math.max(5, requestedCount || 25);
    pool = questionBank;
  }

  const timerValue =
    document.getElementById("global-timer")?.value ||
    document.getElementById("partiel-timer")?.value;
  const timerParsed = parseInt(String(timerValue || "").trim(), 10);
  timerMins = Number.isFinite(timerParsed) && timerParsed > 0 ? timerParsed : 0;

  if (activeModule === "chapitres") pool = sandboxPool;
  if (!Number.isFinite(requestedCount) || requestedCount < 1)
    requestedCount = 25;
  // requestedCount libre pour anat
  requestedCount = Math.floor(requestedCount);

  if (pool.length === 0) {
    alert(
      "Aucune question disponible pour les chapitres sélectionnés. Choisis d'autres chapitres.",
    );
    return;
  }

  const selectedCount = Math.min(requestedCount, pool.length);
  currentSession = pickSessionWithHistory(pool, selectedCount, config);
  if (!currentSession.length) {
    alert(
      "Impossible de générer un questionnaire. Réessaie avec d'autres options.",
    );
    return;
  }
  if (pool.length < requestedCount)
    alert(
      `Les chapitres choisis contiennent seulement ${pool.length} questions. Le quiz utilisera toutes les questions disponibles.`,
    );

  if (prepared.duplicateQuestionCount || prepared.duplicateOptionCount) {
    const details = [];
    if (prepared.duplicateQuestionCount)
      details.push(
        `${prepared.duplicateQuestionCount} question(s) en double ignorée(s)`,
      );
    if (prepared.duplicateOptionCount)
      details.push(
        `${prepared.duplicateOptionCount} réponse(s) en double retirée(s)`,
      );
    setMessageZone(details.join(" • "));
  } else if (config.forceDifferent) {
    setMessageZone(
      "Nouveau tirage généré avec une préférence pour des questions différentes.",
    );
  } else {
    setMessageZone("");
  }
  currentQC = drawWrittenQuestions();
  qcAnswers = currentQC.map(() => "");

  answers = new Array(currentSession.length).fill(null);
  shuffledOpts = [];
  shuffledCorrects = [];
  const nbOpts = getNbOptsSetting();
  currentSession.forEach((q) => {
    const correctText = q.opts[q.a];
    let pool = q.opts;
    if (nbOpts > 0 && q.opts.length > nbOpts && q.type !== "fausse" && q.type !== "vraie") {
      // Moins de propositions : on garde la bonne + des mauvaises tirées au hasard.
      const wrongs = shuffle(q.opts.filter((o, k) => k !== q.a)).slice(0, nbOpts - 1);
      pool = [correctText].concat(wrongs);
    }
    const sh = shuffle(pool);
    shuffledOpts.push(sh);
    shuffledCorrects.push(sh.indexOf(correctText));
  });

  currentQ = 0;
  examFinished = false;
  startTime = Date.now();

  if (timerMins > 0) {
    remainingSeconds = timerMins * 60;
    attachTimerToHeader();
    startTimer();
  } else {
    remainingSeconds = 0;
    stopTimer();
    const timer = document.getElementById("timer");
    if (timer) timer.style.display = "none";
  }

  document.getElementById("home").style.display = "none";
  document.getElementById("header").style.display = "flex";
  ensureHeaderControls();
  document.getElementById("progress-bar").style.display = "block";
  document.getElementById("nav-pills").style.display = "flex";
  document.getElementById("main").style.display = "block";
  const floatingClearBtn = document.getElementById("floating-clear-btn");
  if (floatingClearBtn) floatingClearBtn.style.display = "none"; // doublon du bouton de la question
  buildUI();
}

// Affichage : une question à la fois, ou toutes à la suite (comme une copie papier)
function isAllOnOnePage() {
  try { return localStorage.getItem("qcm_display_all") === "1"; } catch (e) { return false; }
}

// Une matière avec un format de partiel (window.EXAM_FORMAT) garde son propre réglage.
function nbOptsKey() {
  return window.EXAM_FORMAT ? "qcm_nb_opts::" + (window.SUBJECT_NAME || "") : "qcm_nb_opts";
}

function getNbOptsSetting() {
  const fallback = (window.EXAM_FORMAT && window.EXAM_FORMAT.options) || 0;
  try {
    const raw = localStorage.getItem(nbOptsKey());
    const v = raw === null ? fallback : parseInt(raw, 10);
    return v >= 2 ? v : 0;
  } catch (e) { return fallback; }
}

function ensureDisplayToggle() {
  if (document.getElementById("display-box")) return;
  const anchor = document.getElementById("qc-box") || document.getElementById("grading-box");
  if (!anchor) return;
  const box = document.createElement("div");
  box.id = "display-box";
  box.style.cssText = "background:var(--surface2);border:1px solid var(--line);border-radius:10px;padding:12px;margin-bottom:12px;text-align:left";
  box.innerHTML = `<label for="display-mode" style="display:block;color:var(--text);margin-bottom:6px;font-size:.84rem">Affichage des questions</label>
    <select id="display-mode" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--surface2);color:var(--text)">
      <option value="one">Une par une</option>
      <option value="all">Toutes à la suite (comme une copie)</option>
    </select>`;
  box.innerHTML += `<label for="nb-opts" style="display:block;color:var(--text);margin:10px 0 6px;font-size:.84rem">Propositions par QCM</label>
    <select id="nb-opts" style="width:100%;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--surface2);color:var(--text)">
      <option value="0">Toutes</option>
      <option value="4">4 propositions</option>
      <option value="3">3 propositions</option>
      <option value="2">2 propositions</option>
    </select>`;
  anchor.insertAdjacentElement("afterend", box);
  const nbSel = box.querySelector("#nb-opts");
  nbSel.value = String(getNbOptsSetting());
  nbSel.addEventListener("change", () => {
    try { localStorage.setItem(nbOptsKey(), nbSel.value); } catch (e) {}
  });
  const sel = box.querySelector("#display-mode");
  sel.value = isAllOnOnePage() ? "all" : "one";
  sel.addEventListener("change", () => {
    try { localStorage.setItem("qcm_display_all", sel.value === "all" ? "1" : "0"); } catch (e) {}
  });
  if (!document.getElementById("all-mode-style")) {
    const st = document.createElement("style");
    st.id = "all-mode-style";
    st.textContent = `#questions-zone.all-mode .qcard{display:block}#questions-zone.all-mode .btn-prev,#questions-zone.all-mode .btn-next,#questions-zone.all-mode .btn-skip-next{display:none}`;
    document.head.appendChild(st);
  }
}

function buildUI() {
  document.getElementById("questions-zone").innerHTML = "";
  document.getElementById("questions-zone").classList.toggle("all-mode", isAllOnOnePage());
  document.getElementById("nav-pills").innerHTML = "";
  currentSession.forEach((q, i) => {
    const p = document.createElement("button");
    p.className = "pill" + (i === 0 ? " current" : "");
    p.textContent = i + 1;
    p.id = "pill-" + i;
    p.onclick = () => goTo(i);
    document.getElementById("nav-pills").appendChild(p);
    const tc =
      q.type === "fausse"
        ? "tag-fausse"
        : q.type === "vraie"
          ? "tag-vraie"
          : "tag-direct";
    const tt =
      q.type === "fausse"
        ? "LAQUELLE EST FAUSSE ?"
        : q.type === "vraie"
          ? "LAQUELLE EST VRAIE ?"
          : "QUESTION DIRECTE";
    const card = document.createElement("div");
    card.className = "qcard" + (i === 0 ? " active" : "");
    card.id = "qcard-" + i;
    card.innerHTML = `
      ${q.type === "fausse" || q.type === "vraie" ? `<div class="qtag ${tc}">${tt}</div>` : ""}
      <div class="qtext">Q${i + 1}. ${escapeHtml(q.q)}</div>${q.ecg && window.ecgSVG ? window.ecgSVG(q.ecg) : ""}
      <div class="opts" id="opts-${i}">
        ${shuffledOpts[i].map((o, oi) => `<button class="opt" id="opt-${i}-${oi}" onclick="selectOpt(${i},${oi})">${String.fromCharCode(65 + oi)}. ${escapeHtml(o)}</button>`).join("")}
      </div>
      <div class="qnav">
        <button class="btn btn-prev" onclick="goTo(${i - 1})" ${i === 0 ? "disabled" : ""}>← Précédent</button>
        <button class="btn btn-skip" onclick="clearOpt(${i})">Effacer la sélection</button>
        <button class="btn btn-skip btn-skip-next" onclick="goTo(${i < currentSession.length - 1 ? i + 1 : i})">Passer →</button>
        ${i < currentSession.length - 1 ? `<button class="btn btn-next" onclick="goTo(${i + 1})">Suivant →</button>` : "<span></span>"}
      </div>`;
    document.getElementById("questions-zone").appendChild(card);
  });
  document.getElementById("submit-zone").style.display = "block";
  renderQcExam();
  updateProgress();
}

// Questions rédigées : on y répond PENDANT l'examen (sauvegarde auto), le corrigé s'affiche à la fin.
function qcDraftKey() {
  return "qcm_qc_draft::" + (window.SUBJECT_NAME || SUBJECT_NAME || "");
}
function saveQcDraft() {
  try {
    localStorage.setItem(qcDraftKey(), JSON.stringify({ qs: currentQC.map((x) => (x && x.q) || ""), a: qcAnswers }));
  } catch (e) {}
}
function renderQcExam() {
  const old = document.getElementById("qc-exam");
  if (old) old.remove();
  const oldPill = document.getElementById("pill-qc");
  if (oldPill) oldPill.remove();
  if (!Array.isArray(currentQC) || !currentQC.length) return;
  if (!Array.isArray(qcAnswers) || qcAnswers.length !== currentQC.length) qcAnswers = currentQC.map(() => "");
  try {
    const d = JSON.parse(localStorage.getItem(qcDraftKey()) || "null");
    if (d && Array.isArray(d.qs) && d.qs.join("|") === currentQC.map((x) => (x && x.q) || "").join("|")) {
      qcAnswers = currentQC.map((_, i) => qcAnswers[i] || d.a[i] || "");
    }
  } catch (e) {}
  const box = document.createElement("div");
  box.id = "qc-exam";
  box.style.cssText = "margin:18px 0;padding:14px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)";
  box.innerHTML =
    '<div style="font-weight:700;font-size:1rem;margin-bottom:4px">Questions rédigées</div>' +
    '<div style="color:var(--muted);font-size:.8rem;margin-bottom:10px">Réponds ici pendant l\'examen (sauvegarde automatique). Le corrigé s\'affiche après « Terminer l\'examen ».</div>' +
    currentQC.map((qc, i) => {
      const item = qc || {};
      const tag = item.kind === "grande" ? '<span style="display:inline-block;background:var(--accent);color:var(--on-accent);border-radius:6px;padding:1px 8px;font-size:.75rem;margin-right:6px">Cas clinique</span>' : "";
      const q = escapeHtml(String(item.q || "Question courte").replace(/^Q\d+\.\s*/, "")).replace(/\s{2,}(?=[a-e]\) )/g, "<br>");
      return `<div style="margin:12px 0"><div style="font-weight:600;font-size:.9rem;color:var(--text);line-height:1.45;margin-bottom:6px">${tag}Q${i + 1}. ${q}</div>${item.ecg && window.ecgSVG ? window.ecgSVG(item.ecg) : ""}<textarea class="qc-ans" data-i="${i}" rows="5" placeholder="Ta réponse…" style="width:100%;box-sizing:border-box;background:var(--surface2);border:1px solid var(--line);border-radius:8px;padding:10px;color:var(--text);font-family:inherit;font-size:.88rem;line-height:1.45;resize:vertical"></textarea></div>`;
    }).join("") +
    '<div id="qc-saved" style="color:var(--muted);font-size:.75rem"></div>';
  const zone = document.getElementById("submit-zone");
  zone.parentNode.insertBefore(box, zone);
  box.querySelectorAll(".qc-ans").forEach((t) => {
    const i = +t.dataset.i;
    t.value = qcAnswers[i] || "";
    t.addEventListener("input", () => {
      qcAnswers[i] = t.value;
      saveQcDraft();
      const s = document.getElementById("qc-saved");
      if (s) s.textContent = "✔ sauvegardé";
    });
  });
  const pills = document.getElementById("nav-pills");
  if (pills) {
    const p = document.createElement("button");
    p.className = "pill";
    p.id = "pill-qc";
    p.title = "Questions rédigées";
    p.textContent = "✎";
    p.onclick = () => box.scrollIntoView({ behavior: "smooth", block: "start" });
    pills.appendChild(p);
  }
}

function selectOpt(qi, oi) {
  if (examFinished) return;
  answers[qi] = oi;
  document
    .querySelectorAll(`#opts-${qi} .opt`)
    .forEach((b, i) => b.classList.toggle("selected", i === oi));
  document.getElementById("pill-" + qi).classList.add("answered");
  updateProgress();
}

function clearOpt(qi) {
  if (examFinished) return;
  if (qi < 0 || qi >= answers.length) return;
  answers[qi] = null;
  document
    .querySelectorAll(`#opts-${qi} .opt`)
    .forEach((button) => button.classList.remove("selected"));
  document.getElementById("pill-" + qi).classList.remove("answered");
  updateProgress();
}

function goTo(idx) {
  if (idx < 0 || idx >= currentSession.length) return;
  document.getElementById("qcard-" + currentQ).classList.remove("active");
  document.getElementById("pill-" + currentQ).classList.remove("current");
  currentQ = idx;
  document.getElementById("qcard-" + idx).classList.add("active");
  document.getElementById("pill-" + idx).classList.add("current");
  if (isAllOnOnePage()) document.getElementById("qcard-" + idx).scrollIntoView({ behavior: "smooth", block: "start" });
  else window.scrollTo(0, 0);
}
function updateProgress() {
  const done = answers.filter((a) => a !== null).length;
  const total = currentSession.length || 0;

  const answeredCount = document.getElementById("answered-count");
  if (answeredCount) answeredCount.textContent = done;

  const submitText = document.getElementById("submit-text");
  if (submitText) {
    submitText.innerHTML = `Répondues : <span id="answered-count">${done}</span>/${total} — Questions non répondues = 0 point`;
  }

  const progressFill = document.getElementById("progress-fill");
  if (progressFill) {
    progressFill.style.width = total ? (done / total) * 100 + "%" : "0%";
  }
}
function submitExam() {
  if (examFinished) return;
  examFinished = true;
  document.getElementById("main").style.display = "none";
  document.getElementById("nav-pills").style.display = "none";
  const floatingClearBtn = document.getElementById("floating-clear-btn");
  if (floatingClearBtn) floatingClearBtn.style.display = "none";
  showResults();
}

function showResults() {
  let resultsEl = document.getElementById("results");
  if (!resultsEl) {
    resultsEl = document.createElement("div");
    resultsEl.id = "results";
    document.body.appendChild(resultsEl);
  }
  resultsEl.style.display = "block";
  try {
    stopTimer();
  } catch (e) {
    console.warn(e);
  }
  let correct = 0,
    wrong = 0,
    skipped = 0;
  const elapsedMs = Date.now() - startTime;
  const timeUsed = Math.max(0, Math.floor(elapsedMs / 1000));
  const mu = Math.floor(timeUsed / 60),
    su = timeUsed % 60;
  let corrHTML = "";
  const chStats = {};
  (Array.isArray(currentSession) ? currentSession : []).forEach((q, i) => {
    const item = q || {};
    const opts = Array.isArray(shuffledOpts[i]) ? shuffledOpts[i] : [];
    const ua = answers[i],
      ca = shuffledCorrects[i];
    let cls;
    if (ua === null || ua === undefined) {
      cls = "skipped";
      skipped++;
    } else if (ua === ca) {
      correct++;
    } else {
      cls = "wrong";
      wrong++;
    }
    const ut =
      ua !== null && ua !== undefined && ua >= 0 && ua < opts.length
        ? opts[ua]
        : "—";
    const ct = ca >= 0 && ca < opts.length ? opts[ca] : "—";
    (window.__corrRep = window.__corrRep || [])[i] = { subject: SUBJECT_NAME, chapter: item.ch || "", question: String(item.q || "") + " | Réponse du site : " + ct + " | Ma réponse : " + ut };
    { const k = String(item.ch || "Autre"); const c = (chStats[k] = chStats[k] || { ok: 0, ko: 0, sk: 0 });
      if (ua === null || ua === undefined) c.sk++; else if (ua === ca) c.ok++; else c.ko++; }
    corrHTML += `<div class="corr-item ${cls || "good"}" data-kind="${cls || "good"}">
        <div class="ch-badge">${escapeHtml(item.ch || "Chapitre")}</div>
        <div class="corr-q">${escapeHtml(item.q || "Question")}</div>${item.ecg && window.ecgSVG ? window.ecgSVG(item.ecg) : ""}
        <div class="corr-ans">Ta réponse : <span class="${ua === ca ? "corr-ok" : "corr-ko"}">${escapeHtml(ut)}</span></div>
        <div class="corr-ans">Bonne réponse : <span class="corr-ok">${escapeHtml(ct)}</span></div>
        <div class="corr-expl">${escapeHtml(item.e || "Explication indisponible")}</div>
        ${ua !== null && ua !== undefined ? `<div style="margin-top:8px"><button class="corr-rep" onclick="(window.qcmQuickReport||function(){openReportModal(${i})})(window.__corrRep[${i}],this)">Je pense que la correction est fausse</button></div>` : ""}
      </div>`;
  });
  const sessionSize = Math.max(
    1,
    Array.isArray(currentSession) ? currentSession.length : 1,
  );
  const raw = Math.max(0, correct * correctPoints - wrong * wrongPoints);
  const rawScore = raw.toFixed(2);
  const pct = Math.round((correct / sessionSize) * 100);
  const maxScoreValue = sessionSize * correctPoints;
  const maxScore = maxScoreValue.toFixed(2);
  const finalNoteValue = maxScoreValue > 0 ? (raw / maxScoreValue) * 20 : 0;
  const finalNote = finalNoteValue.toFixed(2);
  const resultDate = buildResultTimestamp();
  try {
    recordLeaderboardResult({
      date: resultDate,
      subject: SUBJECT_NAME,
      user: currentUser || "Invité",
      score: (finalNoteValue / 2).toFixed(2),
      max: 10,
      pct,
    });
  } catch (e) {
    console.warn(e);
  }
  try {
    saveResultForCurrentUser({
      date: resultDate,
      subject: SUBJECT_NAME,
      score: (finalNoteValue / 2).toFixed(2),
      max: 10,
      pct,
    });
  } catch (e) {
    console.warn(e);
  }
  const qcHTML = (Array.isArray(currentQC) ? currentQC : [])
    .map((qc, i) => {
      const item = qc || {};
      const tag = item.kind === "grande" ? '<span style="display:inline-block;background:var(--accent);color:var(--on-accent);border-radius:6px;padding:1px 8px;font-size:.75rem;margin-right:6px">Cas clinique</span>' : "";
      const mine = String((qcAnswers && qcAnswers[i]) || "").trim();
      const mineHTML = mine
        ? `<div style="background:var(--accent-soft);border-left:3px solid var(--accent);border-radius:6px;padding:8px 10px;margin:6px 0;font-size:.82rem;color:var(--text);line-height:1.5"><b>Ta réponse :</b><br>${escapeHtml(mine).replace(/\n/g, "<br>")}</div>`
        : `<div style="color:var(--muted);font-size:.78rem;margin:4px 0">Pas de réponse écrite.</div>`;
      return `<div class="qc-item"><div class="qc-q">${tag}Q${i + 1}. ${escapeHtml(String(item.q || "Question courte").replace(/^Q\d+\.\s*/, "")).replace(/\s{2,}(?=[a-e]\) )/g, "<br>")}</div>${item.ecg && window.ecgSVG ? window.ecgSVG(item.ecg) : ""}${mineHTML}<button class="show-r-btn" id="sbtn-${i}" onclick="toggleR(${i})">Voir la réponse</button><div class="qc-r" id="qcr-${i}">${escapeHtml(item.r || "Réponse indisponible").replace(/ (?=[b-e]\) )/g, "<br>")}</div><div class="qc-self" data-i="${i}" style="margin-top:8px;display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:.8rem;color:var(--text)">Je me note :${[["0", "0"], ["0.25", "¼"], ["0.5", "½"], ["0.75", "¾"], ["1", "Tout bon"]].map(([v, l]) => `<button type="button" data-v="${v}" style="background:var(--surface2);border:1px solid var(--line);color:var(--text);border-radius:6px;padding:4px 10px;cursor:pointer;font-size:.8rem">${l}</button>`).join("")}</div></div>`;
    })
    .join("");
  const note10 = finalNoteValue / 2;
  const noteCol = note10 >= 5 ? "var(--ok)" : note10 >= 4 ? "var(--warn)" : "var(--ko)";
  const answered = correct + wrong;
  const chRows = Object.keys(chStats).sort().map((k) => {
    const c = chStats[k], tot = c.ok + c.ko + c.sk, p = tot ? Math.round((c.ok / tot) * 100) : 0;
    const col = c.ko === 0 && c.ok > 0 ? "var(--ok)" : c.ok >= c.ko ? "var(--warn)" : "var(--ko)";
    return `<div class="chrow"><div class="chname">${escapeHtml(k)}</div><div class="chbar"><div style="width:${p}%;background:${col}"></div></div><div class="chval">${c.ok}/${tot}${c.ko ? ` · <span style="color:var(--accent)">${c.ko}✗</span>` : ""}</div></div>`;
  }).join("");
  resultsEl.innerHTML = `
    ${qcHTML ? `<div class="rmod" id="qc-total" style="border:2px solid var(--accent)"><div class="rmod-t">Note du partiel complet</div><div id="qc-total-line" style="font-size:1rem;line-height:1.6"></div><div class="rmod-sub">QCM sur 5 + questions rédigées sur 5. Note chaque question rédigée avec le corrigé (« Je me note »).</div></div>` : ""}
    <div class="rmods">
      <div class="rmod rmod-note">
        ${qcHTML ? `<div class="rmod-t">QCM seuls</div>` : ""}
        <div class="ring" style="--p:${Math.max(0, Math.min(100, note10 * 10))};--c:${noteCol}"><div class="ringin"><b style="color:${noteCol}">${note10.toFixed(1).replace(".", ",")}</b><small>/10</small></div></div>
        <div class="rmod-sub">${pct}% de bonnes réponses</div>
      </div>
      <div class="rmod rmod-stats">
        <div class="rmod-t">Bilan</div>
        <div class="stl ok"><span>Justes</span><b>${correct}</b></div>
        <div class="stl ko"><span>Faux</span><b>${wrong}</b></div>
        <div class="stl"><span>Sans réponse</span><b>${skipped}</b></div>
        <div class="stl"><span>Temps</span><b>${mu} min ${su.toString().padStart(2, "0")}</b></div>
        <div class="rmod-sub">Barème +${+Number(correctPoints).toFixed(2)} / −${+Number(wrongPoints).toFixed(2)} · brut ${rawScore}/${maxScore}</div>
      </div>
    </div>
    ${chRows ? `<div class="rmod"><div class="rmod-t">Par chapitre</div>${chRows}</div>` : ""}
    ${qcHTML ? `<div class="rmod" id="qc-section"><div class="rmod-t">Questions rédigées <span class="rmod-hint">compare ta réponse au corrigé</span></div>${qcHTML}</div>` : ""}
    <div class="rmod">
      <div class="rmod-t">Correction</div>
      <div class="cfilt">
        <button class="cf on" data-f="wrong">Mes erreurs (${wrong})</button>
        <button class="cf" data-f="good">Justes (${correct})</button>
        <button class="cf" data-f="skipped">Sans réponse (${skipped})</button>
        <button class="cf" data-f="all">Tout</button>
      </div>
      <div id="corr-list" data-f="wrong">${corrHTML || '<div class="corr-item skipped">Aucune correction disponible.</div>'}</div>
      <div class="cempty">Rien ici</div>
    </div>
    <div style="text-align:center;padding:20px">
      <div style="color:var(--muted);font-size:.78rem;margin-bottom:10px">${currentUser ? `Résultat enregistré sur le compte : ${escapeHtml(currentUser)}` : "Connecte-toi pour sauvegarder tes résultats."}</div>
      <button class="restart-btn" onclick="newExam()">Nouveau partiel (tirage différent)</button>
    </div>`;
  (function () {
    const list = resultsEl.querySelector("#corr-list"), btns = resultsEl.querySelectorAll(".cf"), empty = resultsEl.querySelector(".cempty");
    const apply = (f) => { list.dataset.f = f; btns.forEach((b) => b.classList.toggle("on", b.dataset.f === f));
      const n = f === "all" ? list.children.length : list.querySelectorAll('[data-kind="' + f + '"]').length; empty.style.display = n ? "none" : "block"; };
    btns.forEach((b) => (b.onclick = () => apply(b.dataset.f)));
    apply(wrong ? "wrong" : "all");
  })();
  (function () {
    const totalEl = resultsEl.querySelector("#qc-total-line");
    if (!totalEl) return;
    const n = currentQC.length;
    const self = new Array(n).fill(null);
    const qcm5 = note10 / 2;
    const draw = () => {
      const graded = self.filter((v) => v !== null).length;
      const red5 = self.reduce((a, v) => a + (v || 0), 0) / n * 5;
      const tot = qcm5 + red5;
      const col = tot >= 5 ? "var(--ok)" : tot >= 4 ? "var(--warn)" : "var(--ko)";
      if (graded < n) {
        totalEl.innerHTML = `QCM <b>${qcm5.toFixed(2).replace(".", ",")}</b> / 5 + rédigé <b>?</b> / 5` +
          `<div style="color:var(--warn);font-size:.9rem;margin-top:4px">Ta note sur 10 n'est pas encore calculée : ${n - graded} question(s) rédigée(s) à noter. Descends à chaque question rédigée, clique « Voir la réponse » puis un bouton « Je me note ».</div>` +
          `<div style="color:var(--muted);font-size:.8rem">Pour l'instant : ${qcm5.toFixed(2).replace(".", ",")} / 10 si tout le rédigé était faux, ${(qcm5 + 5).toFixed(2).replace(".", ",")} / 10 si tout était juste.</div>`;
        return;
      }
      totalEl.innerHTML = `QCM <b>${qcm5.toFixed(2).replace(".", ",")}</b> / 5 + rédigé <b>${red5.toFixed(2).replace(".", ",")}</b> / 5 = <b style="color:${col};font-size:1.2rem">${tot.toFixed(2).replace(".", ",")} / 10</b><div style="color:var(--accent);font-size:.8rem">Toutes les questions rédigées sont notées.</div>`;
    };
    resultsEl.querySelectorAll(".qc-self").forEach((row) => {
      const i = +row.dataset.i;
      row.querySelectorAll("button").forEach((b) => {
        b.onclick = () => {
          self[i] = parseFloat(b.dataset.v);
          row.querySelectorAll("button").forEach((x) => { const on = x === b; x.style.background = on ? "var(--accent)" : "var(--surface2)"; x.style.color = on ? "var(--on-accent)" : "var(--text)"; x.style.fontWeight = on ? "700" : "400"; });
          draw();
        };
      });
    });
    draw();
  })();
  try { localStorage.removeItem(qcDraftKey()); } catch (e) {}
  resultsEl.style.display = "block";
  window.scrollTo(0, 0);
  // Sauvegarder les erreurs
  (function saveErrors() {
    try {
      var qcmErrors = JSON.parse(localStorage.getItem("qcm_erreurs") || "[]");
      (Array.isArray(currentSession) ? currentSession : []).forEach(
        function (q, i) {
          var ua = answers[i],
            ca = shuffledCorrects[i];
          if (ua !== null && ua !== undefined && ua !== ca) {
            var key = (q.ch || "") + "::" + (q.q || "").slice(0, 80);
            var exists = qcmErrors.findIndex(function (e) {
              return e.key === key;
            });
            var opts = Array.isArray(shuffledOpts[i]) ? shuffledOpts[i] : [];
            var entry = {
              key: key,
              q: q.q,
              o: opts,
              a: ca,
              e: q.e || "",
              ch: q.ch,
              mat: SUBJECT_NAME,
              ua: ua,
              count: 1,
            };
            if (exists >= 0) {
              qcmErrors[exists].count = (qcmErrors[exists].count || 1) + 1;
              if (!qcmErrors[exists].mat) qcmErrors[exists].mat = SUBJECT_NAME;
              qcmErrors[exists].o = opts; qcmErrors[exists].a = ca; qcmErrors[exists].ua = ua;
            }
            else qcmErrors.unshift(entry);
          }
        },
      );
      localStorage.setItem(
        "qcm_erreurs",
        JSON.stringify(qcmErrors.slice(0, 200)),
      );
    } catch (e) { console.error("saveErrors error:", e); }
  })();
}
function toggleR(i) {
  const el = document.getElementById("qcr-" + i);
  const btn = document.getElementById("sbtn-" + i);
  const hidden = el.style.display === "none" || el.style.display === "";
  el.style.display = hidden ? "block" : "none";
  btn.textContent = hidden ? "Masquer" : "Voir la réponse";
}

function newExam() {
  goHome();
}

function goHome() {
  stopTimer();
  examFinished = false;
  const floatingClearBtn = document.getElementById("floating-clear-btn");
  if (floatingClearBtn) floatingClearBtn.style.display = "none";
  document.getElementById("results").style.display = "none";
  document.getElementById("results").innerHTML = "";
  document.getElementById("header").style.display = "none";
  document.getElementById("progress-bar").style.display = "none";
  document.getElementById("nav-pills").style.display = "none";
  document.getElementById("main").style.display = "none";
  document.getElementById("home").style.display = "block";
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    try {
      initSandboxPage();
    } catch (error) {
      showFatalInitError(error);
    }
  });
} else {
  try {
    initSandboxPage();
  } catch (error) {
    showFatalInitError(error);
  }
}

// ============================================================
// BULLE CHAT GLOBALE — notification + mini-panel réponse
// ============================================================
(function initChatBubble() {
  if (
    !window.QCM_REMOTE ||
    typeof window.QCM_REMOTE.fetchChatMessages !== "function"
  ) {
    setTimeout(initChatBubble, 2000);
    return;
  }

  // Styles
  const style = document.createElement("style");
  style.textContent = `
    #chat-bubble-btn {
      position:fixed;bottom:60px;right:16px;z-index:2000;
      background:var(--accent);
      color:var(--on-accent);border:none;border-radius:50%;width:52px;height:52px;
      font-size:1.4rem;cursor:pointer;box-shadow:none;
      display:flex;align-items:center;justify-content:center;
      transition:transform .2s;
    }
    #chat-bubble-btn:hover{transform:scale(1.1)}
    #chat-bubble-badge {
      position:absolute;top:-4px;right:-4px;background:var(--accent);color:var(--on-accent);
      border-radius:999px;padding:1px 6px;font-size:.68rem;font-weight:800;
      display:none;animation:chatPulse .8s infinite;
    }
    @keyframes chatPulse{0%,100%{opacity:1}50%{opacity:.5}}
    #chat-mini-panel {
      position:fixed;bottom:120px;right:16px;z-index:2000;
      width:300px;background:var(--surface2);
      border:1px solid var(--line);border-radius:12px;
      box-shadow:none;display:none;
      flex-direction:column;overflow:hidden;
    }
    #chat-mini-panel.open{display:flex}
    #chat-mini-header {
      padding:10px 14px;background:var(--surface2);
      display:flex;justify-content:space-between;align-items:center;
    }
    #chat-mini-header span{color:var(--text);font-weight:700;font-size:.88rem}
    #chat-mini-close {
      background:transparent;border:none;color:var(--text);cursor:pointer;font-size:1rem;
    }
    #chat-mini-messages {
      max-height:180px;overflow-y:auto;padding:10px;
      display:flex;flex-direction:column;gap:6px;font-size:.78rem;
    }
    .chat-mini-msg {
      background:var(--surface2);border-radius:6px;padding:7px;
      border-left:2px solid var(--accent);
    }
    .chat-mini-msg.own{border-left-color:var(--accent);background:var(--accent-soft)}
    .chat-mini-msg-user{font-weight:700;color:var(--text);font-size:.72rem;margin-bottom:3px}
    .chat-mini-msg-text{color:var(--text)}
    #chat-mini-input-zone {
      padding:8px;border-top:1px solid var(--line);
      display:flex;gap:6px;
    }
    #chat-mini-input {
      flex:1;background:var(--surface2);border:1px solid var(--line);border-radius:6px;
      color:var(--text);padding:6px 8px;font-size:.78rem;resize:none;
      font-family:inherit;min-height:32px;max-height:60px;
    }
    #chat-mini-send {
      background:var(--accent);color:var(--on-accent);border:none;border-radius:6px;
      padding:6px 10px;cursor:pointer;font-weight:700;font-size:.75rem;
    }
    #chat-mini-link {
      text-align:center;padding:6px;border-top:1px solid var(--line);
    }
    #chat-mini-link a {
      color:var(--accent);font-size:.74rem;text-decoration:none;
    }
  `;
  document.head.appendChild(style);

  // Bouton bulle
  const btn = document.createElement("button");
  btn.id = "chat-bubble-btn";
  btn.innerHTML = '<i class="i i-message-circle"></i><span id="chat-bubble-badge"></span>';
  document.body.appendChild(btn);

  // Mini panel
  const panel = document.createElement("div");
  panel.id = "chat-mini-panel";
  panel.innerHTML = `
    <div id="chat-mini-header">
      <span>Chat</span>
      <button id="chat-mini-close" onclick="document.getElementById('chat-mini-panel').classList.remove('open')">✕</button>
    </div>
    <div id="chat-mini-messages"><div style="color:var(--muted);text-align:center;padding:10px">Chargement...</div></div>
    <div id="chat-mini-input-zone">
      <textarea id="chat-mini-input" placeholder="Répondre..." maxlength="500"></textarea>
      <button id="chat-mini-send" onclick="sendMiniChatMessage()">→</button>
    </div>
    <div id="chat-mini-link"><a href="chat.html" target="_blank">Ouvrir le chat complet ↗</a></div>
  `;
  document.body.appendChild(panel);

  btn.onclick = () => {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) {
      loadMiniChatMessages();
      document.getElementById("chat-bubble-badge").style.display = "none";
    }
  };

  let lastMiniCount = 0;

  async function loadMiniChatMessages() {
    const container = document.getElementById("chat-mini-messages");
    if (!container) return;
    try {
      const messages = await window.QCM_REMOTE.fetchChatMessages("General", 20);
      if (!Array.isArray(messages)) return;
      const badge = document.getElementById("chat-bubble-badge");
      if (messages.length > lastMiniCount && lastMiniCount > 0) {
        const diff = messages.length - lastMiniCount;
        badge.textContent = "+" + diff;
        badge.style.display = "inline-block";
      }
      lastMiniCount = messages.length;
      if (messages.length === 0) {
        container.innerHTML =
          '<div style="color:var(--muted);text-align:center;padding:10px">Aucun message</div>';
        return;
      }
      const user =
        (typeof currentUser !== "undefined" && currentUser) ||
        localStorage.getItem("qcm_signed_user") ||
        "Invité";
      container.innerHTML = messages
        .slice(0, 15)
        .map((msg) => {
          const isOwn = msg.user === user;
          const time = msg.created_at
            ? new Date(msg.created_at).toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit",
              })
            : "";
          return `<div class="chat-mini-msg ${isOwn ? "own" : ""}">
          <div class="chat-mini-msg-user">${isOwn ? "Toi" : msg.user} <span style="color:var(--muted);font-weight:400">${time}</span></div>
          <div class="chat-mini-msg-text">${String(msg.message || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")}</div>
        </div>`;
        })
        .join("");
      container.scrollTop = container.scrollHeight;
    } catch (e) {
      console.warn("Mini chat error:", e);
    }
  }

  window.sendMiniChatMessage = async function () {
    const input = document.getElementById("chat-mini-input");
    const text = input.value.trim();
    if (!text) return;
    try {
      const user =
        (typeof currentUser !== "undefined" && currentUser) ||
        localStorage.getItem("qcm_signed_user") ||
        "Invité";
      await window.QCM_REMOTE.pushChatMessage({
        user,
        subject: "General",
        message: text,
      });
      input.value = "";
      await loadMiniChatMessages();
    } catch (e) {
      alert("Erreur envoi: " + e.message);
    }
  };

  // Entrée pour envoyer
  document.addEventListener("keydown", (e) => {
    const input = document.getElementById("chat-mini-input");
    if (document.activeElement === input && e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      window.sendMiniChatMessage();
    }
  });
})();
