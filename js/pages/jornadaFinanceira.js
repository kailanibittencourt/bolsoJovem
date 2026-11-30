(function () {
  'use strict';

  const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
  const $$ = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)];

  try {
    const config = JSON.parse(localStorage.getItem('bolsojovem:config')) || {};
    document.documentElement.setAttribute(
      'data-tema',
      config.escuro ? 'escuro' : 'claro',
    );
  } catch (erro) {}

  const XP_POR_ETAPA = 50;
  const TOTAL_ETAPAS = 4;
  const RANKS = [
    { nome: 'Iniciante', xp: 0, recompensa: 'Medalha de boas-vindas' },
    { nome: 'Explorador', xp: 250, recompensa: 'Moldura de Avatar' },
    { nome: 'Organizador', xp: 500, recompensa: 'Emblema de Perfil' },
    {
      nome: 'Planejador',
      xp: 1000,
      recompensa: 'Tema Exclusivo para o painel',
    },
    { nome: 'Estrategista', xp: 1600, recompensa: 'Certificado Digital' },
    { nome: 'Mestre', xp: 2500, recompensa: 'Troféu Lendário' },
  ];

  const CHAVE = 'bolsojovem:jornada';

  function lerEstado() {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE));
      if (
        salvo &&
        typeof salvo.xp === 'number' &&
        typeof salvo.etapas === 'number'
      )
        return salvo;
    } catch (erro) {}
    return { xp: 650, etapas: 1 };
  }
  function gravarEstado() {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(estado));
    } catch (erro) {}
  }
  let estado = lerEstado();

  function formatarXp(numero) {
    return numero.toLocaleString('pt-BR') + ' XP';
  }
  function indiceRank(xp) {
    for (let i = RANKS.length - 1; i >= 0; i--) {
      if (xp >= RANKS[i].xp) return i;
    }
    return 0;
  }

  let tempoAviso;
  function aviso(texto) {
    const caixa = $('#aviso');
    caixa.textContent = texto;
    caixa.classList.add('visivel');
    clearTimeout(tempoAviso);
    tempoAviso = setTimeout(() => caixa.classList.remove('visivel'), 3200);
  }

  function desenharEvolucao() {
    const i = indiceRank(estado.xp);
    const atual = RANKS[i];
    const proximo = RANKS[i + 1];

    $('#rank-atual').textContent = atual.nome;
    $('#chip-rank').textContent =
      'Rank Atual: ' +
      atual.nome +
      ' (' +
      (i + 1) +
      ' de ' +
      RANKS.length +
      ')';
    $('#xp-atual').textContent = formatarXp(estado.xp);

    if (proximo) {
      const meta = proximo.xp;
      const pct = Math.min(100, (estado.xp / meta) * 100) + '%';
      $('#xp-meta').textContent = formatarXp(meta);
      $('#xp-meta2').textContent = formatarXp(meta);
      $('#barra-xp').style.width = pct;
      $('#barra-xp2').style.width = pct;
      $('#proximo-rank').textContent = proximo.nome;
      $('#faltam-xp').textContent =
        'Faltam ' +
        (meta - estado.xp).toLocaleString('pt-BR') +
        ' XP pra avançar';
      $('#rank-necessario').textContent = proximo.nome;
      $('#recompensa-nome').textContent = proximo.recompensa;
    } else {
      $('#xp-meta').textContent = formatarXp(atual.xp);
      $('#xp-meta2').textContent = formatarXp(atual.xp);
      $('#barra-xp').style.width = '100%';
      $('#barra-xp2').style.width = '100%';
      $('#proximo-rank').textContent = '—';
      $('#faltam-xp').textContent = 'Você chegou ao rank máximo!';
      $('#rank-necessario').textContent = atual.nome;
      $('#recompensa-nome').textContent = atual.recompensa;
    }

    $$('#ranks .rank').forEach((cartao, n) => {
      cartao.classList.remove('conquistado', 'atual', 'proximo');
      let situacao = 'Bloqueado';
      if (n < i) {
        cartao.classList.add('conquistado');
        situacao = 'Conquistado';
      } else if (n === i) {
        cartao.classList.add('atual');
        situacao = 'SEU RANK';
      } else if (n === i + 1) {
        cartao.classList.add('proximo');
        situacao = 'Próximo Rank';
      }
      $('.rank-status', cartao).textContent = situacao;
    });
  }

  function desenharMundo1() {
    const concluido = estado.etapas >= TOTAL_ETAPAS;
    const pct = Math.round((estado.etapas / TOTAL_ETAPAS) * 100);
    const cartao = $('#mundo-1');
    const selo = $('#selo-mundo-1');
    const botao = $('#btn-continuar');

    $('#etapa-texto').textContent =
      'Etapa ' + estado.etapas + ' de ' + TOTAL_ETAPAS;
    $('#etapa-pct').textContent = pct + '%';
    $('#barra-etapa').style.width = pct + '%';

    cartao.setAttribute('data-status', concluido ? 'concluido' : 'andamento');
    cartao.classList.toggle('atual', !concluido);
    $('.tag-atual', cartao).style.display = concluido ? 'none' : '';
    selo.classList.toggle('selo-verde', concluido);
    selo.classList.toggle('selo-lima', !concluido);
    if (concluido) selo.textContent = '✓ Concluído';

    botao.disabled = concluido;
    botao.textContent = concluido ? 'Mundo concluído' : 'Continuar trilha';
  }

  $('#btn-continuar').addEventListener('click', () => {
    if (estado.etapas >= TOTAL_ETAPAS) return;
    const rankAntes = indiceRank(estado.xp);

    estado.etapas = estado.etapas + 1;
    estado.xp = estado.xp + XP_POR_ETAPA;
    gravarEstado();
    desenharTudo();

    const rankDepois = indiceRank(estado.xp);
    if (rankDepois > rankAntes)
      aviso('Novo rank: ' + RANKS[rankDepois].nome + '! 🎉');
    else if (estado.etapas >= TOTAL_ETAPAS)
      aviso('Parabéns! Mundo 1 concluído. +' + XP_POR_ETAPA + ' XP');
    else
      aviso(
        '+' +
          XP_POR_ETAPA +
          ' XP! Etapa ' +
          estado.etapas +
          ' de ' +
          TOTAL_ETAPAS +
          ' concluída.',
      );
  });

  function avisarBloqueio(cartao) {
    cartao.classList.add('tremer');
    setTimeout(() => cartao.classList.remove('tremer'), 400);
    aviso(
      'Mundo ' +
        cartao.getAttribute('data-mundo') +
        ' bloqueado: requer Nível ' +
        cartao.getAttribute('data-nivel') +
        '. Continue ganhando XP!',
    );
  }
  $('#mundos').addEventListener('click', (evento) => {
    const cartao = evento.target.closest('.mundo[data-status="bloqueado"]');
    if (cartao) avisarBloqueio(cartao);
  });
  $('#mundos').addEventListener('keydown', (evento) => {
    if (evento.key !== 'Enter' && evento.key !== ' ') return;
    const cartao = evento.target.closest('.mundo[data-status="bloqueado"]');
    if (cartao) {
      evento.preventDefault();
      avisarBloqueio(cartao);
    }
  });

  $('#legenda').addEventListener('click', (evento) => {
    const botao = evento.target.closest('button');
    if (!botao) return;
    const filtro = botao.getAttribute('data-filtro');
    const mundos = $('#mundos');
    const repetido = mundos.getAttribute('data-filtro') === filtro;

    $$('#legenda button').forEach((b) => b.classList.remove('ativo'));
    if (repetido) {
      mundos.removeAttribute('data-filtro');
    } else {
      mundos.setAttribute('data-filtro', filtro);
      botao.classList.add('ativo');
    }
  });

  function animarBarras() {
    $$('.barra > i').forEach((barra) => {
      const largura = barra.style.width;
      barra.style.width = '0%';
      setTimeout(() => {
        barra.style.width = largura;
      }, 60);
    });
  }

  function desenharTudo() {
    desenharEvolucao();
    desenharMundo1();
  }
  desenharTudo();
  animarBarras();
})();
