function initAcessibilidade() {
  if (document.querySelector('.barra-acessibilidade')) return;

  const barra = document.createElement('aside');
  barra.className = 'barra-acessibilidade';
  barra.setAttribute('aria-label', 'Ferramentas de acessibilidade');

  barra.innerHTML = `
    <button type="button" id="btn-diminuir-fonte" aria-label="Diminuir tamanho do texto">A-</button>
    <button type="button" id="btn-aumentar-fonte" aria-label="Aumentar tamanho do texto">A+</button>
    <button type="button" id="btn-alto-contraste" aria-label="Ativar ou desativar alto contraste">Contraste</button>
    <button type="button" id="btn-ouvir-pagina" aria-label="Ouvir texto selecionado ou conteúdo da página">Ouvir</button>
    <button type="button" id="btn-parar-leitura" aria-label="Parar leitura em áudio" style="display: none;">Parar</button>
  `;

  document.body.appendChild(barra);
  let isDragging = false;
  let hasMoved = false;
  let startX = 0;
  let startY = 0;
  let initialLeft = 0;
  let initialTop = 0;

  barra.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    const rect = barra.getBoundingClientRect();
    isDragging = true;
    hasMoved = false;
    startX = e.clientX;
    startY = e.clientY;
    initialLeft = rect.left;
    initialTop = rect.top;

    barra.style.left = initialLeft + 'px';
    barra.style.top = initialTop + 'px';
    barra.style.bottom = 'auto';
    barra.style.right = 'auto';
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;

    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;

    if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
      hasMoved = true;
    }

    if (hasMoved) {
      const maxLeft = window.innerWidth - barra.offsetWidth;
      const maxTop = window.innerHeight - barra.offsetHeight;
      const nextLeft = Math.max(0, Math.min(initialLeft + deltaX, maxLeft));
      const nextTop = Math.max(0, Math.min(initialTop + deltaY, maxTop));

      barra.style.left = nextLeft + 'px';
      barra.style.top = nextTop + 'px';
    }
  });

  window.addEventListener('pointerup', () => {
    isDragging = false;
  });

  barra.addEventListener(
    'click',
    (e) => {
      if (hasMoved) {
        e.stopImmediatePropagation();
        e.preventDefault();
        hasMoved = false;
      }
    },
    true,
  );
  let porcentagemFonte = 100;
  const btnAumentar = document.getElementById('btn-aumentar-fonte');
  const btnDiminuir = document.getElementById('btn-diminuir-fonte');

  function atualizarFontes() {
    const elementos = document.querySelectorAll(
      'body *:not(.barra-acessibilidade):not(.barra-acessibilidade *):not([vw]):not([vw] *)',
    );

    elementos.forEach((elemento) => {
      if (!elemento.dataset.fonteOriginal) {
        const tamanhoCalculado = window.getComputedStyle(elemento).fontSize;
        elemento.dataset.fonteOriginal = parseFloat(tamanhoCalculado);
      }

      const tamanhoBase = parseFloat(elemento.dataset.fonteOriginal);
      elemento.style.fontSize = tamanhoBase * (porcentagemFonte / 100) + 'px';
    });
  }

  btnAumentar.addEventListener('click', () => {
    if (porcentagemFonte < 130) {
      porcentagemFonte += 10;
      atualizarFontes();
    }
  });

  btnDiminuir.addEventListener('click', () => {
    if (porcentagemFonte > 80) {
      porcentagemFonte -= 10;
      atualizarFontes();
    }
  });

  const btnContraste = document.getElementById('btn-alto-contraste');

  btnContraste.addEventListener('click', () => {
    document.body.classList.toggle('alto-contraste');
  });

  const btnOuvir = document.getElementById('btn-ouvir-pagina');
  const btnParar = document.getElementById('btn-parar-leitura');
  let ultimoTextoSelecionado = '';

  function resetarBotoesAudio() {
    btnOuvir.textContent = 'Ouvir';
    btnParar.style.display = 'none';
    ultimoTextoSelecionado = '';
  }

  function iniciarLeitura(texto) {
    window.speechSynthesis.cancel();

    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = 'pt-BR';
    fala.rate = 1.0;

    fala.onend = resetarBotoesAudio;
    fala.onerror = resetarBotoesAudio;

    window.speechSynthesis.speak(fala);
    btnOuvir.textContent = 'Pausar';
    btnParar.style.display = 'inline-block';
  }

  btnOuvir.addEventListener('click', () => {
    const textoSelecionado = window.getSelection().toString().trim();

    if (textoSelecionado && textoSelecionado !== ultimoTextoSelecionado) {
      ultimoTextoSelecionado = textoSelecionado;
      iniciarLeitura(textoSelecionado);
      return;
    }

    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      btnOuvir.textContent = 'Continuar';
      return;
    }

    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      btnOuvir.textContent = 'Pausar';
      return;
    }

    ultimoTextoSelecionado = textoSelecionado;
    const conteudoPrincipal = document.querySelector('main') || document.body;
    const textoParaLer = textoSelecionado || conteudoPrincipal.innerText;

    iniciarLeitura(textoParaLer);
  });

  btnParar.addEventListener('click', () => {
    window.speechSynthesis.cancel();
    resetarBotoesAudio();
  });

  window.addEventListener('beforeunload', () => {
    window.speechSynthesis.cancel();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAcessibilidade);
} else {
  initAcessibilidade();
}
