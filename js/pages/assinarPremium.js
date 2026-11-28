(function () {
  'use strict';

  const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
  const $$ = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)];

  function definirOculto(el, oculto) {
    if (oculto) {
      el.setAttribute('hidden', '');
    } else {
      el.removeAttribute('hidden');
    }
  }

  try {
    const config = JSON.parse(localStorage.getItem('bolsojovem:config')) || {};
    document.documentElement.setAttribute(
      'data-tema',
      config.escuro ? 'escuro' : 'claro',
    );
  } catch (erro) {}

  $$('.segmento').forEach((segmento) => {
    const largura = segmento.style.width;
    segmento.style.width = '0%';
    setTimeout(() => {
      segmento.style.width = largura;
    }, 60);
  });

  function definirPergunta(item, abrir) {
    item.classList.toggle('aberto', abrir);
    $('.faq-pergunta', item).setAttribute(
      'aria-expanded',
      abrir ? 'true' : 'false',
    );
  }

  $('#faq').addEventListener('click', (evento) => {
    const botao = evento.target.closest('.faq-pergunta');
    if (!botao) return;
    const item = botao.closest('.faq-item');
    const vaiAbrir = !item.classList.contains('aberto');
    $$('.faq-item').forEach((outro) => definirPergunta(outro, false));
    definirPergunta(item, vaiAbrir);
  });

  const CHAVE_PLANO = 'bolsojovem:plano';
  const status = $('#plano-status');

  function lerPlano() {
    try {
      return JSON.parse(localStorage.getItem(CHAVE_PLANO));
    } catch (erro) {
      return null;
    }
  }
  function gravarPlano(plano) {
    try {
      localStorage.setItem(CHAVE_PLANO, JSON.stringify(plano));
    } catch (erro) {}
  }

  function desenharPlano() {
    const plano = lerPlano();
    const premium = plano !== null && plano.tipo === 'premium';

    $('#card-premium').classList.toggle('atual', premium);
    $('#card-gratuito').classList.toggle('atual', plano !== null && !premium);
    definirOculto($('#btn-cancelar-teste'), !premium);

    if (premium) {
      const fim = new Date(plano.fim).toLocaleDateString('pt-BR');
      $('#btn-premium').textContent = 'Teste ativo até ' + fim;
    } else {
      $('#btn-premium').textContent = 'Começar meus 3 meses grátis >';
    }
    $('#btn-gratuito').textContent =
      plano !== null && !premium
        ? 'Você está no Gratuito'
        : 'Continuar no Gratuito';
  }

  function mostrarStatus(texto) {
    status.textContent = texto;
  }

  $('#btn-premium').addEventListener('click', () => {
    const plano = lerPlano();
    if (plano !== null && plano.tipo === 'premium') {
      mostrarStatus('Seu teste Premium já está ativo.');
      return;
    }
    const quer = confirm(
      'Começar 3 meses grátis do Premium?\nDepois: R$ 9,90/mês. Você pode cancelar a qualquer momento.\n\n(Demonstração: nenhum pagamento é feito.)',
    );
    if (!quer) return;

    const fim = new Date();
    fim.setMonth(fim.getMonth() + 3);
    gravarPlano({ tipo: 'premium', fim: fim.toISOString() });
    desenharPlano();
    mostrarStatus(
      'Teste Premium iniciado! Aproveite até ' +
        fim.toLocaleDateString('pt-BR') +
        '.',
    );
  });

  $('#btn-gratuito').addEventListener('click', () => {
    const plano = lerPlano();
    if (plano !== null && plano.tipo === 'premium') {
      if (!confirm('Cancelar o teste Premium e voltar ao plano Gratuito?'))
        return;
    }
    gravarPlano({ tipo: 'gratuito' });
    desenharPlano();
    mostrarStatus(
      'Você está no plano Gratuito. Toda a Jornada Financeira continua liberada.',
    );
  });

  $('#btn-cancelar-teste').addEventListener('click', () => {
    if (!confirm('Cancelar o teste Premium?')) return;
    gravarPlano({ tipo: 'gratuito' });
    desenharPlano();
    mostrarStatus('Teste cancelado. Você voltou ao plano Gratuito.');
  });

  desenharPlano();
})();
