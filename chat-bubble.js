// Chat bubble — à inclure dans toutes les pages
(function initChatBubble() {
  if (
    !window.QCM_REMOTE ||
    typeof window.QCM_REMOTE.fetchChatMessages !== "function"
  ) {
    setTimeout(initChatBubble, 2000);
    return;
  }
  if (document.getElementById("chat-bubble-btn")) return;
  var style = document.createElement("style");
  style.textContent =
    "#chat-bubble-btn{position:fixed;bottom:60px;right:16px;z-index:2000;background:var(--accent);color:var(--on-accent);border:none;border-radius:50%;width:52px;height:52px;font-size:1.4rem;cursor:pointer;box-shadow:none;display:flex;align-items:center;justify-content:center;}#chat-bubble-badge{position:absolute;top:-4px;right:-4px;background:var(--accent);color:var(--on-accent);border-radius:999px;padding:1px 6px;font-size:.68rem;font-weight:800;display:none;}#chat-mini-panel{position:fixed;bottom:120px;right:16px;z-index:2000;width:300px;background:var(--surface2);border:1px solid var(--line);border-radius:12px;box-shadow:none;display:none;flex-direction:column;overflow:hidden;}#chat-mini-panel.open{display:flex}#chat-mini-header{padding:10px 14px;background:var(--surface2);display:flex;justify-content:space-between;align-items:center;}#chat-mini-header span{color:var(--text);font-weight:700;font-size:.88rem}#chat-mini-close{background:transparent;border:none;color:var(--text);cursor:pointer;font-size:1rem;}#chat-mini-messages{max-height:180px;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:6px;font-size:.78rem;}#chat-mini-input-zone{padding:8px;border-top:1px solid var(--line);display:flex;gap:6px;}#chat-mini-input{flex:1;background:var(--surface2);border:1px solid var(--line);border-radius:6px;color:var(--text);padding:6px 8px;font-size:.78rem;resize:none;font-family:inherit;min-height:32px;max-height:60px;}#chat-mini-send{background:var(--accent);color:var(--on-accent);border:none;border-radius:6px;padding:6px 10px;cursor:pointer;font-weight:700;font-size:.75rem;}#chat-mini-link{text-align:center;padding:6px;border-top:1px solid var(--line);}#chat-mini-link a{color:var(--accent);font-size:.74rem;text-decoration:none;}";
  document.head.appendChild(style);
  var btn = document.createElement("button");
  btn.id = "chat-bubble-btn";
  btn.innerHTML = '<i class="i i-message-circle"></i><span id="chat-bubble-badge"></span>';
  document.body.appendChild(btn);
  var panel = document.createElement("div");
  panel.id = "chat-mini-panel";
  panel.innerHTML =
    '<div id="chat-mini-header"><span>Chat</span><button id="chat-mini-close" onclick="document.getElementById(\'chat-mini-panel\').classList.remove(\'open\')">✕</button></div><div id="chat-mini-messages"><div style="color:var(--muted);text-align:center;padding:10px">Chargement...</div></div><div id="chat-mini-input-zone"><textarea id="chat-mini-input" placeholder="Répondre..." maxlength="500"></textarea><button id="chat-mini-send" onclick="sendMiniChatMessage()">→</button></div><div id="chat-mini-link"><a href="chat.html" target="_blank">Chat complet ↗</a></div>';
  document.body.appendChild(panel);
  var lastCount = 0;
  btn.onclick = function () {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) {
      loadMini();
      document.getElementById("chat-bubble-badge").style.display = "none";
    }
  };
  async function loadMini() {
    var container = document.getElementById("chat-mini-messages");
    if (!container) return;
    try {
      var msgs = await window.QCM_REMOTE.fetchChatMessages("General", 20);
      if (!Array.isArray(msgs)) return;
      var badge = document.getElementById("chat-bubble-badge");
      if (msgs.length > lastCount && lastCount > 0) {
        badge.textContent = "+" + (msgs.length - lastCount);
        badge.style.display = "inline-block";
      }
      lastCount = msgs.length;
      if (!msgs.length) {
        container.innerHTML =
          '<div style="color:var(--muted);text-align:center;padding:10px">Aucun message</div>';
        return;
      }
      var user = localStorage.getItem("qcm_signed_user") || "Invité";
      container.innerHTML = msgs
        .slice(0, 15)
        .map(function (m) {
          var own = m.user === user;
          var t = m.created_at
            ? new Date(m.created_at).toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit",
              })
            : "";
          return (
            '<div style="background:' +
            (own ? "var(--accent)" : "var(--text)") +
            ";border-radius:6px;padding:7px;border-left:2px solid " +
            (own ? "var(--accent)" : "var(--ok)") +
            ';margin-bottom:4px"><div style="font-weight:700;color:var(--text);font-size:.72rem;margin-bottom:3px">' +
            (own ? "Toi" : m.user) +
            ' <span style="color:var(--muted)">' +
            t +
            '</span></div><div style="color:var(--text)">' +
            String(m.message || "")
              .replace(/&/g, "&amp;")
              .replace(/</g, "&lt;") +
            "</div></div>"
          );
        })
        .join("");
      container.scrollTop = container.scrollHeight;
    } catch (e) {
      console.error("chat mini load error:", e);
    }
  }
  window.sendMiniChatMessage = async function () {
    var input = document.getElementById("chat-mini-input");
    var text = input.value.trim();
    if (!text) return;
    try {
      var user = localStorage.getItem("qcm_signed_user") || "Invité";
      await window.QCM_REMOTE.pushChatMessage({
        user: user,
        subject: "General",
        message: text,
      });
      input.value = "";
      await loadMini();
    } catch (e) {
      alert("Erreur: " + e.message);
    }
  };
  document.addEventListener("keydown", function (e) {
    var input = document.getElementById("chat-mini-input");
    if (document.activeElement === input && e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      window.sendMiniChatMessage();
    }
  });
  loadMini();
  setInterval(loadMini, 10000);
})();
