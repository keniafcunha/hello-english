/* js/patch-plan.js — o Plano de hoje abre o conteúdo de cada item. */
(function(){
  document.addEventListener('click', function(e){
    var it = e.target && e.target.closest ? e.target.closest('.routine-item') : null;
    if(!it) return;
    var box = it.querySelector('input[data-routine]');
    if(!box) return;
    e.preventDefault(); e.stopPropagation();
    var i = Number(box.dataset.routine);
    var open = document.querySelector('button[data-open]');
    function go(sel){ var b = document.querySelector(sel); if(b) b.click(); return b; }
    if(i === 0){ go('[data-screen="progress"]'); setTimeout(function(){ go('[data-review]'); }, 250); return; }
    if(i === 1){ if(open) open.click(); return; }
    if(i === 2){ if(open){ open.click(); setTimeout(function(){ go('[data-start]'); }, 250); } return; }
    go('[data-screen="talk"]');
  }, true);
})();
