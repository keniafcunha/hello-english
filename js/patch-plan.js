/* js/patch-plan.js — o Plano de hoje marca o item e abre o conteúdo. */
(function(){
  function go(sel){ var b = document.querySelector(sel); if(b) b.click(); return b; }
  document.addEventListener('click', function(e){
    var it = e.target && e.target.closest ? e.target.closest('.routine-item') : null;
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
      go('[data-screen="talk"]');
    }, 60);
  }, true);
})();
