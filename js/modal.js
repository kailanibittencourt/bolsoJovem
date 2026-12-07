const estaNaSubpastaPages = window.location.pathname.includes('/pages/');
const caminhoBase = estaNaSubpastaPages ? '..' : '.';

const htmlModais = `
  <dialog id="modal-cadastro" class="caixa-modal">
    <button type="button" class="fechar-modal" data-modal="modal-cadastro" aria-label="Fechar modal">X</button>

    <div class="topo-modal">
      <div class="logo-modal">
        <img src="${caminhoBase}/assets/icon/logo.png" alt="Logo Bolso Jovem" />
        <span>Bolso <strong>Jovem</strong></span>
      </div>
      <h2>Crie sua Conta</h2>
    </div>

    <form id="form-cadastro" class="formulario-modal">
      <div class="linha-dupla">
        <div class="campo">
          <label for="nome">Nome</label>
          <input type="text" id="nome" placeholder="Digite seu nome" required />
        </div>

        <div class="campo">
          <label for="sobrenome">Sobrenome</label>
          <input type="text" id="sobrenome" placeholder="Digite seu sobrenome" required />
        </div>
      </div>

      <div class="linha-dupla">
        <div class="campo">
          <label for="cpf">CPF</label>
          <input type="text" id="cpf" placeholder="000.000.000-00" maxlength="14" required />
        </div>

        <div class="campo">
          <label for="nascimento">Data de Nascimento</label>
          <input type="text" id="nascimento" placeholder="DD/MM/AAAA" maxlength="10" required />
        </div>
      </div>

      <div class="campo">
        <label for="email">E-mail</label>
        <input type="email" id="email" placeholder="Digite seu e-mail" required />
      </div>

      <div class="campo">
        <label for="telefone">Telefone</label>
        <input type="tel" id="telefone" placeholder="(00) 00000-0000" maxlength="15" required />
      </div>

      <div class="campo">
        <label for="senha">Senha</label>
        <div class="caixa-senha">
          <input type="password" id="senha" placeholder="••••••••" required />
          <button type="button" class="botao-olho" aria-label="Mostrar ou ocultar senha">
            <img src="${caminhoBase}/assets/icon/olho.svg" alt="Mostrar senha" width="20" height="20" />
          </button>
        </div>
      </div>

      <button type="submit" class="botao-verde">Cadastrar</button>
    </form>

    <div class="rodape-modal">
      <p>
        Já tem uma conta?
        <a href="#" class="trocar-modal" data-fechar="modal-cadastro" data-abrir="modal-login">Entre</a>
      </p>
    </div>
  </dialog>

  <dialog id="modal-login" class="caixa-modal">
    <button type="button" class="fechar-modal" data-modal="modal-login" aria-label="Fechar modal">X</button>

    <div class="topo-modal">
      <div class="logo-modal">
        <img src="${caminhoBase}/assets/icon/logo.png" alt="Logo Bolso Jovem" />
        <span>Bolso <strong>Jovem</strong></span>
      </div>
      <h2>Acesse sua conta</h2>
    </div>

    <form id="form-login" class="formulario-modal">
      <div class="campo">
        <label for="login-usuario">E-mail ou CPF</label>
        <input type="text" id="login-usuario" placeholder="Digite seu e-mail" required />
      </div>

      <div class="campo">
        <label for="login-senha">Senha</label>
        <div class="caixa-senha">
          <input type="password" id="login-senha" placeholder="••••••••" required />
          <button type="button" class="botao-olho" aria-label="Mostrar ou ocultar senha">
            <img src="${caminhoBase}/assets/icon/olho.svg" alt="Mostrar senha" width="20" height="20" />
          </button>
        </div>
      </div>

      <a href="#" class="link-esqueci trocar-modal" data-fechar="modal-login" data-abrir="modal-recuperar">
        Esqueci minha senha
      </a>

      <button type="submit" class="botao-verde botao-largo">Entrar</button>
    </form>

    <div class="rodape-modal">
      <p>
        Não tem conta?
        <a href="#" class="trocar-modal" data-fechar="modal-login" data-abrir="modal-cadastro">Cadastre-se</a>
      </p>
    </div>
  </dialog>

  <dialog id="modal-recuperar" class="caixa-modal">
    <button type="button" class="fechar-modal" data-modal="modal-recuperar" aria-label="Fechar modal">X</button>

    <div class="topo-modal">
      <div class="logo-modal">
        <img src="${caminhoBase}/assets/icon/logo.png" alt="Logo Bolso Jovem" />
        <span>Bolso <strong>Jovem</strong></span>
      </div>
      <h2>Recuperar senha</h2>
      <p class="subtitulo-modal">
        Informe seu e-mail ou CPF cadastrado para receber o link de redefinição.
      </p>
    </div>

    <form id="form-recuperar" class="formulario-modal">
      <div class="campo">
        <label for="recuperar-usuario">E-mail ou CPF</label>
        <input type="text" id="recuperar-usuario" placeholder="Digite seu e-mail ou CPF" required />
      </div>

      <button type="submit" class="botao-verde botao-largo">Enviar instruções</button>
    </form>

    <div class="rodape-modal">
      <p>
        Lembrou a senha?
        <a href="#" class="trocar-modal" data-fechar="modal-recuperar" data-abrir="modal-login">Voltar para o login</a>
      </p>
    </div>
  </dialog>

  <dialog id="modal-registro" class="caixa-modal">
    <button type="button" class="fechar-modal" data-modal="modal-registro" aria-label="Fechar modal">X</button>

    <h3 class="titulo-esquerda">Tipo de Lançamento</h3>

    <div class="seletor-tipo">
      <button type="button" class="opcao-tipo ativo" data-tipo="receita">Receita</button>
      <button type="button" class="opcao-tipo" data-tipo="despesa">Despesa</button>
    </div>

    <form id="form-registro" class="formulario-modal">
      <input type="hidden" id="tipo-lancamento" value="receita" />

      <div class="campo">
        <label for="descricao">Descrição</label>
        <input type="text" id="descricao" placeholder="Ex: Salário, Supermercado" required />
      </div>

      <div class="campo">
        <label for="valor">Valor</label>
        <input type="text" id="valor" placeholder="R$ 0,00" required />
      </div>

      <div class="campo">
        <label for="categoria">Categoria</label>
        <select id="categoria" required>
          <option value="" disabled selected>Selecione uma categoria</option>
          <option value="salario">Salário</option>
          <option value="alimentacao">Alimentação</option>
          <option value="transporte">Transporte</option>
          <option value="lazer">Lazer</option>
          <option value="educacao">Educação</option>
          <option value="outros">Outros</option>
        </select>
      </div>

      <div class="campo">
        <label for="data-registro">Data</label>
        <div class="caixa-data">
          <img src="${caminhoBase}/assets/icon/calendario.svg" alt="" class="icone-calendario" width="18" height="18" />
          <input type="text" id="data-registro" placeholder="DD/MM/AAAA" maxlength="10" required />
        </div>
      </div>

      <div class="acoes-registro">
        <button type="submit" class="botao-salvar">Salvar</button>
        <button type="button" class="botao-cancelar fechar-modal" data-modal="modal-registro">Cancelar</button>
      </div>
    </form>
  </dialog>
`;

