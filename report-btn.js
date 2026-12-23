// Bouton « Signaler » commun (page vidéo marche, Mes erreurs). Enregistre en local + envoie au serveur (table feedback).
(function(){
  var css='#qr-modal{position:fixed;inset:0;background:var(--overlay);display:none;align-items:center;justify-content:center;z-index:3000;padding:16px}'+
  '#qr-modal .box{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:18px;max-width:480px;width:100%;color:var(--text);font-family:inherit}'+
  '#qr-modal h3{margin:0 0 6px;font-size:1.05rem}#qr-modal .qq{color:var(--muted);font-size:.85rem;margin-bottom:10px;max-height:90px;overflow:auto}'+
  '#qr-modal textarea{width:100%;min-height:90px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--text);padding:10px;font:inherit}'+
  '#qr-modal .row{display:flex;gap:8px;justify-content:flex-end;margin-top:10px}#qr-modal button{border-radius:10px;padding:9px 14px;font-weight:800;border:1px solid var(--line);background:transparent;color:var(--text);cursor:pointer}'+
  '#qr-modal .send{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}.qr-btn{background:transparent;border:1px solid var(--accent);color:var(--accent);border-radius:10px;padding:7px 12px;font-weight:800;font-size:.8rem;cursor:pointer;margin-top:6px}'+
  '.qr-done{color:var(--accent);font-size:.8rem;font-weight:700;margin-left:8px}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var cur=null,btnRef=null;
  function modal(){var m=document.getElementById('qr-modal');if(m)return m;m=document.createElement('div');m.id='qr-modal';
    m.innerHTML='<div class="box"><h3>Signaler cette question</h3><div class="qq" id="qr-q"></div><textarea id="qr-d" placeholder="Qu\'est-ce qui ne va pas ? (mauvaise réponse, faute, vidéo qui ne marche pas…)"></textarea><div class="row"><button id="qr-x">Annuler</button><button class="send" id="qr-s">Envoyer</button></div></div>';
    document.body.appendChild(m);m.onclick=function(e){if(e.target===m)m.style.display='none'};
    document.getElementById('qr-x').onclick=function(){m.style.display='none'};
    document.getElementById('qr-s').onclick=function(){send(document.getElementById('qr-d').value);m.style.display='none'};return m}
  function send(desc){if(!cur)return;var r={date:new Date().toISOString(),subject:cur.subject||'Inconnu',user:(localStorage.getItem('qcm_signed_user')||'').trim()||'Invité',
      question:String(cur.question||'').slice(0,500),chapter:cur.chapter||'',description:desc||'',type:'report'};
    try{var k='qcm_feedback_reports_v1',a=JSON.parse(localStorage.getItem(k)||'[]');a.unshift(r);localStorage.setItem(k,JSON.stringify(a.slice(0,200)))}catch(_){}
    try{if(window.QCM_REMOTE&&typeof window.QCM_REMOTE.pushFeedback==='function')window.QCM_REMOTE.pushFeedback(r).catch(function(){})}catch(_){}
    if(window.QCM_REMOTE&&window.QCM_REMOTE.flagKey){flags[window.QCM_REMOTE.flagKey(r.subject,r.chapter,r.question)]=true;paintFlags()}
    if(btnRef){btnRef.textContent='✔ Signalé';btnRef.disabled=true}}
  window.qcmReport=function(info,btn){cur=info;btnRef=btn||null;var m=modal();document.getElementById('qr-q').textContent=info.question||'';document.getElementById('qr-d').value='';m.style.display='flex';document.getElementById('qr-d').focus()};

  // Signalement en 1 clic : envoi direct, puis champ optionnel pour préciser.
  window.qcmQuickReport=function(info,btn){cur=info;btnRef=null;send('Correction contestée (1 clic)');
    if(!btn)return;var w=document.createElement('div');w.className='qr-quick';
    w.innerHTML='<span class="qr-ok">✔ Signalé, merci !</span> <input class="qr-in" placeholder="Pourquoi ? (facultatif)"><button class="qr-plus">Ajouter</button>';
    btn.replaceWith(w);var inp=w.querySelector('.qr-in'),b=w.querySelector('.qr-plus');
    var go=function(){var t=inp.value.trim();if(!t)return;cur=info;send(t);w.innerHTML='<span class="qr-ok">✔ Signalé avec ton commentaire, merci !</span>'};
    b.onclick=go;inp.onkeydown=function(e){if(e.key==='Enter')go()}};
  var st2=document.createElement('style');st2.textContent='.qr-quick{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}.qr-ok{color:var(--ok);font-weight:800}.qr-in{flex:1;min-width:160px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--text);padding:8px 10px;font:inherit}.qr-plus{border-radius:10px;padding:8px 12px;font-weight:800;border:1px solid var(--accent);background:var(--accent);color:var(--on-accent);cursor:pointer}';document.head.appendChild(st2);

  // Repère « question signalée » : qcmFlag() renvoie un bandeau caché, affiché si la question est dans la liste.
  var FLAGS_KEY='qcm_open_flags_v1',flags={};
  try{flags=JSON.parse(localStorage.getItem(FLAGS_KEY)||'{}')||{}}catch(_){}
  function paintFlags(){document.querySelectorAll('.qflag').forEach(function(el){el.hidden=!flags[el.dataset.fk]})}
  window.qcmFlag=function(subject,chapter,question){
    var R=window.QCM_REMOTE;if(!R||!R.flagKey)return'';var k=R.flagKey(subject,chapter,question);
    return '<div class="qflag" data-fk="'+k+'"'+(flags[k]?'':' hidden')+'><i class="i i-flag"></i><span><b>Question signalée.</b> La réponse est peut-être fausse, vérifie dans ton cours.</span></div>'};
  function loadFlags(){var R=window.QCM_REMOTE;if(!R||!R.fetchFlags)return;
    R.fetchFlags().then(function(f){flags=f;try{localStorage.setItem(FLAGS_KEY,JSON.stringify(f))}catch(_){}paintFlags()}).catch(function(){})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',loadFlags);else loadFlags();
})();
