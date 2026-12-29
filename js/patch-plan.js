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
    chosen=[]; fase='montar'; prefill();
  }
  function abrir(){
    css(); var p=load(), ef=efetivo(), e=ef.vis;
    if(!ov){ ov=document.createElement('div'); ov.id='cat-ov'; document.body.appendChild(ov); ov.addEventListener('click', clique); }
    var sc=ov?ov.scrollTop:0;
    var h='<div class="ct-top"><span>🐱 Meu gatinho</span><span>🪙 '+p.moedas+'</span></div>';
    if(prev){ var it=acha(lista(prev),prev.id); if(it) h+='<div class="ct-bar"><span>Pré-visualizando: <b>'+it.nome+'</b> · '+it.preco+' 🪙</span><button class="ct-x" data-cat="cancelar">Cancelar</button><button class="ct-x" data-cat="comprar" style="background:#8b5cf6;color:#fff">Comprar</button></div>'; }
    h+='<div class="ct-msg">'+msg+'</div>';
    h+='<div class="ct-stick"><div class="ct-card"><div id="cat3d"></div></div><div class="ct-tabs"><button class="ct-tab'+(aba==='acess'?' on':'')+'" data-cat="aba:acess">🎀 Acessórios</button><button class="ct-tab'+(aba==='pelo'?' on':'')+'" data-cat="aba:pelo">🎨 Cor do pelo</button></div></div>';
    h+='<div class="ct-pane">';
    if(aba==='pelo'){ h+='<div class="ct-swat">'+swatch(PELO,e.pelo,'pelo',p)+'</div>'; }
    else {
      var sem=escolhido(e)==='none';
      h+='<div class="ct-item"><span>Sem acessório</span>'+(sem?'<button class="usando">Usando ✓</button>':'<button class="ver" data-cat="acess:none">Usar</button>')+'</div>';
      ACESS.forEach(function(it){
        var dono=tem(p,ACESS,it.id), usando=!!e.acess[it.id];
        var btns = dono ? (usando?'<button class="usando" data-cat="acess:'+it.id+'">Usando ✓</button>':'<button class="ver" data-cat="acess:'+it.id+'">Usar</button>')
          : (p.moedas>=it.preco? '<button class="ver" data-cat="ver:'+it.id+'">👁 Ver</button><button data-cat="ver:'+it.id+'">'+it.preco+' 🪙</button>' : '<button class="ver" data-cat="ver:'+it.id+'">👁 Ver</button><button class="bloq">Faltam '+(it.preco-p.moedas)+' 🪙</button>');
        h+='<div class="ct-item"><span>'+it.nome+'</span>'+btns+'</div>';
      });
    }
    h+='</div>';
    h+='<div style="text-align:center;margin:12px 0"><button class="ct-x" data-cat="fechar">Fechar</button></div>';
    ov.innerHTML=h; ov.style.display='block'; document.body.style.overflow='hidden';
    pintarGato(e);
    ov.scrollTop=sc;
  }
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
/* Gatinho mascote (arte 3D) com abas e slots por local do corpo. */
(function(){
  var PELO=[{id:'lilas',nome:'Lilás',hex:0xb98cff,preco:0,f:''},{id:'rosa',nome:'Rosa',hex:0xf2a9c4,preco:20,f:'hue-rotate(55deg) saturate(1.05)'},{id:'branco',nome:'Branco',hex:0xf6f2ea,preco:20,f:'saturate(.12) brightness(1.28)'},{id:'cinza',nome:'Cinza',hex:0xb4b9c2,preco:20,f:'saturate(.18)'},{id:'laranja',nome:'Laranja',hex:0xf7c184,preco:20,f:'hue-rotate(120deg) saturate(1.55)'},{id:'preto',nome:'Preto',hex:0x4a4258,preco:30,f:'saturate(.25) brightness(.75) contrast(2.6)'},{id:'dourado',nome:'Dourado',hex:0xe8c05a,preco:40,f:'hue-rotate(135deg) saturate(1.5)'}];
  var OPTS=[
   {id:'olho_roxo',aba:'olhos',slot:'eyes',nome:'Roxo',preco:0},{id:'olho_verde',aba:'olhos',slot:'eyes',nome:'Verde',preco:20},{id:'olho_azul',aba:'olhos',slot:'eyes',nome:'Azul',preco:20},{id:'olho_mel',aba:'olhos',slot:'eyes',nome:'Mel',preco:20},{id:'olho_rosa',aba:'olhos',slot:'eyes',nome:'Rosa',preco:30},
   {id:'laco_rosa',aba:'laco',slot:'neck',nome:'Rosa',preco:30},{id:'laco_vermelho',aba:'laco',slot:'neck',nome:'Vermelho',preco:40},{id:'laco_azul',aba:'laco',slot:'neck',nome:'Azul',preco:40},
   {id:'colar_ouro',aba:'colar',slot:'neck',nome:'Ouro',preco:50},{id:'colar_prata',aba:'colar',slot:'neck',nome:'Prata',preco:60},
   {id:'oculos_preto',aba:'oculos',slot:'face',nome:'Redondo',preco:60},{id:'oculos_coracao',aba:'oculos',slot:'face',nome:'Coração',preco:70},{id:'oculos_dourado',aba:'oculos',slot:'face',nome:'Dourado',preco:70},
   {id:'chapeu_cone',aba:'chapeu',slot:'head',nome:'Festa',preco:80},{id:'chapeu_cartola',aba:'chapeu',slot:'head',nome:'Cartola',preco:90},
   {id:'fone_azul',aba:'fone',slot:'head',nome:'Azul',preco:70},{id:'fone_rosa',aba:'fone',slot:'head',nome:'Rosa',preco:80},
   {id:'pulseira_roxa',aba:'pulseira',slot:'pawR',nome:'Roxa',preco:40},{id:'pulseira_dourada',aba:'pulseira',slot:'pawR',nome:'Dourada',preco:50},
   {id:'relogio_preto',aba:'relogio',slot:'pawL',nome:'Preto',preco:60},{id:'relogio_rosa',aba:'relogio',slot:'pawL',nome:'Rosa',preco:70}];
  var ABAS=[{id:'pelo',nome:'🎨 Pelo'},{id:'olhos',nome:'👁 Olhos'},{id:'laco',nome:'🎀 Laço'},{id:'colar',nome:'📿 Colar'},{id:'oculos',nome:'👓 Óculos'},{id:'chapeu',nome:'🎩 Chapéu'},{id:'fone',nome:'🎧 Fone'},{id:'pulseira',nome:'💜 Pulseira'},{id:'relogio',nome:'⌚ Relógio'}];
  var CATS={"base":"https://files.yestoki.com/toki/matters/openai_images/00277cf6601059229675129a1de4cd49.png","laco_rosa":"https://files.yestoki.com/toki/matters/openai_images/49b56b837e16502b823aec4129c26242.png","colar_ouro":"https://files.yestoki.com/toki/matters/openai_images/b12b6f71d224534983550dada255c35d.png","oculos_preto":"https://files.yestoki.com/toki/matters/openai_images/d059d5432b8f5124983e1d6cc122d35e.png","fone_azul":"https://files.yestoki.com/toki/matters/openai_images/dd5cece4a8b5579b96df1a240d5359eb.png","chapeu_cone":"https://files.yestoki.com/toki/matters/openai_images/2a9edfe4a3d55a6d902bb940c1d2830a.png","pulseira_roxa":"https://files.yestoki.com/toki/matters/openai_images/0027049397755699b844abae87ba9f1e.png","relogio_preto":"https://files.yestoki.com/toki/matters/openai_images/f63a5f69a5c65816b88712f74d155a2c.png","olho_roxo":"X:base","olho_verde":"https://files.yestoki.com/toki/matters/openai_images/7d6ef07660b4523da4d27752e7640937.png","olho_azul":"https://files.yestoki.com/toki/matters/openai_images/85253ac55dbe5cd8b9678134187acc91.png","olho_mel":"https://files.yestoki.com/toki/matters/openai_images/c1c587f98705528498c90e08e1046730.png","olho_rosa":"https://files.yestoki.com/toki/matters/openai_images/fe0b04548feb5faab9ee4b7197b17605.png","laco_vermelho":"https://files.yestoki.com/toki/matters/openai_images/ffdcd84f4c1a50e48ff0f9f18c51aea9.png","laco_azul":"https://files.yestoki.com/toki/matters/openai_images/4cf51913a9975dd0b4bc079dcec93c00.png","oculos_coracao":"https://files.yestoki.com/toki/matters/openai_images/206bd152105757a0b0078f0d02fc223a.png","oculos_dourado":"https://files.yestoki.com/toki/matters/openai_images/b54b88d55194533a86ed955730b491a3.png","chapeu_cartola":"https://files.yestoki.com/toki/matters/openai_images/b016e409db0c5a2cbbc80ca2567879c7.png","fone_rosa":"https://files.yestoki.com/toki/matters/openai_images/6ac82a6af64a5a1da954c9e255d37a84.png","colar_prata":"https://files.yestoki.com/toki/matters/openai_images/38194231373853759d22e3864821ad33.png","pulseira_dourada":"https://files.yestoki.com/toki/matters/openai_images/ab31fefac43a5ad88e78620f3baa798d.png","relogio_rosa":"https://files.yestoki.com/toki/matters/openai_images/5ba02d92aa9c54e6b8e918a586b4a14b.png"};
  var MASKS={eyes:'radial-gradient(ellipse 30% 13% at 51% 34%,#000 55%,rgba(0,0,0,0) 100%)',face:'linear-gradient(to bottom,rgba(0,0,0,0) 26%,#000 33%,#000 43%,rgba(0,0,0,0) 49%)',head:'linear-gradient(to bottom,#000 0%,#000 29%,rgba(0,0,0,0) 38%)',neck:'linear-gradient(to bottom,rgba(0,0,0,0) 44%,#000 50%,#000 62%,rgba(0,0,0,0) 70%)',pawL:'radial-gradient(ellipse 15% 12% at 40% 84%,#000 55%,rgba(0,0,0,0) 100%)',pawR:'radial-gradient(ellipse 15% 12% at 62% 87%,#000 55%,rgba(0,0,0,0) 100%)'};
  function perfil(){ try{ var ks=Object.keys(localStorage); for(var i=0;i<ks.length;i++){ if(ks[i].indexOf('hello-english-v1:')===0) return ks[i].slice(17); } }catch(e){} return 'kenia'; }
  function ck(){ return 'hello-english-cat-v1:'+perfil(); }
  function def(){ return {moedas:30,tem:{},eq:{},pelo:'lilas',dias:{},bonus:{}}; }
  function acha(l,id){ for(var i=0;i<l.length;i++) if(l[i].id===id) return l[i]; return null; }
  function carga(id){ var u=CATS[id]; if(!u||u.charAt(0)==='X') return CATS.base; return u; }
  function tem(p,id){ var it=acha(OPTS,id); if(it) return it.preco===0 || !!p.tem[id]; var pl=acha(PELO,id); if(pl) return pl.preco===0 || !!p.tem['p_'+id]; return true; }
  function load(){
    var p=def(); try{ p=Object.assign(def(),JSON.parse(localStorage.getItem(ck())||'{}')); }catch(e){}
    if(!p.eq || typeof p.eq!=='object') p.eq={};
    if(!acha(PELO,p.pelo)) p.pelo='lilas';
    if(p.look&&p.look!=='base'){ var lo=acha(OPTS,p.look); if(lo&&!p.eq[lo.slot]) p.eq[lo.slot]=lo.id; }
    for(var s in p.eq){ var o=p.eq[s]&&acha(OPTS,p.eq[s]); if(!o) delete p.eq[s]; }
    return p;
  }
  function save(p){ try{ localStorage.setItem(ck(),JSON.stringify(p)); }catch(e){} }
  function dkey(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  var btn=null, ov=null, msg='', prev=null, aba='pelo';
  function css(){
    if(document.getElementById('cat-css')) return;
    var st=document.createElement('style'); st.id='cat-css';
    st.textContent='#cat-btn{position:fixed;right:14px;bottom:78px;z-index:9000;border:0;border-radius:999px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.18);padding:8px 12px;font-size:20px;display:flex;align-items:center;gap:6px}#cat-btn b{font-size:14px;color:#8a6d1f}#cat-ov{position:fixed;inset:0;z-index:9998;background:#fbf8f3;overflow:auto;padding:16px 16px 40px;box-sizing:border-box}#cat-ov *{box-sizing:border-box}#cat-ov .ct-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:700;font-size:17px}#cat-ov .ct-x{border:0;background:#efe9df;border-radius:999px;padding:8px 14px;font-size:14px}#cat-ov .ct-msg{text-align:center;color:#c62828;min-height:18px;font-size:13px;margin:4px 0}#cat-ov .ct-bar{background:#fff8e6;border:1px solid #f0d9a8;border-radius:14px;padding:10px 12px;margin-bottom:10px;display:flex;align-items:center;gap:8px;font-size:14px}#cat-ov .ct-bar span{flex:1}#cat-ov .ct-stick{position:sticky;top:-16px;z-index:6;background:#fbf8f3;padding-top:2px}#cat-ov .ct-card{border-radius:20px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.12);position:relative;height:300px;background:#fff}#cat3d{position:absolute;inset:0;background:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent}#catstk{position:absolute;inset:0;animation:catbob 2.8s ease-in-out infinite}#catstk img{position:absolute;left:50%;top:50%;width:300px;height:300px;margin:-150px 0 0 -150px;object-fit:cover;display:block}#catfy{position:absolute;inset:0;pointer-events:none;overflow:hidden}#cat3d .cth{position:absolute;font-size:22px;opacity:0;animation:catu 1.2s ease-out forwards}#cat3d.pat #catstk{animation:catpat .55s ease}#cat-ov .ct-tabs{display:flex;gap:6px;overflow-x:auto;padding:10px 0 4px;-webkit-overflow-scrolling:touch}#cat-ov .ct-tab{flex:0 0 auto;border:0;border-radius:999px;padding:9px 14px;font-size:14px;font-weight:700;background:#efe9df;color:#5c5448}#cat-ov .ct-tab.on{background:#8b5cf6;color:#fff}#cat-ov .ct-note{font-size:12px;color:#8a7f6f;background:#fff;border-radius:12px;padding:8px 10px;margin-bottom:10px}#cat-ov .ct-swat{display:flex;gap:12px;flex-wrap:wrap}#cat-ov .ct-sw{width:62px;text-align:center;font-size:11px;color:#7a6f60}#cat-ov .ct-sw i{display:block;width:44px;height:44px;border-radius:50%;margin:0 auto 4px;border:3px solid #fff;box-shadow:0 0 0 1px #d9cfbe}#cat-ov .ct-sw.on i{box-shadow:0 0 0 3px #8b5cf6}#cat-ov .ct-gr{display:flex;flex-wrap:wrap;gap:10px}#cat-ov .ct-opt{width:calc(33.33% - 7px);background:#fff;border-radius:14px;padding:8px 6px;text-align:center;font-size:12px;color:#5c5448;border:2px solid transparent}#cat-ov .ct-opt.on{border-color:#8b5cf6;background:#f3edff}#cat-ov .ct-opt.pv{border-color:#f0b429;background:#fff8e6}#cat-ov .ct-opt img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;background:#fff;display:block;margin-bottom:4px}#cat-ov .ct-opt span{display:block;font-weight:700;font-size:12px}#cat-ov .ct-opt em{font-style:normal;font-size:11px;color:#8a7f6f}@keyframes catbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes catpat{0%{transform:rotate(0) scale(1)}25%{transform:rotate(-4deg) scale(1.03)}60%{transform:rotate(4deg) scale(1.03)}100%{transform:rotate(0) scale(1)}}@keyframes catu{0%{transform:translateY(0) scale(.5);opacity:0}15%{opacity:1}100%{transform:translateY(-78px) scale(1.25);opacity:0}}';
    document.head.appendChild(st);
  }
  function pintarBotao(){ if(btn) btn.innerHTML='🐱<b>'+load().moedas+'</b>'; }
  function efetivo(){
    var p=load(), eq={}; for(var k in p.eq) eq[k]=p.eq[k];
    var e={eq:eq,pelo:p.pelo};
    if(prev){ if(prev.tipo==='pelo') e.pelo=prev.id; else e.eq[prev.slot]=prev.id; }
    return {vis:e,p:p};
  }
  function camada(id,slot){ if(!id) return ''; var m=MASKS[slot]||''; return '<img src="'+carga(id)+'" alt="" style="-webkit-mask-image:'+m+';mask-image:'+m+'">'; }
  function pintarGato(e){
    var box=document.getElementById('cat3d'); if(!box) return;
    var pl=acha(PELO,e.pelo)||PELO[0], eq=e.eq||{}, vazio=true, s='';
    for(var k in eq){ if(eq[k]) vazio=false; }
    s='<img src="'+CATS.base+'" alt="gatinho">';
    if(eq.eyes&&eq.eyes!=='olho_roxo') s+=camada(eq.eyes,'eyes');
    s+=camada(eq.pawL,'pawL')+camada(eq.pawR,'pawR')+camada(eq.neck,'neck')+camada(eq.head,'head')+camada(eq.face,'face');
    var f=(vazio&&pl.f)?pl.f:'none';
    box.innerHTML='<div id="catstk" style="filter:'+f+'">'+s+'</div><div id="catfy"></div>';
    box.onclick=function(){ carinho(box); };
  }
  function carinho(st){
    var fy=st.querySelector('#catfy'); if(!fy) return;
    fy.innerHTML='';
    for(var i=0;i<5;i++){ var sp=document.createElement('span'); sp.className='cth'; sp.textContent=i%2?'💜':'❤️'; sp.style.left=(26+Math.random()*48)+'%'; sp.style.top=(40+Math.random()*18)+'%'; sp.style.animationDelay=(i*0.08)+'s'; fy.appendChild(sp); }
    st.classList.remove('pat'); void st.offsetWidth; st.classList.add('pat');
    try{ if(navigator.vibrate) navigator.vibrate(18); }catch(err){}
  }
  function abrir(){
    css(); var p=load(), ef=efetivo(), e=ef.vis;
    if(!ov){ ov=document.createElement('div'); ov.id='cat-ov'; document.body.appendChild(ov); ov.addEventListener('click', clique); }
    var sc=ov.scrollTop;
    var h='<div class="ct-top"><span>🐱 Meu gatinho</span><span>🪙 '+p.moedas+'</span></div>';
    if(prev){ var it=prev.tipo==='pelo'?acha(PELO,prev.id):acha(OPTS,prev.id); if(it) h+='<div class="ct-bar"><span>Pré-visualizando: <b>'+it.nome+'</b> · '+it.preco+' 🪙</span><button class="ct-x" data-cat="cancelar">Cancelar</button><button class="ct-x" data-cat="comprar" style="background:#8b5cf6;color:#fff">Comprar</button></div>'; }
    h+='<div class="ct-msg">'+msg+'</div>';
    h+='<div class="ct-stick"><div class="ct-card"><div id="cat3d"></div></div><div class="ct-tabs">'+ABAS.map(function(a){ return '<button class="ct-tab'+(aba===a.id?' on':'')+'" data-cat="aba:'+a.id+'">'+a.nome+'</button>'; }).join('')+'</div></div>';
    h+='<div class="ct-pane">';
    if(aba==='pelo'){
      h+='<div class="ct-note">A cor do pelo vale para o gatinho sem acessório; ao escolher uma cor, os acessórios saem.</div>';
      h+='<div class="ct-swat">'+PELO.map(function(it){ var dono=tem(p,'p_'+it.id); return '<div class="ct-sw'+(p.pelo===it.id?' on':'')+'" data-cat="pelo:'+it.id+'"><i style="background:#'+('000000'+it.hex.toString(16)).slice(-6)+'"></i>'+it.nome+(dono?'':'<br>'+it.preco+' 🪙')+'</div>'; }).join('')+'</div>';
    } else {
      h+='<div class="ct-note">Em cada parte do corpo vai um item só: itens de partes diferentes aparecem juntos.</div>';
      h+='<div class="ct-gr">'+OPTS.filter(function(o){ return o.aba===aba; }).map(function(o){
        var dono=tem(p,o.id), atu=(p.eq[o.slot]===o.id), vis=(prev&&prev.tipo!=='pelo'&&prev.id===o.id);
        var tag=atu?'Usando ✓':(vis?'Prévia':(dono?'Usar':o.preco+' 🪙'));
        return '<div class="ct-opt'+(atu?' on':'')+(vis&&!atu?' pv':'')+'" data-cat="'+(dono?'opt:':'ver:')+o.id+'"><img src="'+carga(o.id)+'" loading="lazy" alt=""><span>'+o.nome+'</span><em>'+tag+'</em></div>';
      }).join('')+'</div>';
    }
    h+='</div>';
    h+='<div style="text-align:center;margin:12px 0"><button class="ct-x" data-cat="fechar">Fechar</button></div>';
    ov.innerHTML=h; ov.style.display='block'; document.body.style.overflow='hidden';
    pintarGato(e);
    ov.scrollTop=sc;
  }
  function fechar(){ if(ov) ov.style.display='none'; document.body.style.overflow=''; prev=null; pintarBotao(); }
  function clique(ev){
    var t=ev.target; if(!t||!t.closest) return;
    var b=t.closest('[data-cat]'); if(!b) return;
    var a=b.getAttribute('data-cat'), p=load(); msg='';
    if(a==='fechar'){ fechar(); return; }
    if(a==='cancelar'){ prev=null; abrir(); return; }
    if(a.indexOf('aba:')===0){ aba=a.slice(4); prev=null; abrir(); return; }
    if(a==='comprar'){
      if(prev){
        var it=prev.tipo==='pelo'?acha(PELO,prev.id):acha(OPTS,prev.id);
        if(it && p.moedas>=it.preco){
          p.moedas-=it.preco;
          if(prev.tipo==='pelo'){ p.tem['p_'+prev.id]=1; p.pelo=prev.id; p.eq={}; } else { p.tem[prev.id]=1; p.eq[prev.slot]=prev.id; }
          save(p); msg='Comprado!'; prev=null; pintarBotao();
        } else if(it) msg='Faltam '+(it.preco-p.moedas)+' 🪙';
      }
      abrir(); return;
    }
    var k=a.split(':')[0], id=a.split(':')[1];
    if(k==='pelo'){
      if(tem(p,'p_'+id)){ p.pelo=id; p.eq={}; save(p); prev=null; }
      else { prev={tipo:'pelo',id:id}; p.eq={}; }
      abrir(); return;
    }
    var o=acha(OPTS,id); if(!o) return;
    if(k==='opt'){
      if(tem(p,id)){ if(p.eq[o.slot]===id) delete p.eq[o.slot]; else p.eq[o.slot]=id; save(p); prev=null; }
      else prev={tipo:'opt',slot:o.slot,id:id};
      abrir(); return;
    }
    if(k==='ver'){ prev={tipo:'opt',slot:o.slot,id:id}; abrir(); return; }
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
