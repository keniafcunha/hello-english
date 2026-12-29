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

/* Fixação nível A1: veja, memorize e monte a palavra (4 palavras por dia). */
(function(){
  var PALAVRAS=[['cat','gato'],['dog','cachorro'],['sun','sol'],['red','vermelho'],['blue','azul'],['book','livro'],['milk','leite'],['rice','arroz'],['fish','peixe'],['door','porta'],['home','casa'],['love','amor'],['name','nome'],['good','bom'],['happy','feliz'],['water','água'],['apple','maçã'],['bread','pão'],['house','casa'],['green','verde'],['night','noite'],['morning','manhã'],['school','escola'],['family','família'],['friend','amigo(a)'],['coffee','café'],['money','dinheiro'],['phone','telefone'],['table','mesa'],['chair','cadeira']];
  var box=null, rodada=[], i=0, chosen=[], tiles=[], fase='ver', tipTimer=null;
  function shuffle(a){ for(var k=a.length-1;k>0;k--){ var j=Math.floor(Math.random()*(k+1)); var t=a[k]; a[k]=a[j]; a[j]=t; } return a; }
  function hoje(){ try{ return today(); }catch(e){ return new Date().toISOString().slice(0,10); } }
  function montarRodada(){
    var seed=11, s=hoje(); for(var k=0;k<s.length;k++) seed=(seed*31+s.charCodeAt(k))%99991;
    var pool=PALAVRAS.slice(); rodada=[];
    while(rodada.length<4 && pool.length){ seed=(Math.abs(seed)*1103515245+12345)%2147483647; var idx=seed%pool.length; rodada.push(pool.splice(idx,1)[0]); }
  }
  function css(){
    if(document.getElementById('fix-css')) return;
    var st=document.createElement('style'); st.id='fix-css';
    st.textContent='#fix{position:fixed;inset:0;z-index:9999;background:#fbf8f3;overflow:auto;padding:20px 16px 40px;box-sizing:border-box}#fix *{box-sizing:border-box}#fix .fx-top{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#8a7f70;margin-bottom:14px}#fix .fx-x{border:0;background:#efe9df;border-radius:999px;padding:8px 14px;font-size:14px}#fix h2{margin:8px 0 4px;font-size:19px}#fix .fx-en{font-size:40px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#2d2a26;margin:26px 0 6px}#fix .fx-pt{font-size:26px;font-weight:700;color:#f08a5d;margin:0 0 18px}#fix .fx-big{margin-top:26px;width:100%;border:0;border-radius:14px;background:#f08a5d;color:#fff;font-size:18px;font-weight:700;padding:16px}#fix .fx-slots{display:flex;gap:6px;flex-wrap:wrap;margin:16px 0 18px}#fix .fx-slot{width:42px;height:48px;border-bottom:3px solid #c9bfae;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;text-transform:uppercase}#fix .fx-slot.on{border-color:#f08a5d}#fix .fx-tiles{display:flex;gap:8px;flex-wrap:wrap}#fix .fx-tile{width:50px;height:50px;border-radius:10px;border:1px solid #d8cfc0;background:#fff;font-size:24px;font-weight:700;text-transform:uppercase}#fix .fx-tile.off{opacity:.25}#fix .fx-msg{margin-top:16px;font-size:17px;min-height:26px}#fix .fx-msg.ok{color:#2e7d32}#fix .fx-msg.no{color:#c62828}#fix .fx-btns{margin-top:20px;display:flex;gap:10px;flex-wrap:wrap}#fix .fx-tip{margin-top:14px;font-size:28px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#8a7f70}';
    document.head.appendChild(st);
  }
  function prefill(){
    if(!tiles.length || !rodada[i]) return;
    var p=rodada[i][0].toUpperCase()[0];
    for(var k=0;k<tiles.length;k++){ if(!tiles[k].usada && tiles[k].l===p){ tiles[k].usada=true; chosen=[tiles[k].l]; return; } }
  }
  function nova(i2){
    var w=rodada[i2][0].toUpperCase().split('');
    tiles=shuffle(w.map(function(l){ return {l:l, usada:false}; }));
    chosen=[]; fase='ver'; prefill();
  }
  function abrir(){ css(); if(!box){ box=document.createElement('div'); box.id='fix'; document.body.appendChild(box); box.addEventListener('click', clique); } box.style.display='block'; montarRodada(); i=0; nova(0); pintar(); document.body.style.overflow='hidden'; }
  function fechar(){ if(box) box.style.display='none'; document.body.style.overflow=''; try{ if(typeof render==='function') render(); }catch(e){} }
  function topo(){ return '<div class="fx-top"><span>FIXAÇÃO · NIVEL A1 · '+(i+1)+'/'+rodada.length+'</span><button class="fx-x" data-fxclose="1">Fechar ✕</button></div>'; }
  function pintar(fim){
    if(fim){ box.innerHTML=topo()+'<h2>🎉 Muito bem!</h2><p style="margin:6px 0 0;color:#8a7f70">Você treinou as 4 palavras de hoje.</p><div class="fx-btns"><button class="fx-x" data-fxclose="1">Voltar ao início</button></div>'; return; }
    var w=rodada[i], ww=w[0].toUpperCase();
    if(fase==='ver'){
      box.innerHTML=topo()+'<h2>Olhe e memorize</h2><div class="fx-en">'+w[0]+'</div><div class="fx-pt">'+w[1]+'</div><p style="margin:0;color:#8a7f70">Leia a palavra em inglês duas vezes. Depois você completa as letras que faltam.</p><button class="fx-big" data-fxgo="1">Pronto, vamos montar →</button>';
      return;
    }
    var sl='', ti='', k;
    for(k=0;k<ww.length;k++){ sl+='<div class="fx-slot'+(chosen[k]?' on':'')+'">'+(chosen[k]||'')+'</div>'; }
    for(k=0;k<tiles.length;k++){ ti+='<button class="fx-tile'+(tiles[k].usada?' off':'')+'" data-fx="'+k+'">'+tiles[k].l+'</button>'; }
    box.innerHTML=topo()+'<h2>Complete a palavra em inglês</h2><p style="margin:0;color:#8a7f70">A primeira letra já está no lugar. Toque nas letras na ordem.</p><div class="fx-pt">'+w[1]+'</div><div class="fx-slots">'+sl+'</div><div class="fx-tiles">'+ti+'</div><div class="fx-msg" id="fxm"></div><div class="fx-btns"><button class="fx-x" data-fxtip="1">Ver a palavra</button><button class="fx-x" data-fxclear="1">Apagar</button></div><div class="fx-tip" id="fxtip"></div>';
  }
  function clique(e){
    var t=e.target; if(!t||!t.closest) return;
    if(t.closest('[data-fxclose]')){ fechar(); return; }
    if(t.closest('[data-fxgo]')){ fase='montar'; pintar(); return; }
    if(t.closest('[data-fxtip]')){ var tp=document.getElementById('fxtip'); if(tp){ tp.textContent=rodada[i][0].toLowerCase(); if(tipTimer) clearTimeout(tipTimer); tipTimer=setTimeout(function(){ if(tp) tp.textContent=''; }, 3000); } return; }
    if(t.closest('[data-fxclear]')){ tiles.forEach(function(tl){ tl.usada=false; }); chosen=[]; prefill(); pintar(); return; }
    var b=t.closest('[data-fx]'); if(!b) return;
    var k=Number(b.getAttribute('data-fx')); if(tiles[k].usada) return;
    tiles[k].usada=true; chosen.push(tiles[k].l);
    var w=rodada[i][0].toUpperCase(), atual=chosen.join('').toUpperCase();
    if(atual.length===w.length){
      pintar();
      var m=document.getElementById('fxm');
      if(atual===w){ if(m){ m.className='fx-msg ok'; m.textContent='✓ Isso! '+rodada[i][0]+' = '+rodada[i][1]; }
        setTimeout(function(){ i++; if(i>=rodada.length){ pintar(true); } else { nova(i); pintar(); } }, 1000); return; }
      if(m){ m.className='fx-msg no'; m.textContent='✕ Quase! Toque em “Ver a palavra” se precisar.'; }
      setTimeout(function(){ tiles.forEach(function(tl){ tl.usada=false; }); chosen=[]; prefill(); pintar(); }, 1000); return;
    }
    pintar();
  }
  window.__fixOpen=function(){ abrir(); };
})();
/* Gatinho: moedas por estudo, lojinha e personalização. */
(function(){
  var ITENS=[
    {id:'laco',nome:'Laço',preco:30},
    {id:'oculos',nome:'Óculos',preco:40},
    {id:'chapeu',nome:'Chapéu',preco:50},
    {id:'fone',nome:'Fone de ouvido',preco:60},
    {id:'roupa',nome:'Camiseta',preco:70},
    {id:'fundo',nome:'Fundo estrelado',preco:80}
  ];
  function perfil(){ try{ var ks=Object.keys(localStorage); for(var i=0;i<ks.length;i++){ if(ks[i].indexOf('hello-english-v1:')===0) return ks[i].slice(17); } }catch(e){} return 'kenia'; }
  function ck(){ return 'hello-english-cat-v1:'+perfil(); }
  function def(){ return {moedas:30,tem:{},usa:{},dias:{},bonus:{}}; }
  function load(){ try{ return Object.assign(def(),JSON.parse(localStorage.getItem(ck())||'{}')); }catch(e){ return def(); } }
  function save(p){ try{ localStorage.setItem(ck(),JSON.stringify(p)); }catch(e){} }
  function dkey(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function item(id){ for(var i=0;i<ITENS.length;i++) if(ITENS[i].id===id) return ITENS[i]; return null; }
  function svgCat(p){
    var u=p.usa, s='<svg viewBox="0 0 200 232" style="width:100%;max-width:250px;display:block;margin:0 auto">';
    s+='<circle cx="100" cy="112" r="98" fill="'+(u.fundo?'#ffeeb8':'#f3ece1')+'"/>';
    if(u.fundo) s+='<text x="20" y="52" font-size="20">⭐</text><text x="158" y="70" font-size="15">⭐</text><text x="152" y="186" font-size="17">✨</text><text x="24" y="176" font-size="14">⭐</text>';
    s+='<path d="M146 198 Q190 196 184 156" stroke="#f0a35e" stroke-width="13" fill="none" stroke-linecap="round"/>';
    s+='<ellipse cx="100" cy="175" rx="44" ry="38" fill="#f7c184"/><ellipse cx="100" cy="184" rx="26" ry="22" fill="#fdecd6"/>';
    s+='<ellipse cx="78" cy="209" rx="13" ry="8" fill="#f7c184"/><ellipse cx="122" cy="209" rx="13" ry="8" fill="#f7c184"/>';
    if(u.roupa) s+='<path d="M56 152 Q100 134 144 152 L152 198 Q100 216 48 198 Z" fill="#e8567a"/><path d="M64 170 Q100 178 136 170" stroke="#fff" stroke-width="6" fill="none"/>';
    s+='<path d="M60 54 L56 12 L96 38 Z" fill="#f7c184"/><path d="M140 54 L144 12 L104 38 Z" fill="#f7c184"/>';
    s+='<path d="M66 48 L63 24 L86 40 Z" fill="#f6b3c0"/><path d="M134 48 L137 24 L114 40 Z" fill="#f6b3c0"/>';
    s+='<circle cx="100" cy="82" r="46" fill="#f7c184"/>';
    s+='<circle cx="83" cy="78" r="7" fill="#3a2e22"/><circle cx="117" cy="78" r="7" fill="#3a2e22"/><circle cx="85" cy="76" r="2.4" fill="#fff"/><circle cx="119" cy="76" r="2.4" fill="#fff"/>';
    s+='<path d="M95 93 L105 93 L100 100 Z" fill="#e58a8a"/>';
    s+='<path d="M100 100 Q100 108 92 107" stroke="#b98a5a" stroke-width="2.5" fill="none"/><path d="M100 100 Q100 108 108 107" stroke="#b98a5a" stroke-width="2.5" fill="none"/>';
    s+='<path d="M66 86 L40 82 M66 94 L40 96 M134 86 L160 82 M134 94 L160 96" stroke="#c9a67a" stroke-width="2.5" stroke-linecap="round"/>';
    if(u.oculos) s+='<circle cx="83" cy="78" r="17" fill="rgba(255,255,255,.3)" stroke="#2f2a24" stroke-width="4"/><circle cx="117" cy="78" r="17" fill="rgba(255,255,255,.3)" stroke="#2f2a24" stroke-width="4"/>';
    if(u.fone) s+='<path d="M52 78 Q100 16 148 78" stroke="#3f7fd6" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="36" y="66" width="20" height="36" rx="9" fill="#3f7fd6"/><rect x="144" y="66" width="20" height="36" rx="9" fill="#3f7fd6"/>';
    if(u.chapeu) s+='<path d="M64 50 Q100 2 136 50 Z" fill="#7c5cff"/><ellipse cx="100" cy="50" rx="54" ry="10" fill="#6a4be0"/><circle cx="100" cy="24" r="9" fill="#fff"/>';
    if(u.laco) s+='<path d="M100 124 L80 112 L80 136 Z" fill="#ff6b9d"/><path d="M100 124 L120 112 L120 136 Z" fill="#ff6b9d"/><circle cx="100" cy="124" r="7" fill="#ff85ae"/>';
    return s+'</svg>';
  }
  function css(){
    if(document.getElementById('cat-css')) return;
    var st=document.createElement('style'); st.id='cat-css';
    st.textContent='#cat-btn{position:fixed;right:14px;bottom:78px;z-index:9000;border:0;border-radius:999px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.18);padding:8px 12px;font-size:20px;display:flex;align-items:center;gap:6px}#cat-btn b{font-size:14px;color:#8a6d1f}#cat-ov{position:fixed;inset:0;z-index:9998;background:#fbf8f3;overflow:auto;padding:18px 16px 40px;box-sizing:border-box}#cat-ov *{box-sizing:border-box}#cat-ov .ct-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:700;font-size:17px}#cat-ov .ct-x{border:0;background:#efe9df;border-radius:999px;padding:8px 14px;font-size:14px}#cat-ov .ct-card{background:#fff;border-radius:18px;padding:12px;box-shadow:0 2px 10px rgba(0,0,0,.06);margin-bottom:14px}#cat-ov .ct-nome{text-align:center;font-weight:700;margin:8px 0 2px}#cat-ov .ct-sub{text-align:center;color:#8a7f70;font-size:13px;margin-bottom:12px}#cat-ov .ct-item{display:flex;align-items:center;gap:10px;background:#fff;border-radius:14px;padding:10px 12px;margin-bottom:8px}#cat-ov .ct-item span{flex:1;font-size:15px}#cat-ov .ct-item button{border:0;border-radius:999px;padding:9px 14px;font-size:14px;font-weight:700;background:#f08a5d;color:#fff}#cat-ov .ct-item button.usando{background:#dfeee0;color:#2e7d32}#cat-ov .ct-item button.bloq{background:#eee;color:#999}#cat-ov .ct-msg{text-align:center;color:#c62828;min-height:20px;font-size:14px;margin:6px 0}';
    document.head.appendChild(st);
  }
  var btn=null, ov=null, msg='';
  function pintarBotao(){ if(!btn) return; btn.innerHTML='🐱<b>'+load().moedas+'</b>'; }
  function abrir(){ css(); var p=load(); if(!ov){ ov=document.createElement('div'); ov.id='cat-ov'; document.body.appendChild(ov); ov.addEventListener('click', clique); }
    var h='<div class="ct-top"><span>🐱 Meu gatinho</span><span>🪙 '+p.moedas+'</span></div>';
    h+='<div class="ct-card">'+svgCat(p)+'<div class="ct-nome">Mimi</div><div class="ct-sub">Ganhe 10 🪙 a cada bloco do plano concluído e +20 🪙 quando fechar os 5 blocos do dia.</div></div>';
    h+='<div class="ct-msg">'+msg+'</div>';
    ITENS.forEach(function(it){
      var tem=!!p.tem[it.id], usa=!!p.usa[it.id], pode=p.moedas>=it.preco;
      var b = usa? '<button class="usando" data-cat="tirar:'+it.id+'">Usando ✓</button>' : tem? '<button data-cat="usar:'+it.id+'">Usar</button>' : pode? '<button data-cat="comprar:'+it.id+'">Comprar · '+it.preco+' 🪙</button>' : '<button class="bloq" data-cat="falta">Faltam '+(it.preco-p.moedas)+' 🪙</button>';
      h+='<div class="ct-item"><span>'+it.nome+(tem?' <small style="color:#8a7f70">(no armário)</small>':'')+'</span>'+b+'</div>';
    });
    h+='<div style="text-align:center;margin-top:12px"><button class="ct-x" data-cat="fechar">Fechar</button></div>';
    ov.innerHTML=h; ov.style.display='block'; document.body.style.overflow='hidden';
  }
  function fechar(){ if(ov) ov.style.display='none'; document.body.style.overflow=''; pintarBotao(); }
  function clique(e){
    var t=e.target; if(!t||!t.closest) return;
    var b=t.closest('[data-cat]'); if(!b) return;
    var a=b.getAttribute('data-cat'); if(a==='fechar'){ fechar(); return; } if(a==='falta') return;
    var k=a.split(':')[0], id=a.split(':')[1], p=load(), it=item(id); msg='';
    if(k==='comprar'&&it){ if(p.moedas>=it.preco){ p.moedas-=it.preco; p.tem[id]=1; p.usa[id]=1; save(p); } else msg='Moedas insuficientes.'; }
    else if(k==='usar'){ p.usa[id]=1; save(p); }
    else if(k==='tirar'){ delete p.usa[id]; save(p); }
    save(p); pintarBotao(); abrir();
  }
  function ganhar(i){
    var p=load(), k=dkey(), arr=p.dias[k]||[];
    if(arr.indexOf(i)>=0) return;
    arr.push(i); p.dias[k]=arr; p.moedas+=10;
    if(arr.length>=5 && !p.bonus[k]){ p.bonus[k]=1; p.moedas+=20; }
    save(p); pintarBotao(); if(ov && ov.style.display==='block') abrir();
  }
  function iniciar(){
    css();
    if(!btn){ btn=document.createElement('button'); btn.id='cat-btn'; document.body.appendChild(btn); btn.addEventListener('click', function(e){ e.preventDefault(); abrir(); }); }
    pintarBotao();
  }
  document.addEventListener('change', function(e){
    try{ var t=e.target; if(t && t.dataset && t.dataset.routine!==undefined && t.checked) ganhar(Number(t.dataset.routine)); }catch(err){}
  });
  if(document.body) iniciar(); else document.addEventListener('DOMContentLoaded', iniciar);
})();
