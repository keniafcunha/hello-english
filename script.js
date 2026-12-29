/* script.js — motor do protótipo Hello, English.
   Organização: estado (localStorage) -> telas -> sessão de exercícios. */

(function () {
  'use strict';

  var CHAVE = 'hello-english-v1';
  var CURSO = window.CURSO;

  var estado = carregar();
  var tela = 'hoje';     // hoje | trilha | progresso | previa | sessao | resultado
  var sessao = null;
  var previa = null;
  var resultado = null;

  /* ---------- estado ---------- */

  function estadoPadrao() {
    return { xp: 0, ofensiva: 0, ultimoDia: null, feitas: {}, erros: [], historico: {} };
  }

  function carregar() {
    try {
      var bruto = JSON.parse(localStorage.getItem(CHAVE) || 'null');
      if (bruto && typeof bruto === 'object') return Object.assign(estadoPadrao(), bruto);
    } catch (e) {}
    return estadoPadrao();
  }

  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) {}
  }

  /* ---------- utilitários ---------- */

  function iso(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function hoje() { return iso(new Date()); }
  function ontem() { var d = new Date(); d.setDate(d.getDate() - 1); return iso(d); }

  function normalizar(t) {
    return String(t || '')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[.,!?;:'\u2018\u2019\u201c\u201d()\-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escaparHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\u0022/g, '&quot;');
  }

  /* ---------- curso ---------- */

  function todasLicoes() {
    var lista = [];
    CURSO.unidades.forEach(function (u) {
      u.licoes.forEach(function (l) {
        lista.push(Object.assign({}, l, { unidade: u, indice: lista.length }));
      });
    });
    return lista;
  }

  function acharLicao(id) {
    var lista = todasLicoes();
    for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i];
    return null;
  }

  function feita(id) { return !!(estado.feitas && estado.feitas[id]); }

  function liberada(l) {
    if (l.indice === 0) return true;
    return feita(todasLicoes()[l.indice - 1].id);
  }

  function itemDe(lid, idx) {
    var l = acharLicao(lid);
    return l && l.itens[idx] ? l.itens[idx] : null;
  }

  /* ---------- ofensiva ---------- */

  function ofensivaAtual() {
    if (!estado.ultimoDia) return 0;
    return (estado.ultimoDia === hoje() || estado.ultimoDia === ontem()) ? estado.ofensiva : 0;
  }

  function marcarDia() {
    var h = hoje();
    if (estado.ultimoDia === h) return;
    estado.ofensiva = (estado.ultimoDia === ontem()) ? (estado.ofensiva || 0) + 1 : 1;
    estado.ultimoDia = h;
  }

  /* ---------- erros (revisão) ---------- */

  function temErro(lid, idx) {
    return estado.erros.some(function (e) { return e.lid === lid && e.idx === idx; });
  }
  function marcarErro(lid, idx) { if (!temErro(lid, idx)) estado.erros.push({ lid: lid, idx: idx }); }
  function limparErro(lid, idx) {
    estado.erros = estado.erros.filter(function (e) { return !(e.lid === lid && e.idx === idx); });
  }

  /* ---------- fala ---------- */

  function falar(texto) {
    try {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(texto);
      u.lang = 'en-US';
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ---------- sessões ---------- */

  function novaSessao(tipo, nome, itens) {
    return { tipo: tipo, nome: nome, itens: itens, pos: 0, acertos: 0, respondido: false, certo: false, digitado: null, respostaDada: null };
  }

  function abrirPrevia(l) {
    previa = l; sessao = null; tela = 'previa'; montar();
  }

  function iniciarLicao(l) {
    previa = null;
    var itens = l.itens.map(function (item, i) { return { item: item, lid: l.id, idx: i }; });
    sessao = novaSessao('licao', l.nome, itens);
    sessao.lid = l.id;
    tela = 'sessao';
    montar();
  }

  function iniciarRevisao() {
    var itens = estado.erros
      .map(function (e) { return { item: itemDe(e.lid, e.idx), lid: e.lid, idx: e.idx }; })
      .filter(function (x) { return !!x.item; });
    if (!itens.length) { tela = 'hoje'; montar(); return; }
    sessao = novaSessao('revisao', 'Revisão', itens);
    tela = 'sessao';
    montar();
  }

  function responderOpcao(i) {
    if (!sessao || sessao.respondido) return;
    var it = sessao.itens[sessao.pos].item;
    var escolhida = it.opcoes[i];
    if (escolhida === undefined) return;
    sessao.respostaDada = escolhida;
    concluirResposta(escolhida === it.resposta);
  }

  function verificarDigitado() {
    if (!sessao || sessao.respondido) return;
    var campo = document.getElementById('resposta');
    if (!campo) return;
    var valor = campo.value;
    if (!valor.trim()) { campo.focus(); return; }
    sessao.digitado = valor;
    var it = sessao.itens[sessao.pos].item;
    var certo = it.aceitas.some(function (a) { return normalizar(a) === normalizar(valor); });
    concluirResposta(certo);
  }

  function concluirResposta(certo) {
    var atual = sessao.itens[sessao.pos];
    sessao.respondido = true;
    sessao.certo = certo;
    if (certo) {
      sessao.acertos++;
      if (sessao.tipo === 'revisao') limparErro(atual.lid, atual.idx);
    } else {
      marcarErro(atual.lid, atual.idx);
    }
    montar();
  }

  function prosseguir() {
    if (!sessao || !sessao.respondido) return;
    if (sessao.pos + 1 < sessao.itens.length) {
      sessao.pos++;
      sessao.respondido = false;
      sessao.certo = false;
      sessao.digitado = null;
      sessao.respostaDada = null;
      montar();
    } else {
      concluirSessao();
    }
  }

  function concluirSessao() {
    var s = sessao;
    var total = s.itens.length;
    var acertos = s.acertos;
    var xp = acertos * 10;
    estado.xp = (estado.xp || 0) + xp;

    var aprovada = true;
    if (s.tipo === 'licao') {
      aprovada = total > 0 && (acertos / total) >= 0.6;
      if (aprovada) estado.feitas[s.lid] = { em: new Date().toISOString(), acertos: acertos, total: total };
    }
    if (acertos > 0) marcarDia();

    resultado = { tipo: s.tipo, lid: s.lid, nome: s.nome, acertos: acertos, total: total, xp: xp, aprovada: aprovada };
    sessao = null;
    tela = 'resultado';
    montar();
  }

  /* ---------- telas ---------- */

  function opcoesHtml(it) {
    var html = `<div class='opcoes'>`;
    it.opcoes.forEach(function (op, i) {
      var classe = 'opcao';
      if (sessao.respondido) {
        if (op === it.resposta) classe += ' certa';
        else if (sessao.respostaDada === op) classe += ' errada';
        else classe += ' apagada';
      }
      html += `<button class='${classe}' data-op='${i}'${sessao.respondido ? ' disabled' : ''}>${escaparHtml(op)}</button>`;
    });
    return html + '</div>';
  }

  function htmlSessao() {
    var atual = sessao.itens[sessao.pos];
    var it = atual.item;
    var total = sessao.itens.length;
    var pct = Math.round((sessao.pos / total) * 100);
    var corpo = '';

    if (it.tipo === 'escolha') {
      corpo = `<p class='prompt'>${escaparHtml(it.pergunta)}</p>` + opcoesHtml(it);
    } else if (it.tipo === 'completar') {
      corpo = `<p class='frase'>${escaparHtml(it.frase).replace('___', `<span class='lacuna'>___</span>`)}</p>` +
        (it.traducao ? `<p class='traducao'>${escaparHtml(it.traducao)}</p>` : '') +
        opcoesHtml(it);
    } else if (it.tipo === 'ouvir') {
      corpo = `<button class='btn-ouvir' data-acao='ouvir'>🔊 Ouvir</button>` +
        `<p class='prompt'>${escaparHtml(it.pergunta || 'O que você ouviu?')}</p>` +
        opcoesHtml(it);
    } else if (it.tipo === 'digitar') {
      corpo = `<p class='prompt'>${escaparHtml(it.pergunta || 'Traduza para o inglês')}</p>` +
        `<p class='frase'>${escaparHtml(it.fonte)}</p>` +
        `<input id='resposta' class='entrada' type='text' placeholder='Digite em inglês...' autocomplete='off' autocapitalize='off' autocorrect='off' spellcheck='false'` +
        (sessao.digitado ? ` value='${escaparHtml(sessao.digitado)}'` : '') +
        (sessao.respondido ? ' disabled' : '') + '>' +
        (sessao.respondido ? '' : `<button class='btn btn-principal' data-acao='verificar'>Verificar</button>`);
    }

    var retorno = '';
    if (sessao.respondido) {
      var extra = '';
      if (!sessao.certo) extra += `<p class='fb-resp'>Resposta: <b>${escaparHtml(it.resposta)}</b></p>`;
      if (it.explicacao) extra += `<p class='fb-exp'>${escaparHtml(it.explicacao)}</p>`;
      if (it.tipo === 'ouvir') extra += `<p class='ouviu'>Você ouviu: “${escaparHtml(it.audio)}”</p>`;
      retorno = `<div class='feedback ${sessao.certo ? 'ok' : 'erro'}'>` +
        `<p class='fb-titulo'>${sessao.certo ? '✅ Muito bem!' : '❌ Não foi dessa vez'}</p>` +
        extra +
        `<button class='btn btn-principal' data-acao='continuar'>${sessao.pos + 1 < total ? 'Continuar' : 'Terminar'}</button>` +
        '</div>';
    }

    return `<div class='sessao-topo'>` +
      `<button class='fechar' data-acao='sair' aria-label='Sair'>✕</button>` +
      `<div class='barra'><i style='width:${pct}%'></i></div>` +
      `<span class='sessao-nome'>${escaparHtml(sessao.nome)}</span>` +
      '</div>' + corpo + retorno;
  }

  function htmlHoje() {
    var h = new Date().getHours();
    var saud = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
    var ls = todasLicoes();
    var feitas = ls.filter(function (l) { return feita(l.id); }).length;
    var pct = Math.round((feitas / ls.length) * 100);
    var prox = ls.find(function (l) { return !feita(l.id); });
    var nErros = estado.erros.length;
    var dias = ofensivaAtual();

    return `<header class='topo'>
      <div class='marca'><span class='logo'>👋</span> Hello, English</div>
    </header>
    <section class='saudacao'>
      <h1>${saud}, Kênia!</h1>
      <p class='sub'>${prox ? 'Sua próxima lição está pronta.' : 'Você concluiu todas as lições disponíveis! 🎉'}</p>
    </section>
    <section class='chips'>
      <div class='chip'><span>🔥</span><b>${dias}</b><small>ofensiva</small></div>
      <div class='chip'><span>⭐</span><b>${estado.xp || 0}</b><small>XP</small></div>
      <div class='chip'><span>📚</span><b>${feitas}/${ls.length}</b><small>lições</small></div>
    </section>
    <section class='card'>
      <h2>Tarefa de hoje</h2>
      <ul class='lista-tarefa'>
        ${nErros > 0 ? `<li><span>🔄</span><div><b>Revisão</b><small>${nErros} ${nErros === 1 ? 'item para reforçar' : 'itens para reforçar'}</small></div></li>` : ''}
        ${prox ? `<li><span>${prox.icone}</span><div><b>Lição ${prox.indice + 1} · ${escaparHtml(prox.nome)}</b><small>${escaparHtml(prox.unidade.nome)} · ${prox.itens.length} exercícios</small></div></li>` : ''}
        ${!prox && nErros === 0 ? `<li><span>✅</span><div><b>Tudo em dia!</b><small>Volte amanhã para revisar</small></div></li>` : ''}
      </ul>
      ${prox ? `<button class='btn btn-principal' data-acao='comecar'>${feitas === 0 ? 'Começar a primeira lição' : 'Continuar a lição'}</button>` : ''}
      ${nErros > 0 ? `<button class='btn btn-sec' data-acao='revisar'>Revisar erros</button>` : ''}
    </section>
    <section class='card'>
      <div class='linha'><b>Progresso no curso</b><span>${pct}%</span></div>
      <div class='barra'><i style='width:${pct}%'></i></div>
    </section>`;
  }

  function htmlTrilha() {
    var ls = todasLicoes();
    var unidades = CURSO.unidades.map(function (u) {
      var licoesU = ls.filter(function (l) { return l.unidade.id === u.id; });
      return `<section class='unidade'>
        <h2>${u.icone} ${escaparHtml(u.nome)}</h2>
        <p class='sub'>${escaparHtml(u.descricao)}</p>
        <div class='licoes'>
          ${licoesU.map(function (l) {
            var ok = feita(l.id);
            var lib = liberada(l);
            return `<button class='licao ${ok ? 'ok' : ''} ${lib ? '' : 'bloq'}' ${lib ? `data-licao='${l.id}'` : 'disabled'}>
              <span class='licao-icone'>${ok ? '✅' : lib ? l.icone : '🔒'}</span>
              <span class='licao-texto'><b>${l.indice + 1}. ${escaparHtml(l.nome)}</b><small>${escaparHtml(l.objetivo)}</small></span>
            </button>`;
          }).join('')}
        </div>
      </section>`;
    }).join('');

    return `<header class='topo'><div class='marca'><span class='logo'>🗺️</span> Trilha</div></header>${unidades}`;
  }

  function htmlProgresso() {
    var ls = todasLicoes();
    var feitas = ls.filter(function (l) { return feita(l.id); }).length;
    var pct = Math.round((feitas / ls.length) * 100);
    var dias = ofensivaAtual();
    var nErros = estado.erros.length;
    return `<header class='topo'><div class='marca'><span class='logo'>📊</span> Progresso</div></header>
    <section class='chips'>
      <div class='chip'><span>🔥</span><b>${dias}</b><small>ofensiva</small></div>
      <div class='chip'><span>⭐</span><b>${estado.xp || 0}</b><small>XP</small></div>
      <div class='chip'><span>📚</span><b>${feitas}/${ls.length}</b><small>lições</small></div>
    </section>
    <section class='card'>
      <div class='linha'><b>Curso concluído</b><span>${pct}%</span></div>
      <div class='barra'><i style='width:${pct}%'></i></div>
    </section>
    <section class='card'>
      <h2>Revisão</h2>
      <p class='sub'>${nErros ? `Você tem ${nErros} ${nErros === 1 ? 'exercício para reforçar' : 'exercícios para reforçar'}.` : 'Nenhum erro pendente. Mandou bem!'}</p>
      ${nErros ? `<button class='btn btn-principal' data-acao='revisar-erros'>Revisar erros</button>` : ''}
    </section>
    <section class='card'>
      <button class='btn btn-sec' data-acao='zerar'>Zerar progresso</button>
    </section>`;
  }

  function htmlPrevia() {
    var l = previa;
    return `<div class='sessao-topo'>
      <button class='fechar' data-acao='sair' aria-label='Voltar'>✕</button>
    </div>
    <section class='previa'>
      <div class='previa-icone'>${l.icone}</div>
      <p class='previa-unidade'>${escaparHtml(l.unidade.nome)} · Lição ${l.indice + 1}</p>
      <h1>${escaparHtml(l.nome)}</h1>
      <p class='sub'>${escaparHtml(l.objetivo)}</p>
      <div class='card dica'>
        <h2>💡 Dica de gramática</h2>
        <p>${escaparHtml(l.dica)}</p>
      </div>
      <p class='sub'>${l.itens.length} exercícios</p>
      <button class='btn btn-principal' data-acao='iniciar-previa'>Começar</button>
    </section>`;
  }

  function htmlResultado() {
    var r = resultado;
    var pct = r.total ? Math.round((r.acertos / r.total) * 100) : 0;
    var perfeito = r.total > 0 && r.acertos === r.total;
    var titulo;
    if (r.tipo === 'revisao') titulo = 'Revisão concluída!';
    else if (r.aprovada) titulo = perfeito ? 'Perfeito! 🏆' : 'Lição concluída! 🎉';
    else titulo = 'Quase lá! 💪';

    var botoes;
    if (r.tipo === 'licao' && !r.aprovada) {
      botoes = `<button class='btn btn-principal' data-acao='refazer'>Tentar de novo</button>
                <button class='btn btn-sec' data-acao='voltar'>Voltar ao início</button>`;
    } else if (r.tipo === 'licao') {
      var prox = todasLicoes().find(function (l) { return !feita(l.id); });
      botoes = (prox ? `<button class='btn btn-principal' data-acao='proxima'>Próxima lição</button>` : '') +
        `<button class='btn btn-sec' data-acao='voltar'>Voltar ao início</button>`;
    } else {
      botoes = `<button class='btn btn-principal' data-acao='voltar'>Voltar ao início</button>`;
    }

    return `<section class='resultado'>
      <div class='resultado-icone'>${r.aprovada ? '🎉' : '💪'}</div>
      <h1>${titulo}</h1>
      <p class='sub'>${escaparHtml(r.nome)}</p>
      <div class='resultado-numeros'>
        <div><b>${r.acertos}/${r.total}</b><small>acertos</small></div>
        <div><b>+${r.xp}</b><small>XP</small></div>
        <div><b>${pct}%</b><small>aproveitamento</small></div>
      </div>
      ${r.tipo === 'licao' && !r.aprovada ? `<p class='sub'>São necessários 60% de acertos para concluir a lição. Os erros já foram para a revisão.</p>` : ''}
      <div class='resultado-botoes'>${botoes}</div>
    </section>`;
  }

  function htmlNav() {
    var itens = [
      { id: 'hoje', icone: '🏠', nome: 'Hoje' },
      { id: 'trilha', icone: '🗺️', nome: 'Trilha' },
      { id: 'progresso', icone: '📊', nome: 'Progresso' }
    ];
    return `<nav class='nav'>` + itens.map(function (i) {
      return `<button class='${tela === i.id ? 'ativo' : ''}' data-tab='${i.id}'><span>${i.icone}</span>${i.nome}</button>`;
    }).join('') + '</nav>';
  }

  function htmlTela() {
    if (tela === 'trilha') return htmlTrilha();
    if (tela === 'progresso') return htmlProgresso();
    return htmlHoje();
  }

  function montar() {
    var app = document.getElementById('app');
    var html;
    if (tela === 'sessao' && sessao) html = htmlSessao();
    else if (tela === 'previa' && previa) html = htmlPrevia();
    else if (tela === 'resultado' && resultado) html = htmlResultado();
    else html = htmlTela() + htmlNav();
    app.innerHTML = html;
    window.scrollTo(0, 0);
    salvar();
    var campo = document.getElementById('resposta');
    if (campo && !campo.disabled) campo.focus();
  }

  /* ---------- ações ---------- */

  function executarAcao(acao) {
    if (acao === 'comecar') {
      var prox = todasLicoes().find(function (l) { return !feita(l.id); });
      if (prox) abrirPrevia(prox);
    } else if (acao === 'revisar' || acao === 'revisar-erros') {
      iniciarRevisao();
    } else if (acao === 'ouvir') {
      var it = sessao && sessao.itens[sessao.pos].item;
      if (it && it.audio) falar(it.audio);
    } else if (acao === 'verificar') {
      verificarDigitado();
    } else if (acao === 'continuar') {
      prosseguir();
    } else if (acao === 'sair') {
      sessao = null; previa = null; resultado = null; tela = 'hoje'; montar();
    } else if (acao === 'iniciar-previa') {
      if (previa) iniciarLicao(previa);
    } else if (acao === 'refazer') {
      var l = resultado && resultado.lid ? acharLicao(resultado.lid) : null;
      if (l) iniciarLicao(l);
    } else if (acao === 'proxima') {
      var p2 = todasLicoes().find(function (l) { return !feita(l.id); });
      if (p2) abrirPrevia(p2); else { resultado = null; tela = 'hoje'; montar(); }
    } else if (acao === 'voltar') {
      resultado = null; tela = 'hoje'; montar();
    } else if (acao === 'zerar') {
      if (window.confirm('Zerar todo o progresso do protótipo?')) {
        estado = estadoPadrao();
        sessao = null; previa = null; resultado = null; tela = 'hoje';
        montar();
      }
    }
  }

  /* ---------- eventos ---------- */

  document.addEventListener('click', function (e) {
    var alvo = e.target && e.target.closest ? e.target.closest('[data-tab],[data-licao],[data-acao],[data-op]') : null;
    if (!alvo) return;

    if (alvo.dataset.tab) {
      tela = alvo.dataset.tab; sessao = null; previa = null; resultado = null; montar(); return;
    }
    if (alvo.dataset.licao) {
      var l = acharLicao(alvo.dataset.licao);
      if (l && liberada(l)) abrirPrevia(l);
      return;
    }
    if (alvo.dataset.acao) { executarAcao(alvo.dataset.acao); return; }
    if (alvo.dataset.op !== undefined) { responderOpcao(Number(alvo.dataset.op)); return; }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var ativo = document.activeElement;
    if (ativo && ativo.tagName === 'BUTTON') return;
    if (sessao && !sessao.respondido && document.getElementById('resposta')) { e.preventDefault(); verificarDigitado(); }
    else if (sessao && sessao.respondido) { e.preventDefault(); prosseguir(); }
  });

  /* ---------- início ---------- */

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('service-worker.js').catch(function () {});
    });
  }

  montar();
})();
