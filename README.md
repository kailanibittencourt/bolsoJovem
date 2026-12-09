Bolso Jovem
Seu dinheiro. Suas escolhas. Seu futuro.

O Bolso Jovem é um organizador financeiro com foco em educação financeira para jovens. O projeto foi desenvolvido como trabalho integrador/final do curso de Front-end do PROA, pela equipe do Grupo 2 — Turma 12.

A plataforma foi pensada para ajudar jovens que estão começando a administrar o próprio dinheiro — como estudantes, participantes do Pé-de-Meia, jovens aprendizes e pessoas em início de carreira — a registrar receitas e despesas, visualizar hábitos de consumo e desenvolver autonomia financeira.

Projeto acadêmico e demonstrativo. O Bolso Jovem não é uma instituição financeira, não oferece serviços bancários e não substitui orientação financeira profissional.

Site publicado: https://bolsojovem.netlify.app

Repositório: https://github.com/kailanibittencourt/bolsoJovem

Apresentação do projeto: https://docs.google.com/presentation/d/1fLUHqY8gfhiqYnpCz91O_5G5mF4_tDprFkPown67oio/edit?usp=sharing

1. Objetivo do projeto
   O projeto busca tornar a organização financeira mais acessível e compreensível para o público jovem. A proposta combina ferramentas de acompanhamento financeiro com conteúdos educativos e elementos de gamificação.

Com o Bolso Jovem, a pessoa usuária pode, conforme os recursos implementados:

criar uma conta demonstrativa e acessar uma sessão no navegador;
registrar receitas e despesas;
consultar e filtrar movimentações;
acompanhar indicadores financeiros;
conhecer conteúdos introdutórios de educação financeira;
avançar em uma jornada gamificada de aprendizagem;
visualizar opções de plano Gratuito e Premium demonstrativas. 2. Tecnologias e recursos utilizados
Tecnologia/recurso Utilização
HTML5 Estrutura e organização das páginas e formulários.
CSS3 Layout, identidade visual, responsividade, componentes e animações.
JavaScript Interações, validações, manipulação do DOM, cálculos e armazenamento local.
Web Storage (localStorage) Persistência de informações no navegador durante o uso do protótipo.
Web Crypto API Geração e verificação de credenciais de demonstração por PBKDF2 com SHA-256.
Speech Synthesis API Leitura em voz alta do conteúdo da página ou de um trecho selecionado.
VLibras Recurso de tradução de conteúdo para Libras integrado ao site.
Google Fonts Tipografia da interface, com Poppins definida como fonte principal.
O projeto é construído principalmente com HTML, CSS e JavaScript, sem framework front-end identificado na implementação atual.

Armazenamento: os dados da versão atual são mantidos no navegador por meio de localStorage. O código inspecionado não apresenta integração ativa com banco de dados remoto, API de servidor ou MySQL. Por isso, os dados não devem ser tratados como uma conta sincronizada entre dispositivos.

3. Identidade visual
   A identidade visual utiliza uma linguagem jovem, direta e ligada ao universo de organização financeira. O CSS centraliza as principais cores e tipografia em css/variables.css.

Paleta encontrada no código
Variável Cor Aplicação
--verde-escuro #123524 Cor institucional escura.
--verde-claro #e8f7ef Fundos e áreas suaves.
--verde #31a75c Elementos de destaque positivo.
--verde-destaque #14ae5c Destaques e ações.
--verde-limao #98ff09 Destaques visuais e elementos de progresso.
--branco #ffffff Fundos e contraste.
--cinza #737070 Textos auxiliares.
--vermelho #d32f2f Indicação de despesas, erros ou alertas.
Tipografia principal: Poppins, com escalas de tamanho e peso definidas por variáveis CSS.