if (!document.getElementById('modal-cadastro')) {
  document.body.insertAdjacentHTML('beforeend', htmlModais);
}

document.addEventListener('click', (evento) => {
  const botaoAbrir = evento.target.closest('.abrir-modal');
  if (botaoAbrir) {
    evento.preventDefault();
    const idModal = botaoAbrir.getAttribute('data-modal');
    const modal = document.getElementById(idModal);
    if (modal) modal.showModal();
    return;
  }

  const botaoFechar = evento.target.closest('.fechar-modal');
  if (botaoFechar) {
    const idModal = botaoFechar.getAttribute('data-modal');
    const modal = document.getElementById(idModal);
    if (modal) modal.close();
    return;
  }

  const linkTrocar = evento.target.closest('.trocar-modal');
  if (linkTrocar) {
    evento.preventDefault();
    const idFechar = linkTrocar.getAttribute('data-fechar');
    const idAbrir = linkTrocar.getAttribute('data-abrir');

    const modalAtual = document.getElementById(idFechar);
    const proximoModal = document.getElementById(idAbrir);

    if (modalAtual) modalAtual.close();
    if (proximoModal) proximoModal.showModal();
  }
});

const botoesOlho = document.querySelectorAll('.botao-olho');

botoesOlho.forEach((botao) => {
  botao.addEventListener('click', () => {
    const campoSenha = botao.previousElementSibling;
    campoSenha.type = campoSenha.type === 'password' ? 'text' : 'password';
  });
});

const campoCpf = document.getElementById('cpf');
if (campoCpf) {
  campoCpf.addEventListener('input', () => {
    let valor = campoCpf.value.replace(/\D/g, '');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    campoCpf.value = valor;
  });
}

const campoNascimento = document.getElementById('nascimento');
if (campoNascimento) {
  campoNascimento.addEventListener('input', () => {
    let valor = campoNascimento.value.replace(/\D/g, '');
    valor = valor.replace(/(\d{2})(\d)/, '$1/$2');
    valor = valor.replace(/(\d{2})(\d)/, '$1/$2');
    campoNascimento.value = valor;
  });
}

const campoTelefone = document.getElementById('telefone');
if (campoTelefone) {
  campoTelefone.addEventListener('input', () => {
    let valor = campoTelefone.value.replace(/\D/g, '');
    valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
    valor = valor.replace(/(\d)(\d{4})$/, '$1-$2');
    campoTelefone.value = valor;
  });
}

const campoValor = document.getElementById('valor');
if (campoValor) {
  campoValor.addEventListener('input', () => {
    let valor = campoValor.value.replace(/\D/g, '');

    if (valor === '') {
      campoValor.value = '';
      return;
    }

    campoValor.value = (Number(valor) / 100).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  });
}

