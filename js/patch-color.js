/* js/patch-color.js — pinta a caixa da resposta e o retorno de verde (acerto) ou vermelho (erro). */
(function(){
  var last = '';
  function btn(e){ return e.target && e.target.closest ? e.target.closest('button') : null; }
  document.addEventListener('click', function(e){
    var b = btn(e);
    if(b && b.dataset.check !== undefined){ var i = document.getElementById('answer'); last = i ? i.value : ''; }
  }, true);
  function paint(){
    var fb = document.querySelector('.answer-feedback');
    if(!fb || fb.dataset.painted) return;
    fb.dataset.painted = '1';
    var b = fb.querySelector('b'), ok = /✓/.test((b && b.textContent) || '');
    fb.classList.add(ok ? 'good' : 'bad');
    var inp = document.getElementById('answer');
    if(inp){
      inp.value = last;
      inp.classList.add(ok ? 'ok' : 'bad');
      inp.readOnly = true;
    }
    var chk = document.querySelector('button[data-check]');
    if(chk) chk.style.display = 'none';
  }
  function start(){
    var app = document.getElementById('app');
    if(!app){ setTimeout(start, 200); return; }
    new MutationObserver(function(){ paint(); }).observe(app, { childList: true, subtree: true });
    document.addEventListener('click', function(e){
      var b = btn(e);
      if(b && b.dataset.check !== undefined) setTimeout(paint, 0);
    });
  }
  start();
})();