4. Estrutura de pastas
   bolsoJovem/
   ├── index.html
   ├── README.md
   ├── assets/
   │ ├── icon/
   │ └── img/
   ├── components/
   │ ├── header.html
   │ ├── footer.html
   │ └── modais.html
   ├── css/
   │ ├── variables.css
   │ ├── style.css
   │ ├── components.css
   │ ├── modal.css
   │ ├── acessibilidade.css
   │ ├── metas.css
   │ └── pages/
   │ └── estilos específicos de cada página
   ├── js/
   │ ├── script.js
   │ ├── modal.js
   │ ├── acesso.js
   │ ├── acesso-interface.js
   │ ├── dadosDemonstracao.js
   │ ├── acessibilidade.js
   │ ├── vlibras.js
   │ └── pages/
   │ └── scripts específicos de cada página
   └── pages/
   ├── ajudaSuporte.html
   ├── assinarPremium.html
   ├── configurações.html
   ├── educaçãoFinanceira.html
   ├── jornandaFinanceira.html
   ├── metas.html
   ├── meuPainel.html
   ├── meusRegistros.html
   ├── perfil.html
   ├── privacidade.html
   ├── sobre.html
   └── termosDeUso.html
   Atenção ao nome do arquivo: a página da Jornada Financeira está nomeada atualmente como pages/jornandaFinanceira.html (com essa grafia). Preserve o nome ao atualizar links, até que o arquivo e todas as referências sejam renomeados em conjunto.

Responsabilidade dos principais arquivos
components/header.html, components/footer.html e components/modais.html: estruturas reutilizáveis de navegação, rodapé e janelas modais.
css/variables.css: variáveis de cores, tipografia e pesos.
css/components.css: estilos compartilhados.
css/modal.css: estilos dos modais.
css/acessibilidade.css e js/acessibilidade.js: barra e recursos de acessibilidade.
js/acesso.js: serviço local de cadastro, login, sessão, plano e movimentações.
js/acesso-interface.js: integração do estado de acesso com o menu e os elementos da interface.
js/modal.js: comportamento dos modais e do menu.
js/vlibras.js: inicialização do recurso VLibras.
js/pages/: comportamentos específicos das páginas. 5. Documentação das páginas
5.1 Página inicial — index.html
A página inicial apresenta a proposta do Bolso Jovem e a mensagem principal: “Pequenos gastos. Mais controle no seu bolso.”

Elementos e interações:

navegação principal para Início, Meus Registros e Jornada Financeira;
apresentação visual do projeto;
cartão interativo com duas faces;
botão “+ Descubra mais aqui!”, que gira o cartão e revela o conteúdo posterior;
botão “Voltar”, que retorna à face inicial.
O comportamento do cartão é controlado por js/script.js, que alterna a classe girado, atualiza os estados aria-hidden e inert e direciona o foco para o botão correspondente. A animação visual é aplicada pelo CSS.

5.2 Meus Registros — pages/meusRegistros.html
Página destinada à consulta e organização das movimentações financeiras da conta conectada.

Estado de acesso:

quando não há sessão, a página apresenta uma mensagem solicitando que a pessoa entre ou crie uma conta;
após a autenticação, a área de registros é exibida.
Indicadores:

Saldo Disponível;
Receitas do Mês;
Despesas do Mês.
Os indicadores consideram as movimentações do mês e ano atuais. O saldo é calculado pela diferença entre receitas e despesas. A porcentagem de despesas representa a proporção das receitas do mês que foi utilizada.

Recursos disponíveis:

cadastro de uma nova receita ou despesa pelo modal de lançamento;
seleção do tipo, descrição, valor, categoria e data;
pesquisa por descrição, categoria ou valor;
filtro por tipo: Todos, Receitas e Despesas;
filtro por categoria;
tabela com data, descrição, categoria, tipo, valor e ação;
paginação de sete movimentações por página;
exclusão de movimentação mediante confirmação.
Categorias utilizadas na listagem: Salário, Alimentação, Transporte, Lazer, Educação, Família, Trabalho, Renda Extra e Outros.

Arquivo de comportamento: js/pages/meusRegistros.js.

Observação: a implementação atual oferece exclusão de movimentações, mas não foi identificada uma ação de edição na tabela. O README antigo mencionava edição como funcionalidade planejada; portanto, ela não deve ser descrita como concluída.

5.3 Meu Painel — pages/meuPainel.html
O painel reúne um resumo visual da situação financeira e atalhos para outras áreas da plataforma.

