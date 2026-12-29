/* js/patch-audio.js — toca o áudio por arquivo (3 fontes) e só depois tenta a voz do sistema. */
(function(){
  function status(msg){ var el = document.getElementById('speech-status'); if(el) el.textContent = msg; }
  function synth(t){
    try{
      var s = window.speechSynthesis;
      if(!s){ status('Áudio indisponível neste navegador.'); return; }
      var u = new SpeechSynthesisUtterance(t);
      u.lang = 'en-US'; u.rate = 0.9;
      var vs = s.getVoices ? s.getVoices() : [];
      var v = vs.filter(function(x){ return /^en/i.test(x.lang); })[0];
      if(v){ u.voice = v; u.lang = v.lang; }
      u.onend = function(){ status('✓ Áudio finalizado. Toque novamente para ouvir.'); };
      u.onerror = function(e){ status('Não saiu som (' + (e && e.error || 'erro') + ').'); };
      if(s.speaking || s.pending) s.cancel();
      s.speak(u);
      status('▶ Voz do sistema…');
    }catch(err){ status('Erro: ' + err.message); }
  }
  function play(b, text){
    var t = String(text || '').trim();
    if(!t) return;
    var srcs = [
      'https://api.streamelements.com/kappa/v2/speech?voice=Brian&text=',
      'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=',
      'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q='
    ];
    var i = 0, done = false, au = window.__ta;
    if(!au){ au = window.__ta = new Audio(); au.preload = 'auto'; }
    function next(err){
      if(done) return;
      if(i >= srcs.length){ done = true; status('Nenhum arquivo tocou (' + (err || 'erro') + '). Tentando a voz do sistema…'); synth(t); return; }
      var n = i++;
      status('▶ Reproduzindo em inglês… (fonte ' + (n + 1) + ')');
      au.onended = function(){ done = true; status('✓ Áudio finalizado. Toque novamente para ouvir.'); };
      au.onerror = function(){ next('fonte ' + (n + 1)); };
      au.src = srcs[n] + encodeURIComponent(t);
      try{
        var p = au.play();
        if(p && p.catch) p.catch(function(ex){ next('fonte ' + (n + 1) + ': ' + (ex && ex.name || ex)); });
      }catch(e){ next('fonte ' + (n + 1)); }
    }
    next();
  }
  document.addEventListener('click', function(e){
    var b = e.target && e.target.closest ? e.target.closest('[data-say]') : null;
    if(!b) return;
    e.preventDefault(); e.stopPropagation();
    play(b, b.getAttribute('data-say'));
  }, true);
})();
