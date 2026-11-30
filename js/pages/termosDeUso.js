(function () {
  'use strict';

  function definirOculto(el, oculto) {
    if (!el) return;

    if (oculto) {
      el.setAttribute('hidden', '');
    } else {
      el.removeAttribute('hidden');
    }
  }

  const $ = (seletor, raiz = document) => raiz.querySelector(seletor);

  // Configuração do tema
  try {
    const config = JSON.parse(localStorage.getItem('bolsojovem:config')) || {};

    document.documentElement.setAttribute(
      'data-tema',
      config.escuro ? 'escuro' : 'claro',
    );
  } catch (erro) {
    console.warn('Não foi possível carregar o tema:', erro);
  }

  // Botão voltar ao topo
  const botaoTopo = $('#btn-topo');

  if (botaoTopo) {
    window.addEventListener('scroll', () => {
      definirOculto(botaoTopo, window.scrollY < 300);
    });

    botaoTopo.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }

  // Destaque da seção acessada
  function destacarSecao() {
    const alvo = location.hash && $(location.hash);

    if (!alvo || !alvo.closest('.card')) return;

    alvo.classList.add('destacar');

    setTimeout(() => {
      alvo.classList.remove('destacar');
    }, 1700);
  }

  window.addEventListener('hashchange', destacarSecao);

  destacarSecao();
})();
