(function () {
  'use strict';

  const $ = (seletor, raiz = document) => raiz.querySelector(seletor);

  const CHAVE_PERFIL = 'bolsojovem:perfil';
  const CHAVE_FOTO = 'bolsojovem:foto';

  function lerStorage(chave) {
    try {
      return JSON.parse(localStorage.getItem(chave));
    } catch (erro) {
      return null;
    }
  }
  function gravarStorage(chave, valor) {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
      return true;
    } catch (erro) {
      return false;
    }
  }

  const form = $('#form-perfil');
  const campos = {
    nome: $('#perfil-nome'),
    email: $('#perfil-email'),
    nascimento: $('#perfil-nascimento'),
    instituicao: $('#instituicao'),
  };
  const mensagem = $('#mensagem');
  let temporizador;

  const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const validadores = {
    nome(v) {
      if (v.length < 2) return 'Informe seu nome (mínimo 2 letras).';
    },
    email(v) {
      if (!REGEX_EMAIL.test(v))
        return 'Informe um e-mail válido, ex.: nome@email.com.';
    },
    nascimento(v) {
      if (!v) return 'Informe sua data de nascimento.';
      const data = new Date(v + 'T00:00:00');
      if (isNaN(data) || data.getFullYear() < 1900) return 'Data inválida.';
      if (data > new Date()) return 'A data não pode ser no futuro.';
    },
    instituicao(v) {
      if (v && v.length < 2) return 'Digite o nome completo da instituição.';
    },
  };

  function mostrarErro(nome, texto = '') {
    $('#erro-' + nome).textContent = texto;
    campos[nome].setAttribute('aria-invalid', texto ? 'true' : 'false');
  }

  function validarCampo(nome) {
    const erro = validadores[nome](campos[nome].value.trim());
    mostrarErro(nome, erro);
    return !erro;
  }

  function atualizarCartao() {
    $('#nome-exibido').textContent = campos.nome.value.trim() || 'Nome';
    $('#email-exibido').textContent = campos.email.value.trim() || 'E-mail';
  }

  function mostrarMensagem(texto, erro = false) {
    clearTimeout(temporizador);
    mensagem.textContent = texto;
    mensagem.style.color = erro ? 'var(--erro)' : '';
    temporizador = setTimeout(() => {
      mensagem.textContent = '';
    }, 3500);
  }

  form.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const invalidos = Object.keys(campos).filter((nome) => !validarCampo(nome));
    if (invalidos.length) {
      campos[invalidos[0]].focus();
      mostrarMensagem('Corrija os campos destacados.', true);
      return;
    }

    const dados = {};
    for (const nome in campos) dados[nome] = campos[nome].value.trim();

    if (gravarStorage(CHAVE_PERFIL, dados)) {
      atualizarCartao();
      mostrarMensagem('Alterações salvas com sucesso!');
    } else {
      mostrarMensagem('Não foi possível salvar neste navegador.', true);
    }
  });

  Object.keys(campos).forEach((nome) => {
    campos[nome].addEventListener('input', () => mostrarErro(nome));
    campos[nome].addEventListener('blur', () => {
      if (campos[nome].value.trim() || nome === 'nome') validarCampo(nome);
    });
  });

  const foto = $('#foto');
  const iconeFoto = $('#icone-foto');

  function mostrarFoto(url) {
    foto.src = url;
    foto.removeAttribute('hidden');
    iconeFoto.style.display = 'none';
  }

  foto.addEventListener('error', () => {
    foto.setAttribute('hidden', '');
    iconeFoto.style.display = '';
    mostrarMensagem('Não foi possível carregar essa imagem.', true);
  });

  $('#btn-foto').addEventListener('click', () => {
    const endereco = prompt(
      'Cole o endereço (URL) de uma imagem, começando com http:// ou https://',
    );
    if (!endereco) return;
    if (!/^https?:\/\/\S+$/i.test(endereco.trim())) {
      mostrarMensagem(
        'Informe um endereço que comece com http:// ou https://.',
        true,
      );
      return;
    }
    mostrarFoto(endereco.trim());
    gravarStorage(CHAVE_FOTO, endereco.trim());
  });

  campos.nascimento.max = new Date().toISOString().split('T')[0];

  const salvo = lerStorage(CHAVE_PERFIL);
  if (salvo) {
    for (const nome in campos) campos[nome].value = salvo[nome] || '';
    atualizarCartao();
  }
  const fotoSalva = lerStorage(CHAVE_FOTO);
  if (fotoSalva) mostrarFoto(fotoSalva);
})();
