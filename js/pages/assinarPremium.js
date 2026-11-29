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

  const status = $('#plano-status');
  let temporizadorExpiracaoPlano;

  function obterEstadoConta() {
    const acesso = globalThis.BolsoJovemAcesso;
    if (!acesso) {
      return {
        usuario: null,
        nivel: 'visitante',
        erro: 'O serviço de acesso não está disponível.',
      };
    }

    try {
      const usuario = acesso.obterUsuarioAtual();
      return {
        usuario,
        nivel: usuario ? acesso.obterNivelAcesso() : 'visitante',
        erro: null,
      };
    } catch (erro) {
      return {
        usuario: null,
        nivel: 'visitante',
        erro: erro.message || 'Não foi possível consultar a conta atual.',
      };
    }
  }

  function desenharPlano() {
    const estado = obterEstadoConta();
    if (estado.erro) {
      mostrarStatus(estado.erro);
      return estado;
    }

    const premium = estado.nivel === 'premium';

    $('#card-premium').classList.toggle('atual', premium);
    $('#card-gratuito').classList.toggle(
      'atual',
      Boolean(estado.usuario) && !premium,
    );
    definirOculto($('#btn-cancelar-teste'), !premium);

    if (premium) {
      const fim = estado.usuario.plano.fim;
      $('#btn-premium').textContent = fim
        ? 'Teste ativo até ' + new Date(fim).toLocaleDateString('pt-BR')
        : 'Plano Premium ativo';
    } else {
      $('#btn-premium').textContent = 'Começar meus 2 meses grátis >';
    }
    $('#btn-gratuito').textContent =
      estado.usuario && !premium
        ? 'Você está no Gratuito'
        : 'Continuar no Gratuito';

    agendarRevalidacaoPlano(estado);
    return estado;
  }

  function mostrarStatus(texto) {
    status.textContent = texto;
  }

  // Soma meses de calendário e limita o dia ao último dia do mês de destino.
  function adicionarMesesCalendario(data, quantidade) {
    const resultado = new Date(data);
    const diaOriginal = resultado.getDate();

    resultado.setDate(1);
    resultado.setMonth(resultado.getMonth() + quantidade);

    const ultimoDiaDoMes = new Date(
      resultado.getFullYear(),
      resultado.getMonth() + 1,
      0,
    ).getDate();

    resultado.setDate(Math.min(diaOriginal, ultimoDiaDoMes));
    return resultado;
  }

  function agendarRevalidacaoPlano(estado) {
    clearTimeout(temporizadorExpiracaoPlano);

    const fim = estado.usuario?.plano?.fim;
    if (estado.nivel !== 'premium' || !fim) return;

    const instanteFim = Date.parse(fim);
    if (Number.isNaN(instanteFim)) return;

    const tempoRestante = Math.max(instanteFim - Date.now() + 1, 0);
    temporizadorExpiracaoPlano = window.setTimeout(
      desenharPlano,
      Math.min(tempoRestante, 2147483647),
    );
  }

  function cancelarPremium(mensagemConfirmacao, mensagemSucesso) {
    const acesso = globalThis.BolsoJovemAcesso;
    const estado = obterEstadoConta();

    if (estado.erro) {
      mostrarStatus(estado.erro);
      return;
    }
    if (!estado.usuario) {
      mostrarStatus('Entre na sua conta para alterar o plano.');
      return;
    }
    if (estado.nivel !== 'premium') {
      desenharPlano();
      mostrarStatus('Você está no plano Gratuito.');
      return;
    }
    if (!confirm(mensagemConfirmacao)) return;

    const estadoConfirmado = obterEstadoConta();
    if (estadoConfirmado.erro) {
      desenharPlano();
      mostrarStatus(estadoConfirmado.erro);
      return;
    }
    if (
      !estadoConfirmado.usuario ||
      estadoConfirmado.usuario.id !== estado.usuario.id
    ) {
      desenharPlano();
      mostrarStatus('A conta mudou. Confira o plano antes de tentar novamente.');
      return;
    }
    if (estadoConfirmado.nivel !== 'premium') {
      desenharPlano();
      mostrarStatus('O plano já foi atualizado nesta conta.');
      return;
    }

    const resultado = acesso.atualizarAssinaturaAtual({
      plano: 'gratuito',
      status: 'inativa',
      fim: null,
    });

    if (!resultado.sucesso) {
      mostrarStatus(resultado.erro || 'Não foi possível atualizar o plano.');
      return;
    }

    desenharPlano();
    mostrarStatus(mensagemSucesso);
  }

  $('#btn-premium').addEventListener('click', () => {
    const estado = obterEstadoConta();
    if (estado.erro) {
      mostrarStatus(estado.erro);
      return;
    }
    if (!estado.usuario) {
      mostrarStatus('Entre na sua conta para ativar o teste Premium.');
      return;
    }
    if (estado.nivel === 'premium') {
      mostrarStatus(
        estado.usuario.plano.fim
          ? 'Seu teste Premium já está ativo até ' +
              new Date(estado.usuario.plano.fim).toLocaleDateString('pt-BR') +
              '.'
          : 'Seu plano Premium já está ativo.',
      );
      return;
    }

    const quer = confirm(
      'Começar 2 meses grátis do Premium?\nDepois: R$ 9,90/mês. Você pode cancelar a qualquer momento.\n\n(Demonstração: nenhum pagamento é feito.)',
    );
    if (!quer) return;

    const fim = adicionarMesesCalendario(new Date(), 2);

    const acesso = globalThis.BolsoJovemAcesso;
    const estadoConfirmado = obterEstadoConta();
    if (estadoConfirmado.erro) {
      desenharPlano();
      mostrarStatus(estadoConfirmado.erro);
      return;
    }
    if (
      !estadoConfirmado.usuario ||
      estadoConfirmado.usuario.id !== estado.usuario.id
    ) {
      desenharPlano();
      mostrarStatus('A conta mudou. Confira o plano antes de tentar novamente.');
      return;
    }
    if (estadoConfirmado.nivel === 'premium') {
      desenharPlano();
      mostrarStatus('O Premium já está ativo nesta conta.');
      return;
    }

    const resultado = acesso.atualizarAssinaturaAtual({
      plano: 'premium',
      status: 'teste',
      fim: fim.toISOString(),
    });

    if (!resultado.sucesso) {
      mostrarStatus(resultado.erro || 'Não foi possível ativar o Premium.');
      return;
    }

    desenharPlano();
    mostrarStatus(
      'Teste Premium iniciado! Aproveite até ' +
        fim.toLocaleDateString('pt-BR') +
        '.',
    );
  });

  $('#btn-gratuito').addEventListener('click', () => {
    const estado = obterEstadoConta();
    if (estado.erro) {
      mostrarStatus(estado.erro);
      return;
    }

    if (estado.nivel === 'premium') {
      cancelarPremium(
        'Cancelar o teste Premium e voltar ao plano Gratuito?',
        'Você está no plano Gratuito. Toda a Jornada Financeira continua liberada.',
      );
    } else if (estado.usuario) {
      desenharPlano();
      mostrarStatus(
        'Você está no plano Gratuito. Toda a Jornada Financeira continua liberada.',
      );
    } else {
      mostrarStatus('Entre na sua conta para usar o plano Gratuito.');
    }
  });

  $('#btn-cancelar-teste').addEventListener('click', () => {
    cancelarPremium(
      'Cancelar o teste Premium?',
      'Teste cancelado. Você voltou ao plano Gratuito.',
    );
  });

  document.addEventListener('bolsojovem:assinatura-alterada', desenharPlano);
  document.addEventListener('bolsojovem:sessao-alterada', desenharPlano);
  window.addEventListener('storage', (evento) => {
    if (
      evento.key === 'bolsojovem:sessao:v1' ||
      evento.key === 'bolsojovem:usuarios:v1'
    ) {
      desenharPlano();
    }
  });

  desenharPlano();
})();