const campoDataRegistro = document.getElementById('data-registro');
if (campoDataRegistro) {
  campoDataRegistro.addEventListener('input', () => {
    let valor = campoDataRegistro.value.replace(/\D/g, '');
    valor = valor.replace(/(\d{2})(\d)/, '$1/$2');
    valor = valor.replace(/(\d{2})(\d)/, '$1/$2');
    campoDataRegistro.value = valor;
  });
}

const formCadastro = document.getElementById('form-cadastro');
if (formCadastro) {
  formCadastro.addEventListener('submit', (evento) => {
    evento.preventDefault();
    alert('Conta criada com sucesso no Bolso Jovem!');
    formCadastro.reset();
    document.getElementById('modal-cadastro')?.close();
  });
}

const formLogin = document.getElementById('form-login');
if (formLogin) {
  formLogin.addEventListener('submit', (evento) => {
    evento.preventDefault();
    alert('Login realizado com sucesso!');
    formLogin.reset();
    document.getElementById('modal-login')?.close();
  });
}

const formRecuperar = document.getElementById('form-recuperar');
if (formRecuperar) {
  formRecuperar.addEventListener('submit', (evento) => {
    evento.preventDefault();
    alert(
      'Se os dados estiverem corretos, enviaremos as instruções para o seu e-mail!',
    );
    formRecuperar.reset();
    document.getElementById('modal-recuperar')?.close();
  });
}

const botoesTipo = document.querySelectorAll('.opcao-tipo');
const inputTipo = document.getElementById('tipo-lancamento');

botoesTipo.forEach((botao) => {
  botao.addEventListener('click', () => {
    botoesTipo.forEach((b) => b.classList.remove('ativo'));
    botao.classList.add('ativo');
    if (inputTipo) {
      inputTipo.value = botao.getAttribute('data-tipo');
    }
  });
});

const formRegistro = document.getElementById('form-registro');
if (formRegistro) {
  formRegistro.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const tipo = inputTipo.value;
    const descricao = document.getElementById('descricao').value;
    const valor = campoValor.value;

    alert(
      `Lançamento salvo!\nTipo: ${tipo}\nDescrição: ${descricao}\nValor: ${valor}`,
    );

    formRegistro.reset();
    inputTipo.value = 'receita';
    botoesTipo.forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tipo') === 'receita');
    });

    document.getElementById('modal-registro')?.close();
  });
}

const botaoMenu = document.querySelector('.menu-hamburguer-header');
const menuSobreposicao = document.getElementById('menu-sobreposicao');
const menuLateral = document.getElementById('menu-lateral');
const botaoFecharMenu = document.querySelector('.menu-fechar');

if (botaoMenu && menuSobreposicao && menuLateral && botaoFecharMenu) {
  let rolagemAnterior = '';

  function abrirMenu() {
    if (!menuSobreposicao.hidden) return;

    rolagemAnterior = document.body.style.overflow;
    menuSobreposicao.hidden = false;
    document.body.style.overflow = 'hidden';
    botaoMenu.setAttribute('aria-expanded', 'true');

    requestAnimationFrame(() => {
      menuSobreposicao.classList.add('menu-visivel');
      menuLateral.focus();
    });
  }

  function fecharMenu() {
    if (menuSobreposicao.hidden) return;

    menuSobreposicao.classList.remove('menu-visivel');
    document.body.style.overflow = rolagemAnterior;
    botaoMenu.setAttribute('aria-expanded', 'false');

    setTimeout(() => {
      if (!menuSobreposicao.classList.contains('menu-visivel')) {
        menuSobreposicao.hidden = true;
        botaoMenu.focus();
      }
    }, 300);
  }

  botaoMenu.addEventListener('click', abrirMenu);
  botaoFecharMenu.addEventListener('click', fecharMenu);

  menuSobreposicao.addEventListener('click', (evento) => {
    if (evento.target === menuSobreposicao) {
      fecharMenu();
    }
  });

  const linksModalMenu = menuLateral.querySelectorAll('.abrir-modal');
  linksModalMenu.forEach((link) => {
    link.addEventListener('click', fecharMenu);
  });

  document.addEventListener('keydown', (evento) => {
    if (menuSobreposicao.hidden) return;

    if (evento.key === 'Escape') {
      evento.preventDefault();
      fecharMenu();
      return;
    }

    if (evento.key === 'Tab') {
      const elementosFocaveis = menuLateral.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      const primeiroElemento = elementosFocaveis[0];
      const ultimoElemento = elementosFocaveis[elementosFocaveis.length - 1];

      if (evento.shiftKey && document.activeElement === primeiroElemento) {
        evento.preventDefault();
        ultimoElemento.focus();
      } else if (
        !evento.shiftKey &&
        document.activeElement === ultimoElemento
      ) {
        evento.preventDefault();
        primeiroElemento.focus();
      }
    }
  });
}