Seções da interface:

resumo de saldo disponível;
receita do mês;
despesas do mês;
indicador de reserva/meta;
gráfico de Fluxo Semanal;
lista de Últimos Gastos;
cartões de Metas Financeiras;
resumo da Jornada Financeira;
conteúdo educativo e atalhos.
Interações implementadas no script:

botão “Adicionar Transação”, que utiliza o formulário de registro;
alternância entre “Esta semana” e “Semana anterior” no gráfico;
filtros “Todos”, “Receitas” e “Despesas” na lista;
atualização dos indicadores e da lista após o registro de uma transação.
Arquivo de comportamento: js/pages/meuPainel.js.

Atenção à integração dos dados: o script do Meu Painel utiliza a chave bolsojovem:transacoes no localStorage. Já a página Meus Registros utiliza o serviço BolsoJovemAcesso e registros vinculados à conta, armazenados em chaves bolsojovem:registros:v1:<id>. São estruturas de armazenamento diferentes no código atual. Assim, não se deve afirmar que os lançamentos feitos no Meu Painel e em Meus Registros são automaticamente sincronizados entre si.

5.4 Metas Financeiras — pages/metas.html
Página que apresenta exemplos visuais de metas e desafios de economia, além de um formulário para criar uma nova meta.

Conteúdo apresentado:

total economizado;
quantidade de metas ativas;
cartões de metas, como compra de uma TV e reserva;
desafios de economia, como guardar R$ 5 por dia, evitar compras desnecessárias por uma semana e economizar durante 30 dias.
Criar nova meta:

clicar em “Nova Meta” ou “Criar nova meta”;
preencher nome, data-alvo, categoria, valor desejado, valor mensal e descrição;
clicar em “Salvar” para criar um cartão na tela;
usar “Cancelar” ou fechar a janela para desistir.
O script calcula uma porcentagem estimada a partir do valor mensal informado em relação ao valor desejado e calcula uma previsão de meses quando há um valor mensal maior que zero.

Arquivo de comportamento: js/pages/metas.js.

Limitação identificada: o script atual cria o cartão dinamicamente na página, mas não grava a nova meta em localStorage nem em um banco de dados. Ao recarregar a página, a meta criada não tem persistência garantida. Os cartões e totais exibidos inicialmente também incluem conteúdo demonstrativo.

5.5 Jornada Financeira — pages/jornandaFinanceira.html
Área de aprendizagem gamificada que organiza a evolução da pessoa usuária em mundos, etapas, pontos de experiência (XP) e ranks.

Elementos apresentados:

evolução do aluno;
XP acumulado;
rank atual e próximo rank;
recompensa associada ao próximo nível;
lista de mundos com estados Concluído, Em andamento ou Bloqueado;
filtros/legenda dos estados;
botão “Continuar trilha”.
Regras presentes no JavaScript:

cada etapa concluída pelo botão acrescenta 50 XP;
o Mundo 1 possui quatro etapas;
ao atingir quatro etapas, o Mundo 1 é marcado como concluído;
mundos bloqueados exibem aviso informando o nível necessário;
a evolução e o XP são armazenados na chave bolsojovem:jornada.
Ranks definidos no código:

Rank XP necessário Recompensa descrita no código
Iniciante 0 Medalha de boas-vindas
Explorador 250 Moldura de Avatar
Organizador 500 Emblema de Perfil
Planejador 1.000 Tema exclusivo para o painel
Estrategista 1.600 Certificado Digital
Mestre 2.500 Troféu Lendário
Arquivo de comportamento: js/pages/jornadaFinanceira.js.

Observação importante: o estado inicial padrão do script é 650 XP e uma etapa, quando não existe um estado salvo válido. O botão de continuar incrementa etapa e XP; o código inspecionado não demonstra um sistema completo de aulas, quizzes ou validação de aprendizagem associado a cada etapa. As recompensas estão descritas na interface e no código como elementos da gamificação.

5.6 Educação Financeira — pages/educaçãoFinanceira.html
Página de conteúdos introdutórios organizados em quatro mundos:

