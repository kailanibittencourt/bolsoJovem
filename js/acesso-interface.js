/* Integra o serviço de acesso aos formulários e ao header/menu existentes. */
(() => {
  'use strict';

  const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
  const $$ = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)];
  const CHAVE_SESSAO = 'bolsojovem:sessao:v1';
  let temporizadorExpiracaoPlano;

  function obterEstadoAcesso() {
    const acesso = globalThis.BolsoJovemAcesso;
    if (!acesso) {
      return { usuario: null, nivel: 'visitante', erro: 'Serviço de acesso indisponível.' };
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
        erro: erro.message || 'Não foi possível verificar a sessão.',
      };
    }
  }

  function abrirModalAcesso(idModal) {
    const modal = document.getElementById(idModal);
    if (!modal || modal.open) return;

    const menu = $('#menu-sobreposicao');
    const botaoFechar = $('.menu-fechar', menu || document);

    if (menu && !menu.hidden && botaoFechar) {
      botaoFechar.click();
      window.setTimeout(() => {
        if (!modal.open) modal.showModal();
      }, 320);
      return;
    }

    modal.showModal();
  }

  function obterLinkMenu(menu, trechoTexto) {
    return $$('.menu-link', menu).find((link) =>
      link.textContent.trim().includes(trechoTexto),
    );
  }

  function configurarRecursosPremium(menu, estado) {
    const linkAssinatura = obterLinkMenu(menu, 'Assinar Premium');
    const painel = obterLinkMenu(menu, 'Meu Painel');
    const premium = estado.nivel === 'premium';
    const visitante = !estado.usuario;

    if (painel && linkAssinatura) {
      if (!painel.dataset.destinoOriginal) {
        painel.dataset.destinoOriginal = painel.getAttribute('href');
      }

      painel.classList.toggle('menu-requer-premium', !premium);
      painel.title = premium
        ? ''
        : 'Recurso exclusivo do Premium. Clique para conhecer os planos.';
      painel.href = premium
        ? painel.dataset.destinoOriginal
        : linkAssinatura.getAttribute('href');

      if (!premium) {
        painel.setAttribute(
          'aria-label',
          visitante
            ? 'Meu Painel, recurso Premium. Acesse os planos.'
            : 'Meu Painel, recurso Premium. Assine para acessar.',
        );
      } else {
        painel.removeAttribute('aria-label');
        painel.removeAttribute('title');
      }
    }

    $$('.menu-indisponivel', menu).forEach((item) => {
      const texto = item.textContent.trim();
      const recursoPrevisto =
        texto.includes('Orçamento') || texto.includes('Minhas Metas');
      if (!recursoPrevisto) return;

      if (!premium && linkAssinatura) {
        item.classList.add('menu-requer-premium');
        item.dataset.destinoPlano = linkAssinatura.href;
        item.setAttribute('role', 'link');
        item.setAttribute('tabindex', '0');
        item.setAttribute('aria-disabled', 'false');
        item.setAttribute(
          'aria-label',
          visitante
            ? texto + ', recurso Premium. Acesse os planos.'
            : texto + ', recurso Premium. Assine para acessar.',
        );
        item.title = 'Recurso exclusivo do Premium. Clique para conhecer os planos.';
      } else {
        item.classList.remove('menu-requer-premium');
        delete item.dataset.destinoPlano;
        item.removeAttribute('role');
        item.removeAttribute('tabindex');
        item.removeAttribute('aria-label');
        item.setAttribute('aria-disabled', 'true');
        item.title = 'Página ainda não disponível.';
      }
    });

    if (!menu.dataset.recursosPremiumConfigurados) {
      const abrirPlanos = (evento) => {
        if (evento.type === 'keydown' && !['Enter', ' '].includes(evento.key)) {
          return;
        }

        const recurso = evento.target.closest(
          '.menu-indisponivel[data-destino-plano]',
        );
        if (!recurso) return;

        evento.preventDefault();
        window.location.href = recurso.dataset.destinoPlano;
      };

      menu.addEventListener('click', abrirPlanos);
      menu.addEventListener('keydown', abrirPlanos);
      menu.dataset.recursosPremiumConfigurados = 'true';
    }
  }

  function criarAcaoMenu(secao, atributo, texto, aoClicar) {
    let link = $('[' + atributo + ']', secao);
    if (link) return link;

    link = document.createElement('a');
    link.href = '#';
    link.className = 'menu-link';
    link.setAttribute(atributo, '');
    link.textContent = texto;
    link.addEventListener('click', (evento) => {
      evento.preventDefault();
      aoClicar();
    });
    secao.appendChild(link);
    return link;
  }

  function atualizarMenu(estado) {
    const menu = $('#menu-lateral');
    if (!menu) return;

    const secaoOutros = $('.menu-secao-outros', menu);
    if (!secaoOutros) return;

    const visitante = !estado.usuario;
    const perfil = obterLinkMenu(menu, 'Meu Perfil');
    const configuracoes = obterLinkMenu(menu, 'Configurações');

    if (perfil) perfil.hidden = visitante;
    if (configuracoes) configuracoes.hidden = visitante;
    configurarRecursosPremium(menu, estado);

    const linkPerfil = $('.perfil-header');
    const destinoPerfil = perfil && perfil.href;
    if (linkPerfil) {
      if (visitante) {
        linkPerfil.href = '#';
        linkPerfil.classList.add('abrir-modal');
        linkPerfil.setAttribute('data-modal', 'modal-login');
        linkPerfil.setAttribute('aria-label', 'Entrar na conta');
        linkPerfil.title = 'Entrar na conta';
      } else {
        linkPerfil.href = destinoPerfil || '../pages/perfil.html';
        linkPerfil.classList.remove('abrir-modal');
        linkPerfil.removeAttribute('data-modal');
        linkPerfil.setAttribute('aria-label', 'Meu perfil de ' + estado.usuario.nome);
        linkPerfil.title = estado.usuario.nome;
      }
    }

    const cardPremium = $('.menu-card-premium', menu);
    if (cardPremium && estado.usuario) {
      const titulo = $('strong', cardPremium);
      const texto = $('p', cardPremium);

      if (estado.nivel === 'premium') {
        titulo.textContent = 'Plano Premium ativo';
        texto.textContent = 'Sua conta tem acesso aos recursos Premium.';
      } else {
        titulo.textContent = 'Plano gratuito';
        texto.textContent = 'Conheça os recursos extras do Bolso Jovem.';
      }
    }

    const acaoEntrar = criarAcaoMenu(
      secaoOutros,
      'data-acesso-entrar',
      'Entrar ou criar conta',
      () => abrirModalAcesso('modal-login'),
    );
    acaoEntrar.hidden = !visitante;

    const acaoSair = criarAcaoMenu(
      secaoOutros,
      'data-acesso-sair',
      'Sair',
      () => {
        const acesso = globalThis.BolsoJovemAcesso;
        const saida = acesso.encerrarSessao();
        if (!saida.sucesso) {
          alert(saida.erro || 'Não foi possível encerrar a sessão.');
          return;
        }

        atualizarInterfaceAcesso();
        document.dispatchEvent(new CustomEvent('bolsojovem:sessao-alterada'));

        const botaoFechar = $('.menu-fechar');
        const sobreposicao = $('#menu-sobreposicao');
        if (sobreposicao && !sobreposicao.hidden && botaoFechar) {
          botaoFechar.click();
        }
      },
    );
    acaoSair.hidden = visitante;

    if (estado.erro) {
      menu.setAttribute('data-erro-sessao', 'true');
    } else {
      menu.removeAttribute('data-erro-sessao');
    }
  }

  function agendarRevalidacaoPlano(estado) {
    clearTimeout(temporizadorExpiracaoPlano);

    const fim = estado.usuario?.plano?.fim;
    if (estado.nivel !== 'premium' || !fim) return;

    const instanteFim = Date.parse(fim);
    if (Number.isNaN(instanteFim)) return;

    const tempoRestante = Math.max(instanteFim - Date.now() + 1, 0);
    // Revalida periodicamente também para datas que excedam o limite do timer.
    temporizadorExpiracaoPlano = window.setTimeout(
      atualizarInterfaceAcesso,
      Math.min(tempoRestante, 2147483647),
    );
  }

  function atualizarInterfaceAcesso() {
    const estado = obterEstadoAcesso();
    document.body.dataset.nivelAcesso = estado.nivel;
    atualizarMenu(estado);
    agendarRevalidacaoPlano(estado);

    // Meu Painel é a única página Premium existente no projeto.
    // Visitantes e contas gratuitas podem seguir para a apresentação dos planos.
    if (
      /\/pages\/meuPainel\.html$/i.test(window.location.pathname) &&
      estado.nivel !== 'premium'
    ) {
      const destinoPlanos = new URL(
        '../pages/assinarPremium.html',
        window.location.href,
      );
      window.location.replace(destinoPlanos.href);
    }

    return estado;
  }

  function fecharDialogoDoFormulario(formulario) {
    formulario.reset();
    const dialogo = formulario.closest('dialog');
    if (dialogo && dialogo.open) dialogo.close();
  }

  async function enviarCadastro(formulario) {
    const acesso = globalThis.BolsoJovemAcesso;
    const nome = formulario.querySelector('#nome')?.value.trim() || '';
    const sobrenome = formulario.querySelector('#sobrenome')?.value.trim() || '';
    const resultado = await acesso.cadastrarUsuario({
      nome: [nome, sobrenome].filter(Boolean).join(' '),
      email: formulario.querySelector('#email')?.value || '',
      cpf: formulario.querySelector('#cpf')?.value || '',
      senha: formulario.querySelector('#senha')?.value || '',
    });

    if (!resultado.sucesso) {
      alert(resultado.erro || 'Não foi possível criar a conta.');
      return;
    }

    fecharDialogoDoFormulario(formulario);
    atualizarInterfaceAcesso();
    document.dispatchEvent(new CustomEvent('bolsojovem:sessao-alterada'));
    alert(
      resultado.sessaoIniciada === false
        ? resultado.aviso || 'Conta criada, mas a sessão não foi iniciada.'
        : 'Conta criada e sessão iniciada com sucesso!',
    );
  }

  async function enviarLogin(formulario) {
    const acesso = globalThis.BolsoJovemAcesso;
    const resultado = await acesso.entrar(
      formulario.querySelector('#login-usuario')?.value || '',
      formulario.querySelector('#login-senha')?.value || '',
    );

    if (!resultado.sucesso) {
      alert(resultado.erro || 'Não foi possível entrar na conta.');
      return;
    }

    fecharDialogoDoFormulario(formulario);
    atualizarInterfaceAcesso();
    document.dispatchEvent(new CustomEvent('bolsojovem:sessao-alterada'));
    alert('Login realizado com sucesso!');
  }

  document.addEventListener(
    'submit',
    (evento) => {
      const formulario = evento.target;
      if (!formulario || !['form-cadastro', 'form-login'].includes(formulario.id)) {
        return;
      }

      // Substitui somente as confirmações simuladas de cadastro e login.
      // O formulário e o evento do Novo Registro não são interceptados aqui.
      evento.preventDefault();
      evento.stopImmediatePropagation();

      const operacao =
        formulario.id === 'form-cadastro'
          ? enviarCadastro(formulario)
          : enviarLogin(formulario);

      operacao.catch((erro) => {
        alert(erro.message || 'Ocorreu um erro ao processar o acesso.');
      });
    },
    true,
  );

  document.addEventListener(
    'click',
    (evento) => {
      const acionadorRegistro = evento.target.closest(
        '[data-modal="modal-registro"]',
      );
      if (!acionadorRegistro) return;

      const estado = obterEstadoAcesso();
      if (estado.usuario) return;

      evento.preventDefault();
      evento.stopImmediatePropagation();
      if (estado.erro) {
        alert(estado.erro);
        return;
      }

      abrirModalAcesso('modal-login');
    },
    true,
  );

  window.addEventListener('storage', (evento) => {
    if (
      evento.key === CHAVE_SESSAO ||
      evento.key === 'bolsojovem:usuarios:v1'
    ) {
      atualizarInterfaceAcesso();
    }
  });

  document.addEventListener(
    'bolsojovem:assinatura-alterada',
    atualizarInterfaceAcesso,
  );

  atualizarInterfaceAcesso();
})();
