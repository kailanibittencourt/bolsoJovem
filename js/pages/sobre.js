(function () {
  'use strict';

  function trocarFilhos(el, lista) {
    el.innerHTML = '';
    for (const filho of lista) {
      el.appendChild(filho);
    }
  }

  const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
  const $$ = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)];

  try {
    const config = JSON.parse(localStorage.getItem('bolsojovem:config')) || {};
    document.documentElement.setAttribute(
      'data-tema',
      config.escuro ? 'escuro' : 'claro',
    );
  } catch (erro) {}

  function prepararEquipe() {
    $$('.membro').forEach((membro) => {
      const nome = $('.nome', membro).textContent.trim();
      const avatar = $('.avatar', membro);
      const foto = avatar.getAttribute('data-foto');

      if (foto) {
        const img = document.createElement('img');
        img.src = foto;
        img.alt = 'Foto de ' + nome;
        trocarFilhos(avatar, [img]);
      } else if (nome && !nome.startsWith('[')) {
        avatar.textContent = nome.charAt(0).toUpperCase();
      }
    });
  }

  function ligarEmail() {
    const alvo = $('#email-contato');
    const texto = alvo.textContent.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(texto)) return;
    const link = document.createElement('a');
    link.href = 'mailto:' + texto;
    link.textContent = texto;
    alvo.parentNode.replaceChild(link, alvo);
  }

  function revelarAoRolar() {
    const itens = $$('.revelar');
    document.documentElement.classList.add('js');
    itens.forEach((el, i) => {
      el.style.transitionDelay = (i % 3) * 80 + 'ms';
    });

    function verificar() {
      itens.forEach((el) => {
        if (el.classList.contains('visivel')) return;
        if (el.getBoundingClientRect().top < window.innerHeight - 40)
          el.classList.add('visivel');
      });
    }
    window.addEventListener('scroll', verificar);
    window.addEventListener('resize', verificar);
    verificar();
  }

  prepararEquipe();
  ligarEmail();
  revelarAoRolar();
})();