Conhecendo meu dinheiro: receitas, despesas e diferença entre necessidade e desejo.
Assumindo o controle: categorias, limites e orçamento mensal.
Escolhas inteligentes: compras conscientes e consumo planejado.
Construindo objetivos: metas de curto, médio e longo prazo.
Ao selecionar um mundo, a página abre uma janela com explicação e tópicos. A pessoa pode marcar ou desmarcar o mundo como concluído. O progresso é salvo na chave bolsojovem:educacao.

A página também apresenta o artigo em destaque “Como montar sua primeira reserva de emergência”, com orientações introdutórias.

Arquivo de comportamento: js/pages/educaçãoFinanceira.js.

Observação: a conclusão dos mundos dessa página é armazenada separadamente do XP da Jornada Financeira. Não foi identificada integração automática entre os dois controles de progresso.

5.7 Perfil — pages/perfil.html
Área de informações da conta e dados complementares do perfil.

Elementos presentes:

resumo com nome e e-mail da conta;
data de nascimento;
instituição de ensino;
foto de perfil;
indicação do plano atual.
O nome e o e-mail exibidos vêm da conta autenticada. O código permite salvar informações complementares do perfil e armazenar a foto localmente, associadas ao identificador da conta.

Arquivo de comportamento: js/pages/perfil.js.

Os formulários de cadastro, login e recuperação de senha também aparecem no HTML do perfil e nos modais compartilhados. O fluxo de recuperação deve ser entendido como parte da interface demonstrativa: não foi identificada integração com serviço de e-mail para envio real de link de redefinição.

5.8 Configurações — pages/configurações.html
Página para ajustar preferências e executar ações relacionadas aos dados locais.

Preferências disponíveis na interface:

lembrete de registrar gastos;
alerta de limite do orçamento;
novidades da Jornada;
moeda;
tema escuro;
limite mensal orçado;
opção de verificação em duas etapas.
O script salva configurações na chave bolsojovem:config e aplica o tema escuro quando selecionado.

Ações de conta exibidas:

alterar senha;
exportar dados;
excluir conta/dados locais, com confirmação digitada.
Arquivo de comportamento: js/pages/configurações.js.

Limitações: os controles de lembrete, alerta e novidades armazenam preferências no navegador; o código não demonstra envio de notificações push ou e-mail. A opção de verificação em duas etapas aparece na interface e nas preferências, mas não foi identificada uma implementação de autenticação em dois fatores.

5.9 Assinar Premium — pages/assinarPremium.html
Página de apresentação comparativa dos planos Gratuito e Premium.

Plano Gratuito: a página apresenta recursos básicos de organização financeira e educação, como cadastro de receitas e despesas, histórico, categorias, resumo mensal, pesquisa, filtros e Jornada Financeira.

Plano Premium: a interface apresenta recursos adicionais, período promocional de dois meses grátis e preço demonstrativo de R$ 9,90/mês após a promoção.

A página possui perguntas frequentes e exibe o estado do plano da conta. O código permite iniciar ou cancelar um estado de assinatura demonstrativo por meio do serviço local de acesso.

Arquivo de comportamento: js/pages/assinarPremium.js.

Limitação essencial: não foi identificada integração com gateway de pagamento, cobrança recorrente ou processamento financeiro real. A assinatura é simulada localmente para fins acadêmicos; os valores e condições exibidos não representam uma contratação comercial ativa.

5.10 Ajuda e Suporte — pages/ajudaSuporte.html
Página com categorias de ajuda, perguntas frequentes e formulário de contato.

Recursos implementados no script:

expandir e recolher perguntas frequentes;
pesquisar perguntas e categorias;
normalizar acentos para facilitar a pesquisa;
validar assunto e mensagem do formulário;
apresentar retorno visual após o envio.
Arquivo de comportamento: js/pages/ajudaSuporte.js.

Limitação: o formulário valida os campos e apresenta uma mensagem na interface, mas não foi identificada integração com serviço de atendimento ou envio real de e-mail.

5.11 Sobre — pages/sobre.html
Apresenta a proposta, missão e valores do Bolso Jovem, além de uma seção de equipe e contato. A página reforça o caráter educacional do projeto.

