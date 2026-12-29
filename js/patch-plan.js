/* js/patch-plan.js — Plano de hoje: abre, marca, conclui a Revisão; fim da tarefa volta ao início. */
(function(){
  function go(sel){ var b = document.querySelector(sel); if(b) b.click(); return b; }
  function passou(){ try{ return !!(ex && (ex.review || ex.correct / ex.items.length >= .6)); }catch(err){ return false; } }
  document.addEventListener('click', function(e){
    var t = e.target;
    if(!t || !t.closest) return;
    var fb = t.closest('[data-finish]');
    if(fb){
      if(passou()){ e.preventDefault(); e.stopPropagation(); screen = 'home'; render(); }
      return;
    }
    var it = t.closest('.routine-item');
    if(!it) return;
    var box = it.querySelector('input[data-routine]');
    if(!box) return;
    e.preventDefault(); e.stopPropagation();
    var i = Number(box.dataset.routine);
    if(!box.checked){
      box.checked = true;
      try{ box.dispatchEvent(new Event('change', {bubbles:true})); }catch(err){}
    }
    setTimeout(function(){
      var open = document.querySelector('button[data-open]');
      if(i === 0){ go('[data-screen="progress"]'); setTimeout(function(){ go('[data-review]'); }, 300); return; }
      if(i === 1){ if(open) open.click(); return; }
      if(i === 2){ if(open){ open.click(); setTimeout(function(){ go('[data-start]'); }, 300); } return; }
      if(i === 3){ go('[data-screen="talk"]'); setTimeout(function(){ var r = document.querySelector('[data-recognize]'); if(r && r.scrollIntoView) r.scrollIntoView({block:'center'}); }, 350); return; }
      go('[data-screen="talk"]');
    }, 60);
  }, true);

  /* Revisão concluída: sem questões pendentes -> marca o bloco Revisão. */
  setInterval(function(){
    try{
      if(typeof DAY === 'undefined' || !DAY) return;
      if(typeof state === 'undefined' || !state || !Array.isArray(state.erros)) return;
      if(typeof ex === 'undefined' || !ex || !ex.review) return;
      if(state.erros.length) return;
      var d = daily();
      if(d.checks.indexOf(0) < 0){
        d.checks.push(0);
        localStorage.setItem(DAY, JSON.stringify(d));
        if(screen === 'home' && typeof render === 'function') render();
      }
    }catch(err){}
  }, 700);

  /* Botão do fim da tarefa passa a dizer "Voltar ao início". */
  var obs = new MutationObserver(function(){
    var b = document.querySelector('[data-finish]');
    if(b && /trilha/i.test(b.textContent)) b.textContent = 'Voltar ao início →';
  });
  var alvo = document.getElementById('app');
  if(alvo) obs.observe(alvo, {childList:true, subtree:true});
})();

/* Conversação (tela Conversar): voz mais devagar. */
(function(){
  try{
    var s = window.speechSynthesis;
    if(!s) return;
    var orig = s.speak.bind(s);
    s.speak = function(u){
      try{ if(typeof screen !== 'undefined' && screen === 'talk' && u) u.rate = 0.72; }catch(e){}
      return orig(u);
    };
  }catch(e){}
})();
