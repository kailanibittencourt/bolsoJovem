(function () {
  'use strict';

  // Seleciona os elementos
  const cartao = document.querySelector('.cartao');
  const descobrir = document.getElementById('descobrir');
  const voltar = document.getElementById('voltar');

  // Seleciona as duas faces
  const frente = document.querySelector('.frente');
  const verso = document.querySelector('.verso');

  // Verifica se todos os elementos existem
  if (!cartao || !descobrir || !voltar || !frente || !verso) {
    return;
  }

  // Estado inicial: somente a frente pode ser acessada
  frente.inert = false;
  verso.inert = true;

  frente.setAttribute('aria-hidden', 'false');
  verso.setAttribute('aria-hidden', 'true');

  // =========================================
  // GIRAR PARA MOSTRAR OS CARDS
  // =========================================

  descobrir.addEventListener('click', function () {
    cartao.classList.add('girado');

    frente.inert = true;
    verso.inert = false;

    frente.setAttribute('aria-hidden', 'true');
    verso.setAttribute('aria-hidden', 'false');

    // Leva o foco para o botão voltar
    voltar.focus();
  });

  // =========================================
  // VOLTAR PARA A APRESENTAÇÃO INICIAL
  // =========================================

  voltar.addEventListener('click', function () {
    cartao.classList.remove('girado');

    frente.inert = false;
    verso.inert = true;

    frente.setAttribute('aria-hidden', 'false');
    verso.setAttribute('aria-hidden', 'true');

    // Leva o foco para o botão descobrir
    descobrir.focus();
  });
})();