Atenção: no HTML atual, alguns campos da equipe e do contato ainda aparecem como textos de preenchimento ([NOME], [CARGO] e [E-MAIL DE CONTATO]) e precisam ser substituídos antes de uma publicação final.

5.12 Política de Privacidade — pages/privacidade.html
Apresenta a política informativa do projeto, organizada em seções sobre:

dados tratados;
finalidade de uso;
direitos dos titulares;
natureza acadêmica do projeto;
armazenamento e segurança;
compartilhamento;
possíveis integrações futuras com WhatsApp e IA;
retenção e exclusão;
contato para solicitações de privacidade.
O texto deve ser mantido alinhado ao funcionamento real da aplicação. Como a versão atual utiliza armazenamento local no navegador, não se deve sugerir que existe uma infraestrutura remota ou um banco de dados de produção sem que essa arquitetura seja implementada.

5.13 Termos de Uso — pages/termosDeUso.html
Apresenta as condições de utilização da plataforma, seu caráter acadêmico e educacional, responsabilidades da pessoa usuária, limites do serviço, informações sobre recursos Premium demonstrativos, privacidade e encerramento da conta.

5.14 Navegação compartilhada e modais
As páginas internas compartilham elementos visuais e de navegação, como cabeçalho, menu lateral e rodapé.

O menu reúne atalhos para:

Início;
Meus Registros;
Jornada Financeira;
Meu Painel;
Orçamento;
Minhas Metas;
Assinar Premium;
Meu Perfil;
Configurações;
Novo Registro.
A disponibilidade de determinados itens é ajustada por js/acesso-interface.js de acordo com o estado de acesso e o plano. Alguns itens do menu, como Orçamento, aparecem como indisponíveis no código atual; sua presença no menu não significa que exista uma página funcional correspondente.

6. Cadastro, login e armazenamento local
   O serviço central de acesso está implementado em js/acesso.js e é disponibilizado globalmente como BolsoJovemAcesso.

Operações disponíveis no serviço:

cadastrarUsuario(dados);
entrar(identificador, senha);
encerrarSessao();
obterUsuarioAtual();
estaConectado();
obterNivelAcesso();
atualizarAssinaturaAtual(dados);
listarRegistrosDoUsuario();
adicionarRegistro(dados);
excluirRegistro(identificador).
O cadastro valida nome, e-mail, CPF e senha. A senha é processada com PBKDF2 e SHA-256 pela Web Crypto API; o código armazena salt e hash, e não a senha em texto puro. O login aceita e-mail ou CPF.

Chaves de armazenamento identificadas
Chave Finalidade
bolsojovem:usuarios:v1 Lista local de contas demonstrativas.
bolsojovem:sessao:v1 Identificação da sessão atual no navegador.
bolsojovem:registros:v1:<id> Movimentações vinculadas ao identificador da conta.
bolsojovem:perfil:v1:<id> Informações complementares do perfil.
bolsojovem:foto:v1:<id> Foto de perfil armazenada localmente.
bolsojovem:config Preferências da interface.
bolsojovem:jornada XP e etapas da Jornada Financeira.
bolsojovem:educacao Mundos marcados como concluídos na Educação Financeira.
bolsojovem:transacoes Transações usadas pelo script separado do Meu Painel.
Importante sobre segurança: o uso de hash de senha melhora o tratamento da credencial dentro do protótipo, mas não transforma o armazenamento local em um sistema seguro de produção. Os dados permanecem no navegador e podem ser apagados pelo usuário, pelo navegador ou pelo dispositivo. Não utilize dados financeiros reais ou sensíveis nesta versão demonstrativa.

7. Acessibilidade
   O projeto inclui recursos voltados à acessibilidade:

barra de acessibilidade com controles de aumento e redução de fonte;
modo de alto contraste;
leitura em voz alta do texto selecionado ou do conteúdo principal, utilizando a Speech Synthesis API do navegador;
integração com VLibras;
atributos e estados acessíveis em componentes interativos, como aria-label, aria-expanded, aria-hidden e gerenciamento de foco;
uso de inert no cartão interativo da página inicial para evitar foco em conteúdo oculto.
Os arquivos principais são js/acessibilidade.js, css/acessibilidade.css e js/vlibras.js.

