/*
 * Acesso acadêmico do Bolso Jovem.
 *
 * Este arquivo mantém usuários e uma sessão simulada no localStorage.
 * Não use dados reais: todo o conteúdo do navegador pode ser lido ou alterado
 * pela própria pessoa que o utiliza. Isto não substitui autenticação real.
 */
(() => {
  'use strict';

  const CHAVE_USUARIOS = 'bolsojovem:usuarios:v1';
  const CHAVE_SESSAO = 'bolsojovem:sessao:v1';
  const PREFIXO_REGISTROS = 'bolsojovem:registros:v1:';
  const ITERACOES_HASH = 120000;
  const TAMANHO_SALT = 16;
  const TAMANHO_HASH = 256;

  const ESTADOS_ASSINATURA = [
    'inativa',
    'ativa',
    'teste',
    'cancelada',
    'expirada',
  ];

  function resultadoComFalha(mensagem) {
    return { sucesso: false, erro: mensagem };
  }

  function erroDeArmazenamento(mensagem) {
    return new Error(mensagem);
  }

  // Lê JSON sem apagar ou substituir o valor caso ele esteja corrompido.
  function lerJson(chave) {
    let texto;

    try {
      texto = localStorage.getItem(chave);
    } catch (erro) {
      throw erroDeArmazenamento(
        'O navegador não permitiu ler os dados salvos.',
      );
    }

    if (texto === null) {
      return null;
    }

    try {
      return JSON.parse(texto);
    } catch (erro) {
      throw erroDeArmazenamento(
        'Os dados salvos estão inválidos. Eles foram preservados e não foram alterados.',
      );
    }
  }

  function gravarJson(chave, valor) {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
      return true;
    } catch (erro) {
      throw erroDeArmazenamento(
        'Não foi possível salvar os dados neste navegador.',
      );
    }
  }

  function objetoValido(valor) {
    return valor !== null && typeof valor === 'object' && !Array.isArray(valor);
  }

  function dataValida(valor) {
    return typeof valor === 'string' && !Number.isNaN(Date.parse(valor));
  }

  // Confere o Base64 canônico e o tamanho esperado antes de decodificá-lo.
  function base64ComTamanhoValido(texto, tamanhoEsperado) {
    if (typeof texto !== 'string' || texto.length === 0) {
      return false;
    }

    try {
      const bytes = bytesDeBase64(texto);
      return (
        bytes.length === tamanhoEsperado &&
        base64DeBytes(bytes) === texto
      );
    } catch (erro) {
      return false;
    }
  }

  function credencialValida(credencial) {
    return (
      objetoValido(credencial) &&
      credencial.algoritmo === 'PBKDF2-SHA-256' &&
      base64ComTamanhoValido(credencial.salt, TAMANHO_SALT) &&
      base64ComTamanhoValido(credencial.hash, TAMANHO_HASH / 8)
    );
  }

  function usuarioValido(usuario) {
    if (!objetoValido(usuario) || !objetoValido(usuario.credencial)) {
      return false;
    }

    const assinatura = usuario.assinatura;
    const credencial = usuario.credencial;

    return (
      typeof usuario.id === 'string' &&
      usuario.id.length > 0 &&
      typeof usuario.nome === 'string' &&
      usuario.nome.length > 0 &&
      typeof usuario.email === 'string' &&
      usuario.email.length > 0 &&
      typeof usuario.cpf === 'string' &&
      /^\d{11}$/.test(usuario.cpf) &&
      dataValida(usuario.criadoEm) &&
      credencialValida(credencial) &&
      objetoValido(assinatura) &&
      ['gratuito', 'premium'].includes(assinatura.plano) &&
      ESTADOS_ASSINATURA.includes(assinatura.status) &&
      (assinatura.fim === null || dataValida(assinatura.fim))
    );
  }

  function lerUsuarios() {
    const registro = lerJson(CHAVE_USUARIOS);

    if (registro === null) {
      return [];
    }

    if (
      !objetoValido(registro) ||
      registro.versao !== 1 ||
      !Array.isArray(registro.usuarios) ||
      !registro.usuarios.every(usuarioValido)
    ) {
      throw erroDeArmazenamento(
        'A lista de usuários está inválida. Ela foi preservada e não foi alterada.',
      );
    }

    return registro.usuarios;
  }

  function salvarUsuarios(usuarios) {
    gravarJson(CHAVE_USUARIOS, { versao: 1, usuarios });
  }

  function chaveRegistrosDoUsuario(usuarioId) {
    return PREFIXO_REGISTROS + usuarioId;
  }

  function registroValido(registro) {
    if (!objetoValido(registro)) {
      return false;
    }

    const idValido =
      (typeof registro.id === 'string' && registro.id.trim().length > 0) ||
      (typeof registro.id === 'number' && Number.isFinite(registro.id));
    const dataCorresponde =
      typeof registro.data === 'string' &&
      /^(\d{4})-(\d{2})-(\d{2})$/.exec(registro.data);

    if (!idValido || !dataCorresponde) {
      return false;
    }

    const ano = Number(dataCorresponde[1]);
    const mes = Number(dataCorresponde[2]);
    const dia = Number(dataCorresponde[3]);
    const data = new Date(Date.UTC(ano, mes - 1, dia));
    const dataValidaNoCalendario =
      data.getUTCFullYear() === ano &&
      data.getUTCMonth() === mes - 1 &&
      data.getUTCDate() === dia;

    return (
      typeof registro.descricao === 'string' &&
      registro.descricao.trim().length > 0 &&
      typeof registro.valor === 'number' &&
      Number.isFinite(registro.valor) &&
      registro.valor > 0 &&
      ['receita', 'despesa'].includes(registro.tipo) &&
      typeof registro.categoria === 'string' &&
      registro.categoria.trim().length > 0 &&
      dataValidaNoCalendario
    );
  }

  function lerRegistrosDoUsuario(usuarioId) {
    const registroSalvo = lerJson(chaveRegistrosDoUsuario(usuarioId));

    if (registroSalvo === null) {
      return [];
    }

    if (
      !objetoValido(registroSalvo) ||
      registroSalvo.versao !== 1 ||
      !Array.isArray(registroSalvo.registros) ||
      !registroSalvo.registros.every(registroValido)
    ) {
      throw erroDeArmazenamento(
        'A lista de registros está inválida. Ela foi preservada e não foi alterada.',
      );
    }

    const ids = registroSalvo.registros.map((registro) => String(registro.id));
    if (new Set(ids).size !== ids.length) {
      throw erroDeArmazenamento(
        'A lista contém identificadores repetidos. Ela foi preservada e não foi alterada.',
      );
    }

    return registroSalvo.registros;
  }

  function salvarRegistrosDoUsuario(usuarioId, registros) {
    gravarJson(chaveRegistrosDoUsuario(usuarioId), {
      versao: 1,
      registros,
    });
  }

  function lerSessao() {
    const sessao = lerJson(CHAVE_SESSAO);

    if (sessao === null) {
      return null;
    }

    if (
      !objetoValido(sessao) ||
      sessao.versao !== 1 ||
      typeof sessao.usuarioId !== 'string' ||
      sessao.usuarioId.length === 0 ||
      !dataValida(sessao.criadaEm)
    ) {
      throw erroDeArmazenamento(
        'A sessão salva está inválida. Ela foi preservada e não foi alterada.',
      );
    }

    return sessao;
  }

  function normalizarEmail(email) {
    return typeof email === 'string' ? email.trim().toLowerCase() : '';
  }

  function normalizarCpf(cpf) {
    return typeof cpf === 'string' ? cpf.replace(/\D/g, '') : '';
  }

  function base64DeBytes(bytes) {
    let texto = '';
    bytes.forEach((byte) => {
      texto += String.fromCharCode(byte);
    });
    return btoa(texto);
  }

  function bytesDeBase64(texto) {
    const binario = atob(texto);
    return Uint8Array.from(binario, (caractere) => caractere.charCodeAt(0));
  }

  function obterCrypto() {
    if (
      !globalThis.crypto ||
      !globalThis.crypto.subtle ||
      !globalThis.crypto.getRandomValues
    ) {
      throw erroDeArmazenamento(
        'A criptografia do navegador não está disponível. Abra o projeto em localhost e tente novamente.',
      );
    }

    return globalThis.crypto;
  }

  function gerarId() {
    const bytes = new Uint8Array(16);
    obterCrypto().getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;

    const hexadecimal = Array.from(bytes, (byte) =>
      byte.toString(16).padStart(2, '0'),
    ).join('');

    return [
      hexadecimal.slice(0, 8),
      hexadecimal.slice(8, 12),
      hexadecimal.slice(12, 16),
      hexadecimal.slice(16, 20),
      hexadecimal.slice(20),
    ].join('-');
  }

  async function gerarCredencial(senha) {
    const cryptoApi = obterCrypto();
    const salt = new Uint8Array(TAMANHO_SALT);
    cryptoApi.getRandomValues(salt);

    const chave = await cryptoApi.subtle.importKey(
      'raw',
      new TextEncoder().encode(senha),
      'PBKDF2',
      false,
      ['deriveBits'],
    );

    const bits = await cryptoApi.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt,
        iterations: ITERACOES_HASH,
        hash: 'SHA-256',
      },
      chave,
      TAMANHO_HASH,
    );

    return {
      algoritmo: 'PBKDF2-SHA-256',
      salt: base64DeBytes(salt),
      hash: base64DeBytes(new Uint8Array(bits)),
    };
  }

  async function credencialConfere(senha, credencial) {
    if (!credencialValida(credencial)) {
      return false;
    }

    const cryptoApi = obterCrypto();
    const salt = bytesDeBase64(credencial.salt);
    const hashEsperado = bytesDeBase64(credencial.hash);

    const chave = await cryptoApi.subtle.importKey(
      'raw',
      new TextEncoder().encode(senha),
      'PBKDF2',
      false,
      ['deriveBits'],
    );

    const bits = await cryptoApi.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt,
        iterations: ITERACOES_HASH,
        hash: 'SHA-256',
      },
      chave,
      TAMANHO_HASH,
    );

    const hashInformado = new Uint8Array(bits);
    if (hashInformado.length !== hashEsperado.length) {
      return false;
    }

    let diferenca = 0;
    hashInformado.forEach((byte, indice) => {
      diferenca |= byte ^ hashEsperado[indice];
    });

    return diferenca === 0;
  }

  function usuarioPublico(usuario) {
    return {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      criadoEm: usuario.criadoEm,
      plano: {
        nome: usuario.assinatura.plano,
        status: usuario.assinatura.status,
        fim: usuario.assinatura.fim,
      },
    };
  }

  function criarSessao(usuarioId) {
    gravarJson(CHAVE_SESSAO, {
      versao: 1,
      usuarioId,
      criadaEm: new Date().toISOString(),
    });
  }

  function usuarioDaSessao(usuarios, sessao) {
    if (!sessao) {
      return null;
    }

    const usuario = usuarios.find((item) => item.id === sessao.usuarioId);
    return usuario || null;
  }

  // Resolve novamente a sessão em cada operação, sem manter usuário em memória.
  function obterUsuarioAutenticado() {
    const usuarios = lerUsuarios();
    const sessao = lerSessao();
    return usuarioDaSessao(usuarios, sessao);
  }

  function listarRegistrosDoUsuario() {
    try {
      const usuario = obterUsuarioAutenticado();
      if (!usuario) {
        return resultadoComFalha('Entre na sua conta para consultar os registros.');
      }

      return {
        sucesso: true,
        registros: lerRegistrosDoUsuario(usuario.id),
      };
    } catch (erro) {
      return resultadoComFalha(
        erro.message || 'Não foi possível consultar os registros.',
      );
    }
  }

  function adicionarRegistro(dados) {
    try {
      const usuario = obterUsuarioAutenticado();
      if (!usuario) {
        return resultadoComFalha('Entre na sua conta para adicionar registros.');
      }
      if (!objetoValido(dados)) {
        return resultadoComFalha('Informe os dados do registro.');
      }

      const registro = { ...dados };
      if (Object.prototype.hasOwnProperty.call(registro, 'id')) {
        const idValido =
          (typeof registro.id === 'string' && registro.id.trim().length > 0) ||
          (typeof registro.id === 'number' && Number.isFinite(registro.id));
        if (!idValido) {
          return resultadoComFalha('O identificador do registro é inválido.');
        }
      } else {
        registro.id = gerarId();
      }

      if (!registroValido(registro)) {
        return resultadoComFalha(
          'Registro inválido. Confira descrição, valor, tipo, categoria e data (AAAA-MM-DD).',
        );
      }

      const registros = lerRegistrosDoUsuario(usuario.id);
      if (
        registros.some((item) => String(item.id) === String(registro.id))
      ) {
        return resultadoComFalha('Já existe um registro com esse identificador.');
      }

      registros.push(registro);
      salvarRegistrosDoUsuario(usuario.id, registros);
      return { sucesso: true, registro };
    } catch (erro) {
      return resultadoComFalha(
        erro.message || 'Não foi possível adicionar o registro.',
      );
    }
  }

  function excluirRegistro(identificador) {
    try {
      const usuario = obterUsuarioAutenticado();
      if (!usuario) {
        return resultadoComFalha('Entre na sua conta para excluir registros.');
      }
      const idValido =
        (typeof identificador === 'string' && identificador.trim().length > 0) ||
        (typeof identificador === 'number' && Number.isFinite(identificador));
      if (!idValido) {
        return resultadoComFalha('Informe um identificador de registro válido.');
      }

      const registros = lerRegistrosDoUsuario(usuario.id);
      const indice = registros.findIndex(
        (registro) => String(registro.id) === String(identificador),
      );
      if (indice === -1) {
        return resultadoComFalha('Registro não encontrado nesta conta.');
      }

      registros.splice(indice, 1);
      salvarRegistrosDoUsuario(usuario.id, registros);
      return { sucesso: true };
    } catch (erro) {
      return resultadoComFalha(
        erro.message || 'Não foi possível excluir o registro.',
      );
    }
  }

  function atualizarAssinaturaAtual(dados) {
    try {
      if (!objetoValido(dados)) {
        return resultadoComFalha('Informe os dados da assinatura.');
      }

      const camposPermitidos = ['plano', 'status', 'fim'];
      if (
        Object.keys(dados).some((campo) => !camposPermitidos.includes(campo)) ||
        !camposPermitidos.every((campo) =>
          Object.prototype.hasOwnProperty.call(dados, campo),
        )
      ) {
        return resultadoComFalha(
          'Informe somente plano, status e fim da assinatura. A conta é identificada pela sessão atual.',
        );
      }

      if (!['gratuito', 'premium'].includes(dados.plano)) {
        return resultadoComFalha('O plano informado é inválido.');
      }
      if (!ESTADOS_ASSINATURA.includes(dados.status)) {
        return resultadoComFalha('O status da assinatura é inválido.');
      }
      if (dados.fim !== null && !dataValida(dados.fim)) {
        return resultadoComFalha(
          'Informe uma data de validade válida ou null.',
        );
      }

      const usuarios = lerUsuarios();
      const sessao = lerSessao();
      const usuarioAtual = usuarioDaSessao(usuarios, sessao);
      if (!usuarioAtual) {
        return resultadoComFalha(
          'Entre na sua conta para atualizar a assinatura.',
        );
      }

      const indiceUsuario = usuarios.findIndex(
        (usuario) => usuario.id === usuarioAtual.id,
      );
      if (indiceUsuario === -1) {
        return resultadoComFalha(
          'A conta da sessão não foi encontrada. Nenhum dado foi alterado.',
        );
      }

      const usuarioAtualizado = {
        ...usuarioAtual,
        assinatura: {
          ...usuarioAtual.assinatura,
          plano: dados.plano,
          status: dados.status,
          fim: dados.fim,
        },
      };

      usuarios[indiceUsuario] = usuarioAtualizado;
      salvarUsuarios(usuarios);

      const usuarioPublicoAtualizado = usuarioPublico(usuarioAtualizado);
      const nivel = obterNivelAcesso();

      if (typeof document !== 'undefined') {
        document.dispatchEvent(
          new CustomEvent('bolsojovem:assinatura-alterada', {
            detail: { usuarioId: usuarioAtualizado.id, nivel },
          }),
        );
      }

      return {
        sucesso: true,
        usuario: usuarioPublicoAtualizado,
        nivel,
      };
    } catch (erro) {
      return resultadoComFalha(
        erro.message || 'Não foi possível atualizar a assinatura.',
      );
    }
  }

  async function cadastrarUsuario(dados) {
    try {
      if (!objetoValido(dados)) {
        return resultadoComFalha('Informe os dados para criar a conta.');
      }

      const nome = typeof dados.nome === 'string' ? dados.nome.trim() : '';
      const email = normalizarEmail(dados.email);
      const cpf = normalizarCpf(dados.cpf);
      const senha = typeof dados.senha === 'string' ? dados.senha : '';

      if (!nome) return resultadoComFalha('Informe o nome.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return resultadoComFalha('Informe um e-mail válido.');
      }
      if (!/^\d{11}$/.test(cpf)) {
        return resultadoComFalha('Informe um CPF de demonstração com 11 dígitos.');
      }
      if (senha.length < 8) {
        return resultadoComFalha('Use uma senha de demonstração com ao menos 8 caracteres.');
      }

      const usuarios = lerUsuarios();
      // Ler a sessão preserva a validação do formato, mas uma sessão órfã
      // não impede o cadastro de uma nova conta.
      lerSessao();

      if (usuarios.some((usuario) => usuario.email === email)) {
        return resultadoComFalha('Já existe uma conta com esse e-mail.');
      }
      if (usuarios.some((usuario) => usuario.cpf === cpf)) {
        return resultadoComFalha('Já existe uma conta com esse CPF.');
      }

      const usuario = {
        id: gerarId(),
        nome,
        email,
        cpf,
        criadoEm: new Date().toISOString(),
        credencial: await gerarCredencial(senha),
        assinatura: {
          plano: 'gratuito',
          status: 'inativa',
          fim: null,
        },
      };

      usuarios.push(usuario);
      salvarUsuarios(usuarios);

      try {
        criarSessao(usuario.id);
        return { sucesso: true, usuario: usuarioPublico(usuario) };
      } catch (erro) {
        // A conta continua criada; não apagamos dados se a sessão falhar.
        return {
          sucesso: true,
          usuario: usuarioPublico(usuario),
          sessaoIniciada: false,
          aviso: 'Conta criada, mas não foi possível iniciar a sessão neste navegador.',
        };
      }
    } catch (erro) {
      return resultadoComFalha(erro.message || 'Não foi possível criar a conta.');
    }
  }

  async function entrar(identificador, senha) {
    try {
      const valor = typeof identificador === 'string' ? identificador.trim() : '';
      const senhaInformada = typeof senha === 'string' ? senha : '';

      if (!valor || !senhaInformada) {
        return resultadoComFalha('Informe seu e-mail ou CPF e a senha de demonstração.');
      }

      const usuarios = lerUsuarios();
      // Classifica primeiro o identificador e consulta apenas esse campo.
      let usuario = null;
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
        const email = normalizarEmail(valor);
        usuario = usuarios.find((item) => item.email === email) || null;
      } else if (/^[\d.\-\s]+$/.test(valor)) {
        const cpf = normalizarCpf(valor);
        if (/^\d{11}$/.test(cpf)) {
          usuario = usuarios.find((item) => item.cpf === cpf) || null;
        }
      }

      if (!usuario || !(await credencialConfere(senhaInformada, usuario.credencial))) {
        return resultadoComFalha('E-mail, CPF ou senha incorretos.');
      }

      criarSessao(usuario.id);
      return { sucesso: true, usuario: usuarioPublico(usuario) };
    } catch (erro) {
      return resultadoComFalha(erro.message || 'Não foi possível iniciar a sessão.');
    }
  }

  function encerrarSessao() {
    try {
      localStorage.removeItem(CHAVE_SESSAO);
      return { sucesso: true };
    } catch (erro) {
      return resultadoComFalha('Não foi possível encerrar a sessão neste navegador.');
    }
  }

  function obterUsuarioAtual() {
    const usuarios = lerUsuarios();
    const sessao = lerSessao();
    const usuario = usuarioDaSessao(usuarios, sessao);
    return usuario ? usuarioPublico(usuario) : null;
  }

  function estaConectado() {
    return obterUsuarioAtual() !== null;
  }

  function obterNivelAcesso() {
    const usuario = obterUsuarioAtual();
    if (!usuario) {
      return 'visitante';
    }

    const plano = usuario.plano;
    const planoPremium = plano.nome === 'premium';
    const statusAtivo = plano.status === 'ativa' || plano.status === 'teste';
    const dentroDoPrazo = !plano.fim || Date.parse(plano.fim) > Date.now();

    return planoPremium && statusAtivo && dentroDoPrazo
      ? 'premium'
      : 'gratuito';
  }

  globalThis.BolsoJovemAcesso = Object.freeze({
    cadastrarUsuario,
    entrar,
    encerrarSessao,
    obterUsuarioAtual,
    estaConectado,
    obterNivelAcesso,
    atualizarAssinaturaAtual,
    listarRegistrosDoUsuario,
    adicionarRegistro,
    excluirRegistro,
  });
})();
