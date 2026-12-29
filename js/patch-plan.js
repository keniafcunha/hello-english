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
/* Gatinho 3D (mascote lilás) com cores, acessórios, cenários e pré-visualização. */
(function(){
  var CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  var PELO=[{id:'lilas',nome:'Lilás',hex:0xb98cff,preco:0},{id:'rosa',nome:'Rosa',hex:0xf2a9c4,preco:20},{id:'branco',nome:'Branco',hex:0xf6f2ea,preco:20},{id:'cinza',nome:'Cinza',hex:0xb4b9c2,preco:20},{id:'laranja',nome:'Laranja',hex:0xf7c184,preco:20},{id:'preto',nome:'Preto',hex:0x4a4258,preco:30},{id:'dourado',nome:'Dourado',hex:0xe8c05a,preco:40}];
  var OLHO=[{id:'roxo',nome:'Roxo',hex:0x6d3fd1,preco:0},{id:'verde',nome:'Verde',hex:0x3fa35c,preco:20},{id:'azul',nome:'Azul',hex:0x3f8fd6,preco:20},{id:'mel',nome:'Mel',hex:0xd9a441,preco:20},{id:'rosa',nome:'Rosa',hex:0xe0609a,preco:30}];
  var ACESS=[{id:'laco',nome:'Laço',preco:30},{id:'pulseira',nome:'Pulseira',preco:40},{id:'colar',nome:'Colar',preco:50},{id:'relogio',nome:'Relógio',preco:60},{id:'oculos',nome:'Óculos',preco:60},{id:'fone',nome:'Fone de ouvido',preco:70},{id:'chapeu',nome:'Chapéu',preco:80}];
  var CENA=[
    {id:'quarto',nome:'Quarto',preco:0,svg:'<svg viewBox="0 0 300 300" preserveAspectRatio="none" style="width:100%;height:100%"><rect width="300" height="300" fill="#f6e9d8"/><rect y="212" width="300" height="88" fill="#dcb894"/><rect x="186" y="36" width="88" height="92" rx="6" fill="#bfe6ff" stroke="#fff" stroke-width="7"/><line x1="230" y1="36" x2="230" y2="128" stroke="#fff" stroke-width="5"/><line x1="186" y1="82" x2="274" y2="82" stroke="#fff" stroke-width="5"/><ellipse cx="150" cy="256" rx="126" ry="30" fill="#ecd0ad"/><rect x="14" y="150" width="58" height="62" rx="6" fill="#c9a37e"/><rect x="20" y="156" width="46" height="18" rx="3" fill="#b08a63"/></svg>'},
    {id:'parque',nome:'Parque',preco:0,svg:'<svg viewBox="0 0 300 300" preserveAspectRatio="none" style="width:100%;height:100%"><rect width="300" height="300" fill="#cdeeff"/><circle cx="248" cy="48" r="24" fill="#ffe066"/><ellipse cx="70" cy="212" rx="150" ry="60" fill="#8fd18a"/><rect y="228" width="300" height="72" fill="#79c377"/><rect x="60" y="140" width="16" height="90" fill="#8b5e3c"/><circle cx="68" cy="132" r="40" fill="#4fae62"/><circle cx="40" cy="150" r="24" fill="#5fbd70"/><circle cx="98" cy="150" r="26" fill="#5fbd70"/></svg>'},
    {id:'rua',nome:'Rua',preco:30,svg:'<svg viewBox="0 0 300 300" preserveAspectRatio="none" style="width:100%;height:100%"><rect width="300" height="300" fill="#bfe6ff"/><rect x="0" y="90" width="66" height="130" fill="#9fb4c7"/><rect x="70" y="60" width="58" height="160" fill="#b8c8d6"/><rect x="132" y="104" width="52" height="116" fill="#a6bacb"/><rect x="188" y="72" width="60" height="148" fill="#c2d0dc"/><rect x="252" y="110" width="50" height="110" fill="#a9bccd"/><g fill="#ffe9a8"><rect x="12" y="106" width="14" height="16"/><rect x="38" y="106" width="14" height="16"/><rect x="82" y="78" width="14" height="16"/><rect x="108" y="78" width="14" height="16"/><rect x="82" y="112" width="14" height="16"/><rect x="108" y="112" width="14" height="16"/><rect x="202" y="90" width="14" height="16"/><rect x="228" y="90" width="14" height="16"/><rect x="202" y="124" width="14" height="16"/></g><rect y="220" width="300" height="80" fill="#6f757d"/><rect y="220" width="300" height="8" fill="#8d949c"/><g fill="#fff"><rect x="20" y="256" width="40" height="8"/><rect x="110" y="256" width="40" height="8"/><rect x="200" y="256" width="40" height="8"/></g></svg>'},
    {id:'parque_div',nome:'Parque de diversões',preco:50,svg:'<svg viewBox="0 0 300 300" preserveAspectRatio="none" style="width:100%;height:100%"><defs><linearGradient id="pg" x2="0" y2="1"><stop stop-color="#5b3fb5"/><stop offset="1" stop-color="#ff9ecb"/></linearGradient></defs><rect width="300" height="300" fill="url(#pg)"/><circle cx="90" cy="96" r="56" fill="none" stroke="#ffe066" stroke-width="6"/><g stroke="#ffe066" stroke-width="3"><line x1="90" y1="40" x2="90" y2="152"/><line x1="34" y1="96" x2="146" y2="96"/><line x1="50" y1="56" x2="130" y2="136"/><line x1="130" y1="56" x2="50" y2="136"/></g><g fill="#ff6b9d"><circle cx="90" cy="40" r="7"/><circle cx="146" cy="96" r="7"/><circle cx="90" cy="152" r="7"/><circle cx="34" cy="96" r="7"/><circle cx="130" cy="56" r="7"/><circle cx="50" cy="56" r="7"/><circle cx="130" cy="136" r="7"/><circle cx="50" cy="136" r="7"/></g><path d="M196 236 Q238 120 280 236 Z" fill="#ff6b6b"/><path d="M206 236 L238 150 L270 236 Z" fill="#fff" opacity=".7"/><circle cx="238" cy="140" r="8" fill="#ffe066"/><rect y="236" width="300" height="64" fill="#4f7a4a"/></svg>'}
  ];
  function perfil(){ try{ var ks=Object.keys(localStorage); for(var i=0;i<ks.length;i++){ if(ks[i].indexOf('hello-english-v1:')===0) return ks[i].slice(17); } }catch(e){} return 'kenia'; }
  function ck(){ return 'hello-english-cat-v1:'+perfil(); }
  function def(){ return {moedas:30,tem:{},usa:{},dias:{},bonus:{},pelo:'lilas',olho:'roxo',cena:'quarto'}; }
  function load(){ var p=def(); try{ p=Object.assign(def(),JSON.parse(localStorage.getItem(ck())||'{}')); }catch(e){} if(!acha(PELO,p.pelo)) p.pelo='lilas'; if(!acha(OLHO,p.olho)) p.olho='roxo'; if(!acha(CENA,p.cena)) p.cena='quarto'; if(!tem(p,CENA,p.cena)) p.cena='quarto'; return p; }
  function save(p){ try{ localStorage.setItem(ck(),JSON.stringify(p)); }catch(e){} }
  function dkey(){ var d=new Date(); return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function acha(l,id){ for(var i=0;i<l.length;i++) if(l[i].id===id) return l[i]; return null; }
  function tem(p,l,id){ var it=acha(l,id); return !!it && (it.preco===0 || !!p.tem[id]); }
  var btn=null, ov=null, msg='', prev=null;
  var T=null, scene=null, camera=null, renderer=null, grupo=null, raf=null, drag=null;
  function carregar(cb){ if(window.THREE) return cb(); var s=document.createElement('script'); s.src=CDN; s.onload=cb; s.onerror=function(){ msg='Sem internet para carregar o 3D.'; }; document.head.appendChild(s); }
  function mat(c,r){ return new T.MeshStandardMaterial({color:c,roughness:r===undefined?0.75:r,metalness:0.04}); }
  function mesh(g,geo,m,pos,rot,sc){ var o=new T.Mesh(geo,m); if(pos)o.position.set(pos[0],pos[1],pos[2]); if(rot)o.rotation.set(rot[0],rot[1],rot[2]); if(sc)o.scale.set(sc[0],sc[1],sc[2]); o.castShadow=true; g.add(o); return o; }
  function construir(e){
    var g=new T.Group();
    var itP=acha(PELO,e.pelo)||PELO[0], itO=acha(OLHO,e.olho)||OLHO[0];
    var mFur=mat(itP.hex,0.9), mBelly=mat(0xece0ff,0.9), mPink=mat(0xffb6d6,0.7), mEye=mat(itO.hex,0.12), mDark=mat(0x34205f,0.08), mWhite=mat(0xffffff,0.1), mLine=mat(0x5b2e91,0.6), mNose=mat(0xef8db9,0.35);
    var S=function(r){ return new T.SphereGeometry(r,26,18); };
    var pl=new T.Mesh(new T.CircleGeometry(1.15,40),new T.ShadowMaterial({opacity:.3})); pl.rotation.x=-Math.PI/2; pl.position.y=0.006; pl.receiveShadow=true; g.add(pl);
    mesh(g,S(.62),mFur,[0,.62,0],null,[1,1.02,.95]);
    mesh(g,S(.42),mBelly,[0,.58,.34],null,[1,1,.55]);
    var pts=[new T.Vector3(0,.5,-.55),new T.Vector3(.3,.7,-.85),new T.Vector3(.68,.95,-.8),new T.Vector3(.86,1.3,-.55)];
    mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts),24,.085,10,false),mFur);
    mesh(g,S(.1),mFur,[.86,1.3,-.55]);
    mesh(g,new T.CylinderGeometry(.15,.18,.42,16),mFur,[-.27,.28,.33]);
    mesh(g,new T.CylinderGeometry(.15,.18,.42,16),mFur,[.27,.28,.33]);
    mesh(g,S(.18),mFur,[-.27,.07,.42],null,[1,.75,1.15]);
    mesh(g,S(.18),mFur,[.27,.07,.42],null,[1,.75,1.15]);
    mesh(g,S(.26),mFur,[-.38,.4,-.18],null,[1,1,1.1]);
    mesh(g,S(.26),mFur,[.38,.4,-.18],null,[1,1,1.1]);
    mesh(g,S(.2),mFur,[-.36,.07,-.12],null,[1,.7,1.2]);
    mesh(g,S(.2),mFur,[.36,.07,-.12],null,[1,.7,1.2]);
    mesh(g,S(.78),mFur,[0,1.62,0],null,[1.04,.98,.96]);
    mesh(g,S(.30),mFur,[-.46,1.32,.42],null,[1,.85,.8]);
    mesh(g,S(.30),mFur,[.46,1.32,.42],null,[1,.85,.8]);
    mesh(g,S(.32),mFur,[-.48,2.36,0],[0,0,-.28],[1,1.5,.6]);
    mesh(g,S(.32),mFur,[.48,2.36,0],[0,0,.28],[1,1.5,.6]);
    mesh(g,S(.19),mPink,[-.46,2.34,.16],[0,0,-.28],[1,1.45,.5]);
    mesh(g,S(.19),mPink,[.46,2.34,.16],[0,0,.28],[1,1.45,.5]);
    [-1,1].forEach(function(s){
      mesh(g,S(.30),mWhite,[s*.34,1.70,.50],null,[1,1.28,.55]);
      mesh(g,S(.19),mEye,[s*.35,1.70,.66],null,[1,1.3,.42]);
      mesh(g,S(.095),mDark,[s*.35,1.68,.755],null,[1,1.2,.55]);
      mesh(g,S(.055),mWhite,[s*.28,1.86,.80]);
      mesh(g,S(.03),mWhite,[s*.40,1.62,.82]);
      mesh(g,new T.CylinderGeometry(.008,.008,.34,6),mLine,[s*.56,1.5,.5],[0,0,Math.PI/2+s*.2]);
      mesh(g,new T.CylinderGeometry(.008,.008,.34,6),mLine,[s*.56,1.38,.5],[0,0,Math.PI/2+s*.2]);
    });
    mesh(g,S(.075),mNose,[0,1.42,.775],null,[1.2,.9,1]);
    mesh(g,new T.TorusGeometry(.09,.018,6,14,Math.PI),mLine,[-.09,1.33,.74]);
    mesh(g,new T.TorusGeometry(.09,.018,6,14,Math.PI),mLine,[.09,1.33,.74]);
    var u=e.acess||{};
    if(u.laco){ var mL=mat(0xff6b9d,0.6); mesh(g,S(.13),mL,[-.15,1.13,.5],null,[1.4,.9,.4]); mesh(g,S(.13),mL,[.15,1.13,.5],null,[1.4,.9,.4]); mesh(g,S(.075),mL,[0,1.13,.54]); }
    if(u.pulseira){ mesh(g,new T.TorusGeometry(.19,.045,10,22),mat(0x9b59b6,0.5),[.27,.22,.33],[Math.PI/2,0,0]); }
    if(u.colar){ mesh(g,new T.TorusGeometry(.36,.035,8,26),mat(0xd4a017,0.35),[0,1.12,0],[Math.PI/2,0,0]); mesh(g,S(.08),mat(0xffd75e,0.3),[0,1.02,.42]); }
    if(u.relogio){ mesh(g,new T.TorusGeometry(.18,.045,10,22),mat(0x3b3b3b,0.5),[-.27,.26,.33],[Math.PI/2,0,0]); mesh(g,new T.CylinderGeometry(.12,.12,.05,20),mat(0xe6e6e6,0.4),[-.27,.26,.5],[Math.PI/2,0,0]); mesh(g,new T.CylinderGeometry(.095,.095,.06,20),mat(0x22303f,0.3),[-.27,.26,.505],[Math.PI/2,0,0]); }
    if(u.oculos){ var mG=mat(0x34205f,0.4); mesh(g,new T.TorusGeometry(.22,.032,8,22),mG,[-.33,1.68,.68]); mesh(g,new T.TorusGeometry(.22,.032,8,22),mG,[.33,1.68,.68]); mesh(g,new T.BoxGeometry(.16,.04,.04),mG,[0,1.72,.72]); }
    if(u.fone){ var mF=mat(0x2f6fd0,0.45); mesh(g,new T.TorusGeometry(.82,.06,10,30,Math.PI),mF,[0,1.62,0]); mesh(g,new T.CylinderGeometry(.18,.18,.15,18),mF,[-.82,1.54,0],[0,0,Math.PI/2]); mesh(g,new T.CylinderGeometry(.18,.18,.15,18),mF,[.82,1.54,0],[0,0,Math.PI/2]); }
    if(u.chapeu){ mesh(g,new T.ConeGeometry(.45,.5,24),mat(0x7c5cff,0.6),[0,2.5,0]); mesh(g,new T.TorusGeometry(.47,.06,10,26),mat(0x6a4be0,0.6),[0,2.26,0],[Math.PI/2,0,0]); mesh(g,S(.1),mat(0xffffff,0.6),[0,2.78,0]); }
    return g;
  }
  function limpar(g){ g.traverse(function(o){ if(o.geometry) o.geometry.dispose(); if(o.material) o.material.dispose(); }); }
  function anexar(){ var cv=document.getElementById('cat3d'); if(!cv||!renderer) return; if(renderer.domElement.parentNode!==cv) cv.appendChild(renderer.domElement); renderer.setSize(cv.clientWidth||300,300); }
  function iniciar3d(){
    T=window.THREE; var cv=document.getElementById('cat3d'); if(!cv||!T) return;
    var w=cv.clientWidth||300, h=300;
    renderer=new T.WebGLRenderer({antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFSoftShadowMap;
    renderer.setSize(w,h); anexar();
    scene=new T.Scene(); camera=new T.PerspectiveCamera(40,w/h,.1,50);
    camera.position.set(0,1.55,5.4); camera.lookAt(0,1.25,0);
    scene.add(new T.HemisphereLight(0xffffff,0xcdb9a0,.95));
    var d1=new T.DirectionalLight(0xffffff,.9); d1.position.set(3,5,4); d1.castShadow=true; d1.shadow.mapSize.set(1024,1024); d1.shadow.camera.left=-3; d1.shadow.camera.right=3; d1.shadow.camera.top=4; d1.shadow.camera.bottom=-1; scene.add(d1);
    var d2=new T.DirectionalLight(0xffffff,.35); d2.position.set(-4,2,-3); scene.add(d2);
    var el=renderer.domElement; el.style.touchAction='pan-y';
    el.addEventListener('pointerdown',function(e){ drag={x:e.clientX,r:grupo?grupo.rotation.y:0}; });
    el.addEventListener('pointermove',function(e){ if(drag&&grupo){ grupo.rotation.y=drag.r+(e.clientX-drag.x)*0.012; } });
    el.addEventListener('pointerup',function(){ drag=null; });
    el.addEventListener('pointercancel',function(){ drag=null; });
    if(!raf) (function loop(){ raf=requestAnimationFrame(loop); if(grupo){ if(!drag) grupo.rotation.y+=0.004; grupo.position.y=Math.sin(Date.now()*0.0022)*0.035; } if(renderer&&scene&&camera) renderer.render(scene,camera); })();
  }
  function modelo(e){ if(!scene||!T) return; if(grupo){ scene.remove(grupo); limpar(grupo); } grupo=construir(e); scene.add(grupo); }
  function efetivo(){
    var p=load(), e={pelo:p.pelo,olho:p.olho,cena:p.cena,acess:Object.assign({},p.usa)};
    if(prev){ if(prev.tipo==='pelo') e.pelo=prev.id; else if(prev.tipo==='olho') e.olho=prev.id; else if(prev.tipo==='cena') e.cena=prev.id; else e.acess[prev.id]=1; }
    return {vis:e,p:p};
  }
  function css(){
    if(document.getElementById('cat-css')) return;
    var st=document.createElement('style'); st.id='cat-css';
    st.textContent='#cat-btn{position:fixed;right:14px;bottom:78px;z-index:9000;border:0;border-radius:999px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.18);padding:8px 12px;font-size:20px;display:flex;align-items:center;gap:6px}#cat-btn b{font-size:14px;color:#8a6d1f}#cat-ov{position:fixed;inset:0;z-index:9998;background:#fbf8f3;overflow:auto;padding:16px 16px 40px;box-sizing:border-box}#cat-ov *{box-sizing:border-box}#cat-ov .ct-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:700;font-size:17px}#cat-ov .ct-x{border:0;background:#efe9df;border-radius:999px;padding:8px 14px;font-size:14px}#cat-ov .ct-card{border-radius:20px;padding:0;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.12);margin-bottom:12px;position:relative;height:300px}#cat-ov .ct-bg{position:absolute;inset:0}#cat3d{position:relative;width:100%;height:300px}#cat-ov .ct-sec{font-weight:700;font-size:15px;margin:14px 0 8px}#cat-ov .ct-swat{display:flex;gap:12px;flex-wrap:wrap}#cat-ov .ct-sw{width:62px;text-align:center;font-size:11px;color:#7a6f60}#cat-ov .ct-sw i{display:block;width:44px;height:44px;border-radius:50%;margin:0 auto 4px;border:3px solid #fff;box-shadow:0 0 0 1px #d9cfbe}#cat-ov .ct-sw.on i{box-shadow:0 0 0 3px #8b5cf6}#cat-ov .ct-cen{display:flex;gap:10px;flex-wrap:wrap}#cat-ov .ct-c{width:96px;font-size:11px;text-align:center;color:#7a6f60}#cat-ov .ct-c b{display:block;height:60px;border-radius:12px;overflow:hidden;border:2px solid #fff;box-shadow:0 0 0 1px #d9cfbe;margin-bottom:4px}#cat-ov .ct-c.on b{box-shadow:0 0 0 3px #8b5cf6}#cat-ov .ct-item{display:flex;align-items:center;gap:8px;background:#fff;border-radius:14px;padding:10px 12px;margin-bottom:8px}#cat-ov .ct-item span{flex:1;font-size:15px}#cat-ov .ct-item button{border:0;border-radius:999px;padding:8px 12px;font-size:13px;font-weight:700;background:#8b5cf6;color:#fff}#cat-ov .ct-item button.usando{background:#dfeee0;color:#2e7d32}#cat-ov .ct-item button.ver{background:#efe9df;color:#5c5448}#cat-ov .ct-item button.bloq{background:#eee;color:#999}#cat-ov .ct-bar{position:sticky;top:-16px;z-index:5;background:#fff8e6;border:1px solid #f0d9a8;border-radius:14px;padding:10px 12px;margin-bottom:10px;display:flex;align-items:center;gap:8px;font-size:14px}#cat-ov .ct-bar span{flex:1}#cat-ov .ct-msg{text-align:center;color:#c62828;min-height:18px;font-size:13px;margin:4px 0}';
    document.head.appendChild(st);
  }
  function pintarBotao(){ if(btn) btn.innerHTML='🐱<b>'+load().moedas+'</b>'; }
  function swatch(l,cur,tipo,p){
    return l.map(function(it){ var dono=tem(p,l,it.id); return '<div class="ct-sw'+(cur===it.id?' on':'')+'" data-cat="'+tipo+':'+it.id+'"><i style="background:#'+('000000'+it.hex.toString(16)).slice(-6)+'"></i>'+it.nome+(dono?'':'<br>'+it.preco+' 🪙')+'</div>'; }).join('');
  }
  function lista(pr){ return pr.tipo==='pelo'?PELO:pr.tipo==='olho'?OLHO:pr.tipo==='cena'?CENA:ACESS; }
  function abrir(){
    css(); var p=load(), ef=efetivo(), e=ef.vis;
    if(!ov){ ov=document.createElement('div'); ov.id='cat-ov'; document.body.appendChild(ov); ov.addEventListener('click', clique); }
    var h='<div class="ct-top"><span>🐱 Meu gatinho</span><span>🪙 '+p.moedas+'</span></div>';
    if(prev){ var it=acha(lista(prev),prev.id); if(it) h+='<div class="ct-bar"><span>Pré-visualizando: <b>'+it.nome+'</b> · '+it.preco+' 🪙</span><button class="ct-x" data-cat="cancelar">Cancelar</button><button class="ct-x" data-cat="comprar" style="background:#8b5cf6;color:#fff">Comprar</button></div>'; }
    h+='<div class="ct-msg">'+msg+'</div>';
    h+='<div class="ct-card"><div class="ct-bg" id="catbg">'+((acha(CENA,e.cena)||CENA[0]).svg)+'</div><div id="cat3d"></div></div>';
    h+='<div class="ct-sec">Cenário</div><div class="ct-cen">'+CENA.map(function(c){ var dono=tem(p,CENA,c.id); return '<div class="ct-c'+(e.cena===c.id?' on':'')+'" data-cat="cena:'+c.id+'"><b>'+c.svg+'</b>'+c.nome+(dono?'':' · '+c.preco+' 🪙')+'</div>'; }).join('')+'</div>';
    h+='<div class="ct-sec">Cor do pelo</div><div class="ct-swat">'+swatch(PELO,e.pelo,'pelo',p)+'</div>';
    h+='<div class="ct-sec">Cor do olho</div><div class="ct-swat">'+swatch(OLHO,e.olho,'olho',p)+'</div>';
    h+='<div class="ct-sec">Acessórios</div>';
    ACESS.forEach(function(it){
      var dono=tem(p,ACESS,it.id), usando=!!e.acess[it.id];
      var btns = dono ? (usando?'<button class="usando" data-cat="acess:'+it.id+'">Usando ✓</button>':'<button class="ver" data-cat="acess:'+it.id+'">Usar</button>')
        : (p.moedas>=it.preco? '<button class="ver" data-cat="ver:'+it.id+'">👁 Ver</button><button data-cat="ver:'+it.id+'">'+it.preco+' 🪙</button>' : '<button class="ver" data-cat="ver:'+it.id+'">👁 Ver</button><button class="bloq">Faltam '+(it.preco-p.moedas)+' 🪙</button>');
      h+='<div class="ct-item"><span>'+it.nome+'</span>'+btns+'</div>';
    });
    h+='<div style="text-align:center;margin:12px 0"><button class="ct-x" data-cat="fechar">Fechar</button></div>';
    ov.innerHTML=h; ov.style.display='block'; document.body.style.overflow='hidden';
    if(!T) carregar(function(){ iniciar3d(); modelo(e); }); else { if(!renderer) iniciar3d(); anexar(); modelo(e); }
  }
  function fechar(){ if(ov) ov.style.display='none'; document.body.style.overflow=''; prev=null; pintarBotao(); }
  function aplicar(pr,p){ if(pr.tipo==='pelo') p.pelo=pr.id; else if(pr.tipo==='olho') p.olho=pr.id; else if(pr.tipo==='cena') p.cena=pr.id; else p.usa[pr.id]=1; }
  function clique(ev){
    var t=ev.target; if(!t||!t.closest) return;
    var b=t.closest('[data-cat]'); if(!b) return;
    var a=b.getAttribute('data-cat'), p=load(); msg='';
    if(a==='fechar'){ fechar(); return; }
    if(a==='cancelar'){ prev=null; abrir(); return; }
    if(a==='comprar'){ if(prev){ var it=acha(lista(prev),prev.id); if(it && p.moedas>=it.preco){ p.moedas-=it.preco; p.tem[prev.id]=1; aplicar(prev,p); save(p); msg='Comprado!'; prev=null; pintarBotao(); } else if(it) msg='Faltam '+(it.preco-p.moedas)+' 🪙'; } abrir(); return; }
    var k=a.split(':')[0], id=a.split(':')[1];
    if(k==='pelo'||k==='olho'){ var Lp=k==='pelo'?PELO:OLHO; if(tem(p,Lp,id)){ if(k==='pelo') p.pelo=id; else p.olho=id; save(p); prev=null; } else prev={tipo:k,id:id}; abrir(); return; }
    if(k==='cena'){ if(tem(p,CENA,id)){ p.cena=id; save(p); prev=null; } else prev={tipo:'cena',id:id}; abrir(); return; }
    if(k==='acess'){ if(tem(p,ACESS,id)){ if(p.usa[id]) delete p.usa[id]; else p.usa[id]=1; save(p); prev=null; } else prev={tipo:'acess',id:id}; abrir(); return; }
    if(k==='ver'){ prev={tipo:'acess',id:id}; abrir(); return; }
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