A disponibilidade e o comportamento da leitura em voz alta dependem do suporte do navegador e das vozes instaladas no dispositivo.

8. Como executar o projeto localmente
   Baixe ou clone o repositório.
   Abra a pasta do projeto no Visual Studio Code.
   Execute a página com uma extensão de servidor local, como Live Server.
   Abra index.html pelo endereço local fornecido pelo servidor.
   A execução por servidor local é recomendada porque algumas páginas utilizam recursos de navegador e carregamento de componentes que podem não funcionar corretamente ao abrir os arquivos diretamente pelo caminho file://.

Clonar o repositório
git clone https://github.com/kailanibittencourt/bolsoJovem.git
cd bolsoJovem
Depois, abra a pasta no VS Code e inicie o Live Server pelo arquivo index.html.

9. Funcionalidades implementadas e pontos de evolução
   A tabela abaixo diferencia o que foi localizado no código atual do que ainda precisa ser integrado ou desenvolvido.

Recurso Situação observada no código
Página inicial e cartão interativo Implementado.
Cadastro e login demonstrativos Implementados com armazenamento local.
Sessão local e identificação da conta Implementadas.
Cadastro e exclusão de movimentações em Meus Registros Implementados.
Pesquisa, filtros e paginação em Meus Registros Implementados.
Indicadores mensais em Meus Registros Implementados.
Painel com gráfico semanal e filtros Implementado com armazenamento separado.
Sincronização entre Meu Painel e Meus Registros Não identificada; os scripts usam estruturas diferentes.
Criação de meta Cria cartão na interface; sem persistência identificada.
Edição de movimentações Não identificada na interface atual.
Educação Financeira com conclusão de mundos Implementada com armazenamento local.
Jornada Financeira com XP e ranks Implementada de forma demonstrativa.
Integração entre conclusão educativa e XP Não identificada.
Perfil e foto Armazenamento local implementado.
Preferências e tema escuro Implementados localmente.
Notificações reais e autenticação em dois fatores Não identificadas.
Pagamento/assinatura Premium real Não identificado; fluxo demonstrativo.
Recuperação de senha por e-mail Não identificada integração de envio.
Formulário de contato conectado a atendimento Não identificado.
Banco de dados remoto e sincronização entre dispositivos Não identificados.
Integração com WhatsApp e IA Ideia para evolução futura, não implementada no código inspecionado.
Próximas evoluções recomendadas
unificar o armazenamento das transações para que Meu Painel e Meus Registros utilizem a mesma fonte de dados;
implementar persistência de metas e sua associação à conta;
desenvolver edição de movimentações;
integrar a conclusão dos conteúdos educativos ao XP da Jornada;
substituir os dados demonstrativos por dados calculados a partir de uma única fonte;
implementar backend e banco de dados para autenticação e sincronização;
adicionar serviços reais de recuperação de senha, notificações e atendimento, caso façam parte do escopo;
integrar um provedor de pagamento somente se o projeto evoluir para uma operação comercial;
revisar os textos de Privacidade e Termos conforme a arquitetura efetivamente adotada. 10. Equipe
Projeto desenvolvido pela equipe Bolso Jovem — Grupo 2, Turma 12, no curso de Front-end do PROA.

Kailani Bittencourt — Product Owner (PO)
Pedro Coelho — Desenvolvimento Front-end
Gustavo Rentanero — Desenvolvimento Front-end
Guilherme Romano — Desenvolvimento Front-end
Vitoria — UX Design 11. Observação sobre o escopo
O Bolso Jovem foi desenvolvido como protótipo acadêmico para demonstrar conceitos de desenvolvimento front-end, organização financeira e educação financeira. A documentação descreve os arquivos e comportamentos encontrados no repositório analisado. Recursos apresentados visualmente, planejados ou simulados foram identificados como tais, para não confundir proposta de evolução com funcionalidade concluída.
