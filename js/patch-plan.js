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
      if(i === 4){ if(window.__fixOpen) window.__fixOpen(); return; }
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

/* Fixação: jogo "monte a palavra" (6 palavras por dia). */
(function(){
  var PALAVRAS=[['water','água'],['house','casa'],['friend','amigo(a)'],['family','família'],['teacher','professor(a)'],['school','escola'],['morning','manhã'],['night','noite'],['breakfast','café da manhã'],['dinner','jantar'],['money','dinheiro'],['market','mercado'],['street','rua'],['happy','feliz'],['tired','cansado(a)'],['hungry','com fome'],['beautiful','bonito(a)'],['difficult','difícil'],['always','sempre'],['never','nunca'],['tomorrow','amanhã'],['yesterday','ontem'],['because','porque'],['work','trabalho'],['study','estudar'],['speak','falar'],['listen','ouvir'],['understand','entender'],['answer','responder'],['question','pergunta'],['chicken','frango'],['coffee','café'],['apple','maçã'],['bread','pão'],['cheese','queijo']];
  var box=null, rodada=[], i=0, chosen=[], tiles=[];
  function shuffle(a){ for(var k=a.length-1;k>0;k--){ var j=Math.floor(Math.random()*(k+1)); var t=a[k]; a[k]=a[j]; a[j]=t; } return a; }
  function hoje(){ try{ return today(); }catch(e){ return new Date().toISOString().slice(0,10); } }
  function montarRodada(){
    var seed=7, s=hoje(); for(var k=0;k<s.length;k++) seed=(seed*31+s.charCodeAt(k))%99991;
    var pool=PALAVRAS.slice(); rodada=[];
    while(rodada.length<6 && pool.length){ seed=(Math.abs(seed)*1103515245+12345)%2147483647; var idx=seed%pool.length; rodada.push(pool.splice(idx,1)[0]); }
  }
  function css(){
    if(document.getElementById('fix-css')) return;
    var st=document.createElement('style'); st.id='fix-css';
    st.textContent='#fix{position:fixed;inset:0;z-index:9999;background:#fbf8f3;overflow:auto;padding:20px 16px 40px;box-sizing:border-box}#fix *{box-sizing:border-box}#fix .fx-top{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#8a7f70;margin-bottom:14px}#fix .fx-x{border:0;background:#efe9df;border-radius:999px;padding:8px 14px;font-size:14px}#fix h2{margin:6px 0 2px;font-size:20px}#fix .fx-pt{font-size:26px;font-weight:700;margin:10px 0 16px;color:#2d2a26}#fix .fx-slots{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:18px}#fix .fx-slot{width:40px;height:46px;border-bottom:3px solid #c9bfae;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;text-transform:uppercase}#fix .fx-slot.on{border-color:#f08a5d}#fix .fx-tiles{display:flex;gap:8px;flex-wrap:wrap}#fix .fx-tile{width:46px;height:46px;border-radius:10px;border:1px solid #d8cfc0;background:#fff;font-size:22px;font-weight:700;text-transform:uppercase}#fix .fx-tile.off{opacity:.25}#fix .fx-msg{margin-top:16px;font-size:16px;min-height:24px}#fix .fx-msg.ok{color:#2e7d32}#fix .fx-msg.no{color:#c62828}#fix .fx-btns{margin-top:20px}';
    document.head.appendChild(st);
  }
  function abrir(){ css(); if(!box){ box=document.createElement('div'); box.id='fix'; document.body.appendChild(box); box.addEventListener('click', clique); } box.style.display='block'; montarRodada(); i=0; nova(0); pintar(); document.body.style.overflow='hidden'; }
  function fechar(){ if(box) box.style.display='none'; document.body.style.overflow=''; try{ if(typeof render==='function') render(); }catch(e){} }
  function nova(i2){ var w=rodada[i2][0].split(''); tiles=shuffle(w.map(function(l){ return {l:l, usada:false}; })); chosen=[]; }
  function pintar(fim){
    var w=rodada[i]||['',''];
    var sl='', ti='', k;
    for(k=0;k<w[0].length;k++){ sl+='<div class="fx-slot'+(chosen[k]?' on':'')+'">'+(chosen[k]||'')+'</div>'; }
    if(!fim){ for(k=0;k<tiles.length;k++){ ti+='<button class="fx-tile'+(tiles[k].usada?' off':'')+'" data-fx="'+k+'">'+tiles[k].l+'</button>'; } }
    box.innerHTML='<div class="fx-top"><span>FIXAÇÃO · '+(fim? rodada.length+'/'+rodada.length : (i+1)+'/'+rodada.length)+'</span><button class="fx-x" data-fxclose="1">Fechar ✕</button></div>'+
      (fim? '<h2>🎉 Muito bem!</h2><p style="margin:6px 0 0;color:#8a7f70">Você montou as 6 palavras de hoje.</p>' : '<h2>Monte a palavra</h2><p style="margin:0;color:#8a7f70">Toque nas letras na ordem certa.</p><div class="fx-pt">'+w[1]+'</div><div class="fx-slots">'+sl+'</div><div class="fx-tiles">'+ti+'</div>')+
      '<div class="fx-msg" id="fxm"></div>'+(fim? '' : '<div class="fx-btns"><button class="fx-x" data-fxclear="1">Apagar</button></div>');
  }
  function clique(e){
    var t=e.target; if(!t||!t.closest) return;
    if(t.closest('[data-fxclose]')){ fechar(); return; }
    if(t.closest('[data-fxclear]')){ chosen=[]; tiles.forEach(function(tl){ tl.usada=false; }); pintar(); return; }
    var b=t.closest('[data-fx]'); if(!b) return;
    var k=Number(b.getAttribute('data-fx')); if(tiles[k].usada) return;
    tiles[k].usada=true; chosen.push(tiles[k].l);
    var w=rodada[i][0].toUpperCase(), atual=chosen.join('').toUpperCase();
    if(atual.length===w.length){
      pintar();
      var m=document.getElementById('fxm');
      if(atual===w){ if(m){ m.className='fx-msg ok'; m.textContent='✓ Isso! '+rodada[i][0]; }
        setTimeout(function(){ i++; if(i>=rodada.length){ pintar(true); } else { nova(i); pintar(); } }, 800); return; }
      if(m){ m.className='fx-msg no'; m.textContent='✕ Quase! Tente de novo.'; }
      setTimeout(function(){ chosen=[]; tiles.forEach(function(tl){ tl.usada=false; }); pintar(); }, 800); return;
    }
    pintar();
  }
  window.__fixOpen=function(){ abrir(); };
})();
