/*
 * Preparação explícita da conta fictícia do Bolso Jovem.
 * Este arquivo não executa a preparação ao ser carregado.
 */
(() => {
  'use strict';

  const CONTA_DEMONSTRACAO = {
    nome: 'Usuário de Demonstração',
    email: 'demo@bolsojovem.com',
    // CPF fictício informado anteriormente para os testes do projeto.
    cpf: '12345678901',
  };

  // IDs fixos permitem reconhecer os mesmos dados em uma preparação repetida.
  const REGISTROS_DEMONSTRACAO = [
    {
      id: 'demo-registro-001',
      descricao: 'Salário',
      valor: 2500,
      tipo: 'receita',
      categoria: 'salario',
      data: '2026-11-03',
    },
    {
      id: 'demo-registro-002',
      descricao: 'Freelance de design',
      valor: 650,
      tipo: 'receita',
      categoria: 'outros',
      data: '2026-11-08',
    },
    {
      id: 'demo-registro-003',
      descricao: 'Alimentação do mês',
      valor: 450,
      tipo: 'despesa',
      categoria: 'alimentacao',
      data: '2026-11-05',
    },
    {
      id: 'demo-registro-004',
      descricao: 'Transporte',
      valor: 220,
      tipo: 'despesa',
      categoria: 'transporte',
      data: '2026-11-07',
    },
    {
      id: 'demo-registro-005',
      descricao: 'Lazer do mês',
      valor: 180,
      tipo: 'despesa',
      categoria: 'lazer',
      data: '2026-11-09',
    },
    {
      id: 'demo-registro-006',
      descricao: 'Material de estudo',
      valor: 135.9,
      tipo: 'despesa',
      categoria: 'educacao',
      data: '2026-11-11',
    },
    {
      id: 'demo-registro-007',
      descricao: 'Internet',
      valor: 99.9,
      tipo: 'despesa',
      categoria: 'outros',
      data: '2026-11-13',
    },
    {
      id: 'demo-registro-008',
      descricao: 'Mercado',
      valor: 186.4,
      tipo: 'despesa',
      categoria: 'alimentacao',
      data: '2026-11-16',
    },
    {
      id: 'demo-registro-009',
      descricao: 'Passagem de ônibus',
      valor: 48,
      tipo: 'despesa',
      categoria: 'transporte',
      data: '2026-11-19',
    },
    {
      id: 'demo-registro-010',
      descricao: 'Livro',
      valor: 64.9,
      tipo: 'despesa',
      categoria: 'educacao',
      data: '2026-11-21',
    },
    {
      id: 'demo-registro-011',
      descricao: 'Assinatura de música',
      valor: 21.9,
      tipo: 'despesa',
      categoria: 'lazer',
      data: '2026-10-24',
    },
    {
      id: 'demo-registro-012',
      descricao: 'Presente de aniversário',
      valor: 110,
      tipo: 'despesa',
      categoria: 'outros',
      data: '2026-10-28',
    },
  ];

  function resultadoComFalha(mensagem) {
    return { sucesso: false, erro: mensagem };
  }

  function mesmoConteudo(registroExistente, registroEsperado) {
    const chavesExistentes = Object.keys(registroExistente).sort();
    const chavesEsperadas = Object.keys(registroEsperado).sort();

    if (chavesExistentes.length !== chavesEsperadas.length) {
      return false;
    }

    return chavesEsperadas.every(
      (chave, indice) =>
        chave === chavesExistentes[indice] &&
        registroExistente[chave] === registroEsperado[chave],
    );
  }

  function inserirRegistrosFaltantes(acesso) {
    const consulta = acesso.listarRegistrosDoUsuario();
    if (!consulta.sucesso) {
      throw new Error(consulta.erro || 'Não foi possível consultar os registros.');
    }

    const registrosExistentes = consulta.registros;
    let adicionados = 0;
    let jaPreparados = 0;

    for (const registroEsperado of REGISTROS_DEMONSTRACAO) {
      const registroExistente = registrosExistentes.find(
        (registro) => String(registro.id) === String(registroEsperado.id),
      );

      if (registroExistente) {
        if (!mesmoConteudo(registroExistente, registroEsperado)) {
          throw new Error(
            'Conflito no identificador ' +
              registroEsperado.id +
              '. O registro existente foi preservado; nenhum dado foi substituído.',
          );
        }

        jaPreparados += 1;
        continue;
      }

      const inclusao = acesso.adicionarRegistro(registroEsperado);
      if (!inclusao.sucesso) {
        throw new Error(
          inclusao.erro ||
            'Não foi possível adicionar o registro ' + registroEsperado.id + '.',
        );
      }

      // Mantém a cópia local atualizada durante esta execução.
      registrosExistentes.push(inclusao.registro);
      adicionados += 1;
    }

    return { adicionados, jaPreparados };
  }

  async function prepararContaDemonstracao() {
    const acesso = globalThis.BolsoJovemAcesso;
    if (!acesso) {
      const resultado = resultadoComFalha(
        'Carregue js/acesso.js antes de preparar a conta de demonstração.',
      );
      console.error(resultado.erro);
      return resultado;
    }

    let usuarioDemonstracaoId = null;
    let sessaoTemporariaCriada = false;
    let resultado = resultadoComFalha(
      'A preparação da conta de demonstração não foi concluída.',
    );

    try {
      if (acesso.estaConectado()) {
        resultado = resultadoComFalha(
          'Encerre a sessão atual antes de preparar a conta de demonstração. Nenhum dado foi alterado.',
        );
      } else {
        const senha = globalThis.prompt(
          'Digite a senha fictícia definida para a conta de demonstração:',
        );

        if (senha === null || senha.length === 0) {
          resultado = resultadoComFalha(
            'Preparação cancelada. Nenhum dado foi alterado.',
          );
        } else {
          const cadastro = await acesso.cadastrarUsuario({
            ...CONTA_DEMONSTRACAO,
            senha,
          });

          if (!cadastro.sucesso) {
            const conflitoDeConta =
              cadastro.erro && cadastro.erro.startsWith('Já existe uma conta');
            resultado = resultadoComFalha(
              conflitoDeConta
                ? cadastro.erro +
                    ' Verifique manualmente a conta antes de qualquer preparação. Nenhum registro foi alterado.'
                : cadastro.erro || 'Não foi possível criar a conta de demonstração.',
            );
          } else {
            usuarioDemonstracaoId = cadastro.usuario && cadastro.usuario.id;
            sessaoTemporariaCriada = cadastro.sessaoIniciada !== false;

            if (!usuarioDemonstracaoId) {
              throw new Error(
                'A conta foi criada, mas o serviço não retornou seu identificador.',
              );
            }

            if (!sessaoTemporariaCriada) {
              throw new Error(
                'A conta foi criada, mas a sessão temporária não pôde ser iniciada. Entre manualmente para verificar a conta; nenhum registro de demonstração foi inserido.',
              );
            }

            const usuarioAtual = acesso.obterUsuarioAtual();
            if (
              !usuarioAtual ||
              usuarioAtual.id !== usuarioDemonstracaoId ||
              usuarioAtual.email !== CONTA_DEMONSTRACAO.email
            ) {
              throw new Error(
                'Não foi possível confirmar a sessão da conta de demonstração. A preparação foi interrompida.',
              );
            }

            const resumo = inserirRegistrosFaltantes(acesso);
            resultado = {
              sucesso: true,
              usuario: CONTA_DEMONSTRACAO.email,
              registrosAdicionados: resumo.adicionados,
              registrosJaPreparados: resumo.jaPreparados,
              mensagem:
                'Conta de demonstração preparada. A sessão temporária será encerrada.',
            };
          }
        }
      }
    } catch (erro) {
      resultado = resultadoComFalha(
        erro.message || 'Ocorreu um erro durante a preparação da demonstração.',
      );
    } finally {
      if (sessaoTemporariaCriada) {
        try {
          const usuarioAtual = acesso.obterUsuarioAtual();

          // Evita encerrar uma sessão diferente caso ela tenha sido trocada.
          if (!usuarioAtual || usuarioAtual.id === usuarioDemonstracaoId) {
            const logout = acesso.encerrarSessao();
            if (!logout.sucesso) {
              resultado = {
                ...resultado,
                sucesso: false,
                erro:
                  (resultado.erro || resultado.mensagem) +
                  ' Não foi possível encerrar a sessão temporária; confira o estado da sessão.',
              };
            }
          } else {
            resultado = {
              ...resultado,
              sucesso: false,
              erro:
                (resultado.erro || resultado.mensagem) +
                ' A sessão mudou para outra conta; ela foi preservada.',
            };
          }
        } catch (erro) {
          // Tenta encerrar mesmo se a consulta da sessão falhar.
          const logout = acesso.encerrarSessao();
          resultado = {
            ...resultado,
            sucesso: false,
            erro:
              (resultado.erro || resultado.mensagem) +
              (logout.sucesso
                ? ' A sessão temporária foi encerrada após uma falha na consulta.'
                : ' Também ocorreu uma falha ao encerrar a sessão temporária.'),
          };
        }
      }
    }

    if (resultado.sucesso) {
      console.info(resultado.mensagem, resultado);
    } else {
      console.error(resultado.erro, resultado);
    }

    return resultado;
  }

  globalThis.BolsoJovemDemonstracao = Object.freeze({
    prepararConta: prepararContaDemonstracao,
  });
})();
