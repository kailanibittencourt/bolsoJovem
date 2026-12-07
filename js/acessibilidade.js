function initAcessibilidade() {
  if (document.querySelector('.barra-acessibilidade')) return;

  const barra = document.createElement('div');
  barra.className = 'barra-acessibilidade';
  barra.setAttribute('role', 'group');
  barra.setAttribute('aria-label', 'Ferramentas de acessibilidade');

  const iconOuvir =
    '<img src="https://img.icons8.com/ios/50/room-sound.png" alt="" aria-hidden="true" />';
  const iconPausar =
    '<img src="https://img.icons8.com/ios-filled/50/pause--v1.png" alt="" aria-hidden="true" />';
  const iconContinuar =
    '<img src="https://img.icons8.com/ios-filled/50/play--v1.png" alt="" aria-hidden="true" />';

  barra.innerHTML = `
    <button type="button" id="btn-diminuir-fonte" title="Diminuir texto" aria-label="Diminuir tamanho do texto">A-</button>
    <button type="button" id="btn-aumentar-fonte" title="Aumentar texto" aria-label="Aumentar tamanho do texto">A+</button>
    <button type="button" id="btn-alto-contraste" title="Alto contraste" aria-label="Ativar ou desativar alto contraste">
      <img src="https://img.icons8.com/ios-filled/50/contrast.png" alt="" aria-hidden="true" />
    </button>
    <button type="button" id="btn-ouvir-pagina" title="Ouvir conteúdo" aria-label="Ouvir texto selecionado ou conteúdo da página">
      ${iconOuvir}
    </button>
    <button type="button" id="btn-parar-leitura" title="Parar leitura" aria-label="Parar leitura em áudio" style="display: none;">
      <img src="https://img.icons8.com/ios-filled/50/stop.png" alt="" aria-hidden="true" />
    </button>
  `;

  const header = document.querySelector('.header');
  const btnsHeader = header ? header.querySelector('.btns-header') : null;

  if (header && btnsHeader) {
    header.insertBefore(barra, btnsHeader);
  } else if (header) {
    header.appendChild(barra);
  } else {
    document.body.appendChild(barra);
  }

  function centralizarBarraDesktop() {
    if (window.innerWidth < 1024) {
      barra.style.left = '';
      return;
    }

    const navHeader = header ? header.querySelector('.nav-header') : null;
    if (header && navHeader && btnsHeader) {
      const headerRect = header.getBoundingClientRect();
      const navRect = navHeader.getBoundingClientRect();
      const btnsRect = btnsHeader.getBoundingClientRect();
      const pontoMedio =
        (navRect.right - headerRect.left + (btnsRect.left - headerRect.left)) /
        2;
      barra.style.left = pontoMedio + 'px';
    }
  }

  centralizarBarraDesktop();
  window.addEventListener('resize', centralizarBarraDesktop);
  window.addEventListener('load', centralizarBarraDesktop);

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
    btnOuvir.innerHTML = iconOuvir;
    btnOuvir.title = 'Ouvir conteúdo';
    btnOuvir.setAttribute(
      'aria-label',
      'Ouvir texto selecionado ou conteúdo da página',
    );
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
    btnOuvir.innerHTML = iconPausar;
    btnOuvir.title = 'Pausar leitura';
    btnOuvir.setAttribute('aria-label', 'Pausar leitura em áudio');
    btnParar.style.display = 'flex';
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
      btnOuvir.innerHTML = iconContinuar;
      btnOuvir.title = 'Continuar leitura';
      btnOuvir.setAttribute('aria-label', 'Continuar leitura em áudio');
      return;
    }

    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      btnOuvir.innerHTML = iconPausar;
      btnOuvir.title = 'Pausar leitura';
      btnOuvir.setAttribute('aria-label', 'Pausar leitura em áudio');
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
