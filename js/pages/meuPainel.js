(function () {
  'use strict';

  function definirOculto(el, oculto) {
    if (oculto) {
      el.setAttribute('hidden', '');
    } else {
      el.removeAttribute('hidden');
    }
  }

  function trocarFilhos(el, lista) {
    el.innerHTML = '';
    for (const filho of lista) {
      el.appendChild(filho);
    }
  }

  function criarOpcao(texto, valor) {
    const op = document.createElement('option');
    op.textContent = texto;
    op.value = valor;
    return op;
  }

  const BRL = {
    format: (valor) =>
      valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
  };
  const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
  const $$ = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)];

  const BASE = { saldo: 1420.5, receita: 1800, despesa: 1300 };
  const CHART_MAX = 250;
  const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  const SEMANAS = {
    atual: [42, 118, 30, 92, 208, 60, 42],
    anterior: [80, 65, 110, 40, 150, 90, 55],
  };
  const CATEGORIAS = {
    salario: { icone: '💼', cor: 'i-verde' },
    alimentacao: { icone: '🍴', cor: 'i-laranja' },
    transporte: { icone: '🚌', cor: 'i-cinza' },
    lazer: { icone: '📺', cor: 'i-roxo' },
    educacao: { icone: '📖', cor: 'i-azul' },
    outros: { icone: '🧾', cor: 'i-cinza' },
  };

  const CHAVE = 'bolsojovem:transacoes';
  function carregar() {
    try {
      return JSON.parse(localStorage.getItem(CHAVE)) || [];
    } catch (erro) {
      return [];
    }
  }
  function salvar(lista) {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(lista));
    } catch (erro) {}
  }
  let transacoes = carregar(); // {}

  function atualizarResumo() {
    const soma = (tipo) =>
      transacoes
        .filter((t) => t.tipo === tipo)
        .reduce((s, t) => s + t.valor, 0);
    const receita = BASE.receita + soma('receita');
    const despesa = BASE.despesa + soma('despesa');
    const saldo = BASE.saldo + soma('receita') - soma('despesa');

    $('#saldo').textContent = BRL.format(saldo);
    $('#receita').textContent = '+ ' + BRL.format(receita);
    $('#despesa').textContent = '— ' + BRL.format(despesa);
  }

  let semanaAtiva = 'atual';

  function valoresDaSemana(chave) {
    const valores = [...SEMANAS[chave]];
    if (chave !== 'atual') return valores;

    const hoje = new Date();
    const inicio = new Date(hoje);
    inicio.setHours(0, 0, 0, 0);
    inicio.setDate(inicio.getDate() - ((inicio.getDay() + 6) % 7));
    transacoes.forEach((t) => {
      const data = new Date(t.ts);
      if (data >= inicio) valores[(data.getDay() + 6) % 7] += t.valor;
    });
    return valores;
  }

  function desenharGrafico(chave = semanaAtiva) {
    semanaAtiva = chave;
    const area = $('#area-grafico');
    const valores = valoresDaSemana(chave);
    const maior = Math.max(...valores);

    trocarFilhos(
      area,
      valores.map((v, i) => {
        const col = document.createElement('div');
        col.className = 'col' + (v === maior ? ' destaque' : '');
        col.innerHTML = '<div class="b"></div><span></span>';
        $('span', col).textContent = DIAS[i];
        const barra = $('.b', col);
        barra.style.height = '0%';
        barra.title = BRL.format(v);
        setTimeout(() => {
          barra.style.height = Math.min(100, (v / CHART_MAX) * 100) + '%';
        }, 30);
        return col;
      }),
    );
  }

  function configurarAbas(id, aoMudar) {
    const grupo = document.getElementById(id);
    grupo.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      $$('button', grupo).forEach((b) =>
        b.classList.toggle('ativo', b === btn),
      );
      aoMudar(btn);
    });
  }

  let filtro = 'todos';

  function aplicarFiltro() {
    $$('#lista .item').forEach((item) => {
      definirOculto(
        item,
        filtro !== 'todos' && item.getAttribute('data-tipo') !== filtro,
      );
    });
  }

  function rotuloTempo(ts) {
    const dia = (d) => new Date(d).setHours(0, 0, 0, 0);
    const dias = Math.round((dia(Date.now()) - dia(ts)) / 86400000);
    if (dias === 0) {
      return (
        'Hoje, ' +
        new Date(ts).toLocaleTimeString('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    }
    return dias === 1 ? 'Ontem' : dias + ' dias atrás';
  }

  function criarItem(t) {
    const cat = CATEGORIAS[t.cat] || CATEGORIAS.outros;
    const receita = t.tipo === 'receita';
    const li = document.createElement('li');
    li.className = 'item';
    li.setAttribute('data-tipo', t.tipo);
    li.innerHTML = `
    <div class="icone ${cat.cor}">${cat.icone}</div>
    <div class="info"><b></b><small></small></div>
    <span class="valor ${receita ? 'verde' : 'vermelho'}"></span>`;
    $('b', li).textContent = t.desc;
    $('small', li).textContent = rotuloTempo(t.ts);
    $('.valor', li).textContent = (receita ? '+ ' : '— ') + BRL.format(t.valor);
    return li;
  }

  function desenharTransacoes() {
    const lista = $('#lista');
    $$('.item.nova', lista).forEach((el) => el.remove());
    transacoes.forEach((t) => {
      const li = criarItem(t);
      li.classList.add('nova');
      lista.insertBefore(li, lista.firstChild);
    });
    aplicarFiltro();
  }

  function lerValor(texto) {
    const limpo = texto
      .replace('R$', '')
      .replace(/\s/g, '')
      .replace(/\./g, '')
      .replace(',', '.');
    return Number(limpo);
  }
  function lerData(texto) {
    const partes = texto.split('/');
    if (partes.length === 3) {
      const agora = new Date();
      const data = new Date(
        Number(partes[2]),
        Number(partes[1]) - 1,
        Number(partes[0]),
        agora.getHours(),
        agora.getMinutes(),
      );
      if (!isNaN(data)) return data.getTime();
    }
    return Date.now();
  }

  document.addEventListener(
    'submit',
    (evento) => {
      if (evento.target.id !== 'form-registro') return;
      const ativo = $('#form-registro .opcao-tipo.ativo');
      const tipo = ativo
        ? ativo.getAttribute('data-tipo')
        : $('#tipo-lancamento').value;
      const valor = lerValor($('#valor').value);
      const desc = $('#descricao').value.trim();
      if (!desc || !(valor > 0)) return;

      transacoes.push({
        desc,
        valor,
        tipo,
        cat: $('#categoria').value || 'outros',
        ts: lerData($('#data-registro').value),
      });
      salvar(transacoes);
      atualizarTudo();
    },
    true,
  );

  function animarBarras() {
    $$('.barra > i').forEach((barra) => {
      const largura = barra.style.width;
      barra.style.width = '0%';
      setTimeout(() => {
        barra.style.width = largura;
      }, 30);
    });
  }

  function atualizarTudo() {
    atualizarResumo();
    desenharGrafico();
    desenharTransacoes();
  }

  configurarAbas('abas-semana', (btn) =>
    desenharGrafico(btn.getAttribute('data-semana')),
  );
  configurarAbas('abas-tipo', (btn) => {
    filtro = btn.getAttribute('data-tipo');
    aplicarFiltro();
  });

  atualizarTudo();
  animarBarras();
})();
