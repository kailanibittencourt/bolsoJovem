(() => {
  'use strict';

  const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
  const CHAVE_PERFIL = 'bolsojovem:perfil:v1:';
  const CHAVE_FOTO = 'bolsojovem:foto:v1:';
  const CHAVE_SESSAO = 'bolsojovem:sessao:v1';
  const CHAVE_USUARIOS = 'bolsojovem:usuarios:v1';

  const form = $('#form-perfil');
  if (!form) return;

  const campos = {
    nome: $('#perfil-nome'),
    email: $('#perfil-email'),
    nascimento: $('#perfil-nascimento'),
    instituicao: $('#instituicao'),
  };
  const mensagem = $('#mensagem');
  const foto = $('#foto');
  const iconeFoto = $('#icone-foto');
  const botaoFoto = $('#btn-foto');
  const botaoSalvar = form.querySelector('[type="submit"]');
  const pontoPlano = $('.perfil-info .ponto');
  let temporizador;
  let usuarioPerfilId = null;
  let armazenamentoComplementarDisponivel = true;
  let armazenamentoFotoDisponivel = true;

  const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const validadores = {
    nome(valor) {
      if (valor.length < 2) return 'Informe seu nome (mínimo 2 letras).';
    },
    email(valor) {
      if (!REGEX_EMAIL.test(valor)) {
        return 'O e-mail da conta não é válido.';
      }
    },
    nascimento(valor) {
      if (!valor) return 'Informe sua data de nascimento.';
      const data = new Date(valor + 'T00:00:00');
      if (Number.isNaN(data.getTime()) || data.getFullYear() < 1900) {
        return 'Data inválida.';
      }
      if (data > new Date()) return 'A data não pode ser no futuro.';
    },
    instituicao(valor) {
      if (valor && valor.length < 2) {
        return 'Digite o nome completo da instituição.';
      }
    },
  };

  function lerJson(chave) {
    let texto;
    try {
      texto = localStorage.getItem(chave);
    } catch (erro) {
      return { sucesso: false, erro: 'O navegador não permitiu ler os dados.' };
    }

    if (texto === null) return { sucesso: true, valor: null };

    try {
      return { sucesso: true, valor: JSON.parse(texto) };
    } catch (erro) {
      return {
        sucesso: false,
        erro: 'Os dados salvos estão inválidos e foram preservados.',
      };
    }
  }

  function gravarJson(chave, valor) {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
      return true;
    } catch (erro) {
      return false;
    }
  }

  function objetoValido(valor) {
    return valor !== null && typeof valor === 'object' && !Array.isArray(valor);
  }

  function mostrarMensagem(texto, erro = false) {
    clearTimeout(temporizador);
    mensagem.textContent = texto;
    mensagem.style.color = erro ? 'var(--erro)' : '';
    if (!texto) return;

    temporizador = window.setTimeout(() => {
      mensagem.textContent = '';
      mensagem.style.color = '';
    }, 4000);
  }

  function mostrarErro(nome, texto = '') {
    $('#erro-' + nome).textContent = texto;
    campos[nome].setAttribute('aria-invalid', texto ? 'true' : 'false');
  }

  function validarCampo(nome) {
    const erro = validadores[nome](campos[nome].value.trim());
    mostrarErro(nome, erro);
    return !erro;
  }

  function atualizarResumo(usuario, nivel) {
    const nome = usuario ? usuario.nome : '';
    const email = usuario ? usuario.email : '';

    campos.nome.value = nome;
    campos.email.value = email;
    $('#nome-exibido').textContent = nome || 'Nome';
    $('#email-exibido').textContent = email || 'E-mail';

    if (pontoPlano && pontoPlano.nextSibling) {
      const plano =
        nivel === 'premium'
          ? 'Plano Premium'
          : nivel === 'gratuito'
            ? 'Plano gratuito'
            : 'Sem sessão';
      pontoPlano.nextSibling.textContent = ' ' + plano;
    }
  }

  function limparFoto() {
    foto.hidden = true;
    foto.removeAttribute('src');
    iconeFoto.style.display = '';
  }

  function definirCamposDisponiveis(disponivel) {
    campos.nome.readOnly = true;
    campos.email.readOnly = true;
    campos.nascimento.disabled = !disponivel;
    campos.instituicao.disabled = !disponivel;
    botaoFoto.disabled = !disponivel;
    botaoSalvar.disabled = !disponivel;
  }

  function dadosComplementaresValidos(dados) {
    if (
      !objetoValido(dados) ||
      dados.versao !== 1 ||
      typeof dados.nascimento !== 'string' ||
      typeof dados.instituicao !== 'string'
    ) {
      return false;
    }

    const instituicaoValida =
      dados.instituicao.length <= 80 &&
      (!dados.instituicao || dados.instituicao.trim().length >= 2);
    const erroNascimento = validadores.nascimento(dados.nascimento);

    return !erroNascimento && instituicaoValida;
  }

  function mostrarFoto(endereco) {
    foto.src = endereco;
    foto.removeAttribute('hidden');
    iconeFoto.style.display = 'none';
  }

  function carregarPerfil() {
    usuarioPerfilId = null;
    armazenamentoComplementarDisponivel = true;
    armazenamentoFotoDisponivel = true;
    campos.nascimento.value = '';
    campos.instituicao.value = '';
    limparFoto();
    mostrarMensagem('');

    let usuario = null;
    let nivel = 'visitante';
    try {
      const acesso = globalThis.BolsoJovemAcesso;
      if (!acesso) throw new Error('O serviço de acesso não está disponível.');
      usuario = acesso.obterUsuarioAtual();
      nivel = usuario ? acesso.obterNivelAcesso() : 'visitante';
    } catch (erro) {
      atualizarResumo(null, 'visitante');
      definirCamposDisponiveis(false);
      mostrarMensagem(
        erro.message || 'Não foi possível verificar a conta conectada.',
        true,
      );
      return;
    }

    atualizarResumo(usuario, nivel);
    definirCamposDisponiveis(Boolean(usuario));

    if (!usuario) {
      mostrarMensagem('Entre na sua conta para visualizar seu perfil.');
      return;
    }

    usuarioPerfilId = usuario.id;
    const chaveDados = CHAVE_PERFIL + usuarioPerfilId;
    const leituraPerfil = lerJson(chaveDados);

    if (!leituraPerfil.sucesso) {
      armazenamentoComplementarDisponivel = false;
      mostrarMensagem(leituraPerfil.erro, true);
    } else if (leituraPerfil.valor !== null) {
      if (dadosComplementaresValidos(leituraPerfil.valor)) {
        campos.nascimento.value = leituraPerfil.valor.nascimento;
        campos.instituicao.value = leituraPerfil.valor.instituicao;
      } else {
        armazenamentoComplementarDisponivel = false;
        mostrarMensagem(
          'Os dados complementares estão inválidos e foram preservados.',
          true,
        );
      }
    }

    const chaveFoto = CHAVE_FOTO + usuarioPerfilId;
    const leituraFoto = lerJson(chaveFoto);
    if (!leituraFoto.sucesso) {
      armazenamentoFotoDisponivel = false;
      mostrarMensagem(leituraFoto.erro, true);
    } else if (leituraFoto.valor !== null) {
      if (
        typeof leituraFoto.valor === 'string' &&
        /^https?:\/\/\S+$/i.test(leituraFoto.valor)
      ) {
        mostrarFoto(leituraFoto.valor);
      } else {
        armazenamentoFotoDisponivel = false;
        mostrarMensagem('O endereço da foto está inválido e foi preservado.', true);
      }
    }
  }

  form.addEventListener('submit', (evento) => {
    evento.preventDefault();

    let usuarioAtual;
    try {
      usuarioAtual = globalThis.BolsoJovemAcesso?.obterUsuarioAtual();
    } catch (erro) {
      mostrarMensagem(
        erro.message || 'Não foi possível verificar a conta conectada.',
        true,
      );
      return;
    }

    if (!usuarioAtual) {
      carregarPerfil();
      mostrarMensagem('Entre na sua conta para salvar os dados do perfil.', true);
      return;
    }

    if (usuarioAtual.id !== usuarioPerfilId) {
      carregarPerfil();
      mostrarMensagem(
        'A conta mudou. Confira os dados antes de salvar novamente.',
        true,
      );
      return;
    }

    if (!armazenamentoComplementarDisponivel) {
      mostrarMensagem(
        'Os dados salvos estão inválidos; eles foram preservados e não foram substituídos.',
        true,
      );
      return;
    }

    const invalidos = ['nome', 'email', 'nascimento', 'instituicao'].filter(
      (nome) => !validarCampo(nome),
    );
    if (invalidos.length) {
      campos[invalidos[0]].focus();
      mostrarMensagem('Corrija os campos destacados.', true);
      return;
    }

    const dados = {
      versao: 1,
      nascimento: campos.nascimento.value.trim(),
      instituicao: campos.instituicao.value.trim(),
    };

    if (
      gravarJson(CHAVE_PERFIL + usuarioPerfilId, dados)
    ) {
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

  foto.addEventListener('error', () => {
    foto.hidden = true;
    iconeFoto.style.display = '';
    mostrarMensagem('Não foi possível carregar essa imagem.', true);
  });

  botaoFoto.addEventListener('click', () => {
    let usuarioAtual;
    try {
      usuarioAtual = globalThis.BolsoJovemAcesso?.obterUsuarioAtual();
    } catch (erro) {
      mostrarMensagem(
        erro.message || 'Não foi possível verificar a conta conectada.',
        true,
      );
      return;
    }

    if (!usuarioAtual) {
      carregarPerfil();
      mostrarMensagem('Entre na sua conta para editar a foto.', true);
      return;
    }
    if (usuarioAtual.id !== usuarioPerfilId) {
      carregarPerfil();
      mostrarMensagem('A conta mudou. Tente editar a foto novamente.', true);
      return;
    }
    if (!armazenamentoFotoDisponivel) {
      mostrarMensagem(
        'O dado da foto está inválido; foi preservado e não foi substituído.',
        true,
      );
      return;
    }

    const endereco = prompt(
      'Cole o endereço (URL) de uma imagem, começando com http:// ou https://',
    );
    if (!endereco) return;

    const enderecoLimpo = endereco.trim();
    if (!/^https?:\/\/\S+$/i.test(enderecoLimpo)) {
      mostrarMensagem(
        'Informe um endereço que comece com http:// ou https://.',
        true,
      );
      return;
    }

    if (!gravarJson(CHAVE_FOTO + usuarioPerfilId, enderecoLimpo)) {
      mostrarMensagem('Não foi possível salvar a foto neste navegador.', true);
      return;
    }

    mostrarFoto(enderecoLimpo);
    mostrarMensagem('Foto salva para esta conta.');
  });

  campos.nascimento.max = new Date().toISOString().split('T')[0];

  document.addEventListener('bolsojovem:sessao-alterada', carregarPerfil);
  document.addEventListener('bolsojovem:assinatura-alterada', carregarPerfil);
  window.addEventListener('storage', (evento) => {
    if (
      evento.key === CHAVE_SESSAO ||
      evento.key === CHAVE_USUARIOS ||
      (evento.key &&
        (evento.key.startsWith(CHAVE_PERFIL) ||
          evento.key.startsWith(CHAVE_FOTO)))
    ) {
      carregarPerfil();
    }
  });

  carregarPerfil();
})();
