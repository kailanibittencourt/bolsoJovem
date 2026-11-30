// =========================================================================
// 1. CARREGAMENTO DO HEADER E FOOTER DA PASTA "componentes"
// =========================================================================
async function carregarComponente(seletor, caminhoArquivo) {
  const container = document.querySelector(seletor);
  if (!container) return;

  try {
    const resposta = await fetch(caminhoArquivo);
    if (!resposta.ok) {
      throw new Error(`Não foi possível carregar ${caminhoArquivo}`);
    }
    container.innerHTML = await resposta.text();
    configurarRotaMenuHamburguer();
  } catch (erro) {
    console.warn(
      `Aviso: ${erro.message}. Use um servidor local (ex.: Live Server) para carregar arquivos externos.`
    );
  }
}

// =========================================================================
// 2. VÍNCULO COM O MENU HAMBÚRGUER
// =========================================================================
function configurarRotaMenuHamburguer() {
  const linksMetas = document.querySelectorAll(
    'a[href*="metas"], button[data-rota="metas"], [data-menu-item="metas"]'
  );

  linksMetas.forEach((item) => {
    if (item.tagName === "A" && item.getAttribute("href") === "#metas") {
      item.setAttribute("href", "metas.html");
    }
    item.classList.add("is-active-route");
  });
}

// =========================================================================
// 3. CONTROLE DO MODAL "NOVA META"
// =========================================================================
const modal = document.getElementById("modal-nova-meta");
const botoesAbrirModal = document.querySelectorAll(".js-abrir-modal");
const btnCancelarModal = document.getElementById("btn-cancelar-modal");
const formNovaMeta = document.getElementById("form-nova-meta");

function abrirModal() {
  if (!modal) return;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-aberto");

  const inputNome = document.getElementById("nome-meta");
  if (inputNome) inputNome.focus();
}

function fecharModal() {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-aberto");
}

botoesAbrirModal.forEach((botao) => {
  botao.addEventListener("click", abrirModal);
});

if (btnCancelarModal) {
  btnCancelarModal.addEventListener("click", fecharModal);
}

if (modal) {
  modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
      fecharModal();
    }
  });
}

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && modal && modal.classList.contains("is-open")) {
    fecharModal();
  }
});

// =========================================================================
// 4. SALVAR NOVA META E ATUALIZAR A TELA PRINCIPAL
// =========================================================================
function formatarMoedaBR(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: valor % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  });
}

if (formNovaMeta) {
  formNovaMeta.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = document.getElementById("nome-meta").value.trim();
    const dataAlvo = document.getElementById("data-meta").value;
    const categoria = document.getElementById("categoria-meta").value;
    const valorDesejado = parseFloat(document.getElementById("valor-desejado").value) || 1;
    const valorMensal = parseFloat(document.getElementById("valor-mensal").value) || 0;
    const descricao = document.getElementById("descricao-meta").value.trim();

    if (!nome) return;

    const porcentagem = Math.max(
      0,
      Math.min(100, Math.round((valorMensal / valorDesejado) * 100))
    );

    const mesesEstimados =
      valorMensal > 0 ? Math.max(1, Math.ceil(valorDesejado / valorMensal)) : null;

    const listaMetas = document.getElementById("lista-metas");
    if (listaMetas) {
      const novoCard = document.createElement("article");
      novoCard.className = "meta-card";
      novoCard.setAttribute("data-progresso", porcentagem);

      novoCard.innerHTML = `
        <div class="meta-card__header">
          <div class="meta-card__info">
            <span class="meta-card__icone">
              <!-- [ÍCONE PRONTO] Ícone exibido no card da nova meta criada -->
              <img src="assets/icones/icone-alvo-meta.svg" alt="${categoria || nome}" />
            </span>
            <div>
              <h3>${nome}</h3>
              <p class="meta-card__valores">
                ${formatarMoedaBR(valorMensal)}/mês • Alvo: ${formatarMoedaBR(valorDesejado)}${categoria ? ` • ${categoria}` : ""}
              </p>
            </div>
          </div>
          <span class="badge-progresso badge-progresso--suave">${porcentagem}%</span>
        </div>

        <div class="barra-progresso" role="progressbar" aria-valuenow="${porcentagem}" aria-valuemin="0" aria-valuemax="100">
          <div class="barra-progresso__preenchimento" style="width: ${porcentagem}%;"></div>
        </div>

        ${
          mesesEstimados || dataAlvo
            ? `<div class="meta-card__previsao">
                 <img src="assets/icones/icone-calendario.svg" alt="" class="icon-xs" />
                 <span>${
                   mesesEstimados
                     ? `Previsão: ${mesesEstimados} ${mesesEstimados === 1 ? "mês" : "meses"}`
                     : `Data alvo: ${dataAlvo.split("-").reverse().join("/")}`
                 }${descricao ? ` — ${descricao}` : ""}</span>
               </div>`
            : ""
        }
      `;

      listaMetas.appendChild(novoCard);
    }

    const contadorMetas = document.getElementById("total-metas-ativas");
    if (contadorMetas) {
      const atual = parseInt(contadorMetas.textContent, 10) || 0;
      contadorMetas.textContent = String(atual + 1);
    }

    formNovaMeta.reset();
    fecharModal();
  });
}

// =========================================================================
// 5. INICIALIZAÇÃO
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  carregarComponente("#header-container", "componentes/header.html");
  carregarComponente("#footer-container", "componentes/footer.html");
  configurarRotaMenuHamburguer();
});