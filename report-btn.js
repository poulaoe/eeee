// Bouton « 🚩 Signaler » commun (page vidéo marche, Mes erreurs). Enregistre en local + envoie au serveur (table feedback).
(function(){
  var css='#qr-modal{position:fixed;inset:0;background:rgba(0,0,0,.6);display:none;align-items:center;justify-content:center;z-index:3000;padding:16px}'+
  '#qr-modal .box{background:#141b33;border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:18px;max-width:480px;width:100%;color:#eef2ff;font-family:inherit}'+
  '#qr-modal h3{margin:0 0 6px;font-size:1.05rem}#qr-modal .qq{color:#aab5d8;font-size:.85rem;margin-bottom:10px;max-height:90px;overflow:auto}'+
  '#qr-modal textarea{width:100%;min-height:90px;border-radius:10px;border:1px solid rgba(255,255,255,.15);background:#0b1020;color:#fff;padding:10px;font:inherit}'+
  '#qr-modal .row{display:flex;gap:8px;justify-content:flex-end;margin-top:10px}#qr-modal button{border-radius:10px;padding:9px 14px;font-weight:800;border:1px solid rgba(255,255,255,.15);background:transparent;color:#fff;cursor:pointer}'+
  '#qr-modal .send{background:#e74c3c;border-color:#e74c3c}.qr-btn{background:transparent;border:1px solid #e74c3c;color:#ff8a7a;border-radius:10px;padding:7px 12px;font-weight:800;font-size:.8rem;cursor:pointer;margin-top:6px}'+
  '.qr-done{color:#86efac;font-size:.8rem;font-weight:700;margin-left:8px}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var cur=null,btnRef=null;
  function modal(){var m=document.getElementById('qr-modal');if(m)return m;m=document.createElement('div');m.id='qr-modal';
    m.innerHTML='<div class="box"><h3>🚩 Signaler cette question</h3><div class="qq" id="qr-q"></div><textarea id="qr-d" placeholder="Qu\'est-ce qui ne va pas ? (mauvaise réponse, faute, vidéo qui ne marche pas…)"></textarea><div class="row"><button id="qr-x">Annuler</button><button class="send" id="qr-s">Envoyer</button></div></div>';
    document.body.appendChild(m);m.onclick=function(e){if(e.target===m)m.style.display='none'};
    document.getElementById('qr-x').onclick=function(){m.style.display='none'};
    document.getElementById('qr-s').onclick=function(){send(document.getElementById('qr-d').value);m.style.display='none'};return m}
  function send(desc){if(!cur)return;var r={date:new Date().toISOString(),subject:cur.subject||'Inconnu',user:(localStorage.getItem('qcm_signed_user')||'').trim()||'Invité',
      question:String(cur.question||'').slice(0,500),chapter:cur.chapter||'',description:desc||'',type:'report'};
    try{var k='qcm_feedback_reports_v1',a=JSON.parse(localStorage.getItem(k)||'[]');a.unshift(r);localStorage.setItem(k,JSON.stringify(a.slice(0,200)))}catch(_){}
    try{if(window.QCM_REMOTE&&typeof window.QCM_REMOTE.pushFeedback==='function')window.QCM_REMOTE.pushFeedback(r).catch(function(){})}catch(_){}
    if(btnRef){btnRef.textContent='✔ Signalé';btnRef.disabled=true}}
  window.qcmReport=function(info,btn){cur=info;btnRef=btn||null;var m=modal();document.getElementById('qr-q').textContent=info.question||'';document.getElementById('qr-d').value='';m.style.display='flex';document.getElementById('qr-d').focus()};
})();
