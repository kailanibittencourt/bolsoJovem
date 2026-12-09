
# 💚 Bolso Jovem

<p align="center">
  <strong>Seu dinheiro. Suas escolhas. Seu futuro.</strong>
</p>

<p align="center">
  Organize seu dinheiro, acompanhe suas escolhas e construa seu futuro financeiro.
</p>

---

## 📌 Sobre o Projeto

O **Bolso Jovem** é um organizador financeiro com foco em educação financeira para jovens. O projeto foi desenvolvido como trabalho integrador/final do curso de Front-end do PROA, pela equipe do **Grupo 2 — Turma 12**.

A plataforma foi pensada para ajudar jovens que estão começando a administrar o próprio dinheiro — como estudantes, participantes do Pé-de-Meia, jovens aprendizes e pessoas em início de carreira — a registrar receitas e despesas, visualizar hábitos de consumo e desenvolver autonomia financeira.

O projeto combina ferramentas de acompanhamento financeiro com conteúdos educativos e elementos de gamificação, tornando a organização financeira mais acessível e compreensível para o público jovem.

> **Aviso:** projeto acadêmico e demonstrativo. O Bolso Jovem não é uma instituição financeira, não oferece serviços bancários e não substitui orientação financeira profissional.

### 🔗 Acesse o Projeto

- **Site publicado:** https://bolsojovem.netlify.app
- **Repositório GitHub:** https://github.com/kailanibittencourt/bolsoJovem
- **Apresentação do projeto:** [Visualizar slides](https://docs.google.com/presentation/d/1fLUHqY8gfhiqYnpCz91O_5G5mF4_tDprFkPown67oio/edit?usp=sharing)

---

## 🎯 1. Objetivo do Projeto

O projeto busca tornar a organização financeira mais acessível e compreensível para o público jovem, incentivando o controle de gastos, o planejamento de objetivos e a construção de hábitos financeiros conscientes.

Com o Bolso Jovem, a pessoa usuária pode, conforme os recursos implementados:

- Criar uma conta demonstrativa e acessar uma sessão no navegador;
- Registrar receitas e despesas;
- Consultar e filtrar movimentações financeiras;
- Acompanhar indicadores financeiros;
- Criar e visualizar metas de economia;
- Conhecer conteúdos introdutórios de educação financeira;
- Avançar em uma jornada gamificada de aprendizagem;
- Personalizar preferências da plataforma;
- Visualizar opções de plano Gratuito e Premium demonstrativas.

---

## 🛠️ 2. Tecnologias e Recursos Utilizados

O projeto foi desenvolvido principalmente com tecnologias nativas da Web, sem utilização de framework Front-end identificado na implementação atual.

| Tecnologia / Recurso | Utilização |
|:---|:---|
| HTML5 | Estrutura e organização das páginas e formulários. |
| CSS3 | Layout, identidade visual, responsividade, componentes e animações. |
| JavaScript | Interações, validações, manipulação do DOM, cálculos e armazenamento local. |
| Web Storage (`localStorage`) | Persistência de informações no navegador durante o uso do protótipo. |
| Web Crypto API | Geração e verificação de credenciais demonstrativas por PBKDF2 com SHA-256. |
| Speech Synthesis API | Leitura em voz alta do conteúdo da página ou de um trecho selecionado. |
| VLibras | Recurso de tradução de conteúdo para Libras integrado ao site. |
| Google Fonts | Tipografia da interface, com Poppins definida como fonte principal. |

### 2.1. Armazenamento de Dados

Na versão pública analisada, os dados são mantidos localmente no navegador por meio do `localStorage`.

O código inspecionado não apresenta integração ativa com banco de dados remoto, API de servidor ou MySQL no fluxo analisado.

Por isso, os dados dessa versão não devem ser tratados como uma conta sincronizada entre dispositivos.

---

## 🎨 3. Identidade Visual

A identidade visual utiliza uma linguagem jovem, direta e ligada ao universo de organização financeira.

As principais cores e configurações tipográficas são centralizadas no arquivo `css/variables.css`, facilitando a padronização visual e a manutenção dos estilos.

### 3.1. Paleta de Cores

| Variável CSS | Código hexadecimal | Aplicação |
|:---|:---|:---|
| `--verde-escuro` | `#123524` | Cor institucional escura. |
| `--verde-claro` | `#e8f7ef` | Fundos e áreas suaves. |
| `--verde` | `#31a75c` | Elementos de destaque positivo. |
| `--verde-destaque` | `#14ae5c` | Destaques e ações. |
| `--verde-limao` | `#98ff09` | Destaques visuais e elementos de progresso. |
| `--branco` | `#ffffff` | Fundos e contraste. |
| `--cinza` | `#737070` | Textos auxiliares. |
| `--vermelho` | `#d32f2f` | Indicação de despesas, erros ou alertas. |

**Tipografia principal:** Poppins, com escalas de tamanho e peso definidas por variáveis CSS.

---

## 📁 4. Estrutura de Pastas

A organização do projeto foi dividida entre componentes reutilizáveis, arquivos de estilização, scripts JavaScript e páginas independentes.

```text
bolsoJovem/
│
├── index.html
├── README.md
│
├── assets/
│   ├── icon/
│   └── img/
│
├── components/
│   ├── header.html
│   ├── footer.html
│   └── modais.html
│
├── css/
│   ├── variables.css
│   ├── style.css
│   ├── components.css
│   ├── modal.css
│   ├── acessibilidade.css
│   ├── metas.css
│   └── pages/
│       └── estilos específicos de cada página
│
├── js/
│   ├── script.js
│   ├── modal.js
│   ├── acesso.js
│   ├── acesso-interface.js
│   ├── dadosDemonstracao.js
│   ├── acessibilidade.js
│   ├── vlibras.js
│   └── pages/
│       └── scripts específicos de cada página
│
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
```

> **Atenção:** a página da Jornada Financeira está nomeada atualmente como `pages/jornandaFinanceira.html` (com essa grafia). Preserve o nome ao atualizar links, até que o arquivo e todas as referências sejam renomeados em conjunto.

### 4.1. Responsabilidade dos Principais Arquivos

| Arquivo | Responsabilidade |
|:---|:---|
| `components/header.html` | Estrutura reutilizável do cabeçalho e navegação. |
| `components/footer.html` | Estrutura reutilizável do rodapé. |
| `components/modais.html` | Formulários e janelas modais. |
| `css/variables.css` | Variáveis de cores, tipografia e pesos. |
| `css/components.css` | Estilos compartilhados. |
| `css/modal.css` | Estilos dos modais. |
| `css/acessibilidade.css` | Estilos dos recursos de acessibilidade. |
| `js/acesso.js` | Serviço local de cadastro, login, sessão, plano e movimentações. |
| `js/acesso-interface.js` | Integração do estado de acesso com o menu e os elementos da interface. |
| `js/modal.js` | Comportamento dos modais e do menu. |
| `js/acessibilidade.js` | Funcionamento dos recursos de acessibilidade. |
| `js/vlibras.js` | Inicialização do recurso VLibras. |
| `js/pages/` | Comportamentos específicos das páginas. |

---

## 🖥️ 5. Documentação das Páginas

Esta seção apresenta as principais telas da plataforma, suas funcionalidades e os respectivos arquivos responsáveis pelo comportamento.

### 5.1. Página Inicial — `index.html`

A página inicial apresenta a proposta do Bolso Jovem e a mensagem principal:

**"Pequenos gastos. Mais controle no seu bolso."**

**Elementos e interações:**

- Navegação principal para Início, Meus Registros e Jornada Financeira;
- Apresentação visual do projeto;
- Cartão interativo com duas faces;
- Botão **"+ Descubra mais aqui!"**, que gira o cartão e revela o conteúdo posterior;
- Botão **"Voltar"**, que retorna à face inicial.

O comportamento do cartão é controlado por `js/script.js`, que alterna a classe `girado`, atualiza os estados `aria-hidden` e `inert` e direciona o foco para o botão correspondente.

A animação visual é aplicada pelo CSS.

### 5.2. Meus Registros — `pages/meusRegistros.html`

Página destinada à consulta e organização das movimentações financeiras da conta conectada.

**Estado de acesso:**

- Quando não há sessão, a página apresenta uma mensagem solicitando que a pessoa entre ou crie uma conta;
- Após a autenticação, a área de registros é exibida.

**Indicadores financeiros:**

- Saldo Disponível;
- Receitas do Mês;
- Despesas do Mês.

Os indicadores consideram as movimentações do mês e ano atuais. O saldo é calculado pela diferença entre receitas e despesas. A porcentagem de despesas representa a proporção das receitas do mês que foi utilizada.

**Recursos disponíveis:**

- Cadastro de uma nova receita ou despesa pelo modal de lançamento;
- Seleção do tipo, descrição, valor, categoria e data;
- Pesquisa por descrição, categoria ou valor;
- Filtro por tipo: Todos, Receitas e Despesas;
- Filtro por categoria;
- Tabela com data, descrição, categoria, tipo, valor e ação;
- Paginação de sete movimentações por página;
- Exclusão de movimentação mediante confirmação.

**Categorias utilizadas:**

Salário, Alimentação, Transporte, Lazer, Educação, Família, Trabalho, Renda Extra e Outros.

**Arquivo de comportamento:** `js/pages/meusRegistros.js`.

> **Observação:** a implementação atual oferece exclusão de movimentações, mas não foi identificada uma ação de edição na tabela.

### 5.3. Meu Painel — `pages/meuPainel.html`

O painel reúne um resumo visual da situação financeira e atalhos para outras áreas da plataforma.

**Seções da interface:**

- Resumo de saldo disponível;
- Receita do mês;
- Despesas do mês;
- Indicador de reserva/meta;
- Gráfico de Fluxo Semanal;
- Lista de Últimos Gastos;
- Cartões de Metas Financeiras;
- Resumo da Jornada Financeira;
- Conteúdo educativo e atalhos.

**Interações implementadas:**

- Botão **"Adicionar Transação"**, que utiliza o formulário de registro;
- Alternância entre "Esta semana" e "Semana anterior" no gráfico;
- Filtros "Todos", "Receitas" e "Despesas" na lista;
- Atualização dos indicadores e da lista após o registro de uma transação.

**Arquivo de comportamento:** `js/pages/meuPainel.js`.

> **Atenção à integração dos dados:** o script do Meu Painel utiliza a chave `bolsojovem:transacoes` no `localStorage`. Já a página Meus Registros utiliza o serviço `BolsoJovemAcesso` e registros vinculados à conta, armazenados em chaves `bolsojovem:registros:v1:<id>`.
>
> São estruturas de armazenamento diferentes no código atual. Portanto, não se deve afirmar que os lançamentos feitos no Meu Painel e em Meus Registros são automaticamente sincronizados entre si.

### 5.4. Metas Financeiras — `pages/metas.html`

Página que apresenta exemplos visuais de metas e desafios de economia, além de um formulário para criar uma nova meta.

**Conteúdo apresentado:**

- Total economizado;
- Quantidade de metas ativas;
- Cartões de metas, como compra de uma TV e reserva;
- Desafios de economia, como guardar R$ 5 por dia, evitar compras desnecessárias por uma semana e economizar durante 30 dias.

**Criar nova meta:**

1. Clicar em "Nova Meta" ou "Criar nova meta";
2. Preencher nome, data-alvo, categoria, valor desejado, valor mensal e descrição;
3. Clicar em "Salvar" para criar um cartão na tela;
4. Utilizar "Cancelar" ou fechar a janela para desistir.

O script calcula uma porcentagem estimada a partir do valor mensal informado em relação ao valor desejado e calcula uma previsão de meses quando há um valor mensal maior que zero.

**Arquivo de comportamento:** `js/pages/metas.js`.

> **Limitação identificada:** o script atual cria o cartão dinamicamente na página, mas não grava a nova meta em `localStorage` nem em um banco de dados. Ao recarregar a página, a meta criada não tem persistência garantida. Os cartões e totais exibidos inicialmente também incluem conteúdo demonstrativo.

### 5.5. Jornada Financeira — `pages/jornandaFinanceira.html`

Área de aprendizagem gamificada que organiza a evolução da pessoa usuária em mundos, etapas, pontos de experiência (XP) e ranks.

**Elementos apresentados:**

- Evolução do aluno;
- XP acumulado;
- Rank atual e próximo rank;
- Recompensa associada ao próximo nível;
- Lista de mundos com estados Concluído, Em andamento ou Bloqueado;
- Filtros/legenda dos estados;
- Botão "Continuar trilha".

**Regras presentes no JavaScript:**

- Cada etapa concluída pelo botão acrescenta 50 XP;
- O Mundo 1 possui quatro etapas;
- Ao atingir quatro etapas, o Mundo 1 é marcado como concluído;
- Mundos bloqueados exibem aviso informando o nível necessário;
- A evolução e o XP são armazenados na chave `bolsojovem:jornada`.

**Ranks definidos no código:**

| Rank | XP necessário | Recompensa |
|:---|---:|:---|
| Iniciante | 0 | Medalha de boas-vindas |
| Explorador | 250 | Moldura de Avatar |
| Organizador | 500 | Emblema de Perfil |
| Planejador | 1.000 | Tema exclusivo para o painel |
| Estrategista | 1.600 | Certificado Digital |
| Mestre | 2.500 | Troféu Lendário |

**Arquivo de comportamento:** `js/pages/jornadaFinanceira.js`.

> **Observação:** o estado inicial padrão do script é 650 XP e uma etapa, quando não existe um estado salvo válido. O botão de continuar incrementa etapa e XP; o código inspecionado não demonstra um sistema completo de aulas, quizzes ou validação de aprendizagem associado a cada etapa. As recompensas estão descritas na interface e no código como elementos da gamificação.

### 5.6. Educação Financeira — `pages/educaçãoFinanceira.html`

Página de conteúdos introdutórios organizados em quatro mundos:

| Mundo | Conteúdo |
|:---|:---|
| Conhecendo meu dinheiro | Receitas, despesas e diferença entre necessidade e desejo. |
| Assumindo o controle | Categorias, limites e orçamento mensal. |
| Escolhas inteligentes | Compras conscientes e consumo planejado. |
| Construindo objetivos | Metas de curto, médio e longo prazo. |

Ao selecionar um mundo, a página abre uma janela com explicação e tópicos. A pessoa pode marcar ou desmarcar o mundo como concluído.

O progresso é salvo na chave `bolsojovem:educacao`.

A página também apresenta o artigo em destaque **"Como montar sua primeira reserva de emergência"**, com orientações introdutórias.

**Arquivo de comportamento:** `js/pages/educaçãoFinanceira.js`.

> **Observação:** a conclusão dos mundos dessa página é armazenada separadamente do XP da Jornada Financeira. Não foi identificada integração automática entre os dois controles de progresso.

### 5.7. Perfil — `pages/perfil.html`

Área de informações da conta e dados complementares do perfil.

**Elementos presentes:**

- Resumo com nome e e-mail da conta;
- Data de nascimento;
- Instituição de ensino;
- Foto de perfil;
- Indicação do plano atual.

O nome e o e-mail exibidos vêm da conta autenticada. O código permite salvar informações complementares do perfil e armazenar a foto localmente, associadas ao identificador da conta.

**Arquivo de comportamento:** `js/pages/perfil.js`.

Os formulários de cadastro, login e recuperação de senha também aparecem no HTML do perfil e nos modais compartilhados.

> O fluxo de recuperação deve ser entendido como parte da interface demonstrativa: não foi identificada integração com serviço de e-mail para envio real de link de redefinição.

### 5.8. Configurações — `pages/configurações.html`

Página para ajustar preferências e executar ações relacionadas aos dados locais.

**Preferências disponíveis na interface:**

- Lembrete de registrar gastos;
- Alerta de limite do orçamento;
- Novidades da Jornada;
- Moeda;
- Tema escuro;
- Limite mensal orçado;
- Opção de verificação em duas etapas.

O script salva configurações na chave `bolsojovem:config` e aplica o tema escuro quando selecionado.

**Ações de conta exibidas:**

- Alterar senha;
- Exportar dados;
- Excluir conta/dados locais, com confirmação digitada.

**Arquivo de comportamento:** `js/pages/configurações.js`.

> **Limitações:** os controles de lembrete, alerta e novidades armazenam preferências no navegador; o código não demonstra envio de notificações push ou e-mail. A opção de verificação em duas etapas aparece na interface e nas preferências, mas não foi identificada uma implementação de autenticação em dois fatores.

### 5.9. Assinar Premium — `pages/assinarPremium.html`

Página de apresentação comparativa dos planos Gratuito e Premium.

**Plano Gratuito:**

A página apresenta recursos básicos de organização financeira e educação, como cadastro de receitas e despesas, histórico, categorias, resumo mensal, pesquisa, filtros e Jornada Financeira.

**Plano Premium:**

A interface apresenta recursos adicionais, período promocional de dois meses grátis e preço demonstrativo de R$ 9,90/mês após a promoção.

A página possui perguntas frequentes e exibe o estado do plano da conta. O código permite iniciar ou cancelar um estado de assinatura demonstrativo por meio do serviço local de acesso.

**Arquivo de comportamento:** `js/pages/assinarPremium.js`.

> **Limitação essencial:** não foi identificada integração com gateway de pagamento, cobrança recorrente ou processamento financeiro real. A assinatura é simulada localmente para fins acadêmicos; os valores e condições exibidos não representam uma contratação comercial ativa.

### 5.10. Ajuda e Suporte — `pages/ajudaSuporte.html`

Página com categorias de ajuda, perguntas frequentes e formulário de contato.

**Recursos implementados:**

- Expandir e recolher perguntas frequentes;
- Pesquisar perguntas e categorias;
- Normalizar acentos para facilitar a pesquisa;
- Validar assunto e mensagem do formulário;
- Apresentar retorno visual após o envio.

**Arquivo de comportamento:** `js/pages/ajudaSuporte.js`.

> **Limitação:** o formulário valida os campos e apresenta uma mensagem na interface, mas não foi identificada integração com serviço de atendimento ou envio real de e-mail.

### 5.11. Sobre — `pages/sobre.html`

Apresenta a proposta, missão e valores do Bolso Jovem, além de uma seção de equipe e contato.

A página reforça o caráter educacional do projeto.

> **Atenção:** no HTML atual, alguns campos da equipe e do contato ainda aparecem como textos de preenchimento (`[NOME]`, `[CARGO]` e `[E-MAIL DE CONTATO]`) e precisam ser substituídos antes de uma publicação final.

### 5.12. Política de Privacidade — `pages/privacidade.html`

Apresenta a política informativa do projeto, organizada em seções sobre:

- Dados tratados;
- Finalidade de uso;
- Direitos dos titulares;
- Natureza acadêmica do projeto;
- Armazenamento e segurança;
- Compartilhamento;
- Possíveis integrações futuras com WhatsApp e IA;
- Retenção e exclusão;
- Contato para solicitações de privacidade.

O texto deve ser mantido alinhado ao funcionamento real da aplicação. Como a versão atual utiliza armazenamento local no navegador, não se deve sugerir que existe uma infraestrutura remota ou um banco de dados de produção sem que essa arquitetura seja implementada.

### 5.13. Termos de Uso — `pages/termosDeUso.html`

Apresenta as condições de utilização da plataforma, seu caráter acadêmico e educacional, responsabilidades da pessoa usuária, limites do serviço, informações sobre recursos Premium demonstrativos, privacidade e encerramento da conta.

### 5.14. Navegação Compartilhada e Modais

As páginas internas compartilham elementos visuais e de navegação, como cabeçalho, menu lateral e rodapé.

**O menu reúne atalhos para:**

- Início;
- Meus Registros;
- Jornada Financeira;
- Meu Painel;
- Orçamento;
- Minhas Metas;
- Assinar Premium;
- Meu Perfil;
- Configurações;
- Novo Registro.

A disponibilidade de determinados itens é ajustada por `js/acesso-interface.js`, de acordo com o estado de acesso e o plano.

> Alguns itens do menu, como Orçamento, aparecem como indisponíveis no código atual. Sua presença no menu não significa que exista uma página funcional correspondente.

---

## 🔐 6. Documentação Técnica — Autenticação e Segurança

Esta seção apresenta a arquitetura de autenticação do Bolso Jovem, incluindo cadastro, login, proteção de senhas, gerenciamento de sessões e controle de acesso.

A implementação analisada utiliza JavaScript, Web Crypto API e armazenamento local no navegador.

### 6.1. Arquitetura da Autenticação

A autenticação está distribuída entre os seguintes arquivos e componentes:

| Arquivo / Componente | Responsabilidade |
|:---|:---|
| `components/modais.html` | Estrutura visual dos modais de cadastro, login e recuperação de senha. |
| `js/acesso.js` | Serviço principal de autenticação, cadastro, validação de credenciais e gerenciamento de sessões. |
| `js/acesso-interface.js` | Integração entre os formulários, o serviço de autenticação e a interface da plataforma. |
| `index.html` | Carregamento dos scripts necessários para o funcionamento da autenticação. |
| `localStorage` | Persistência local dos usuários, sessões e registros. |

#### Camada de Interface

O arquivo `components/modais.html` contém os elementos visuais utilizados para interação com o usuário:

- Modal de cadastro;
- Modal de login;
- Modal de recuperação de senha.

O arquivo `js/acesso-interface.js` realiza a comunicação entre esses elementos e o serviço de autenticação. Também é responsável por atualizar informações da interface, controlar redirecionamentos e refletir alterações no estado da sessão.

#### Camada de Serviço

O arquivo `js/acesso.js` concentra as principais operações do sistema:

- Cadastro de novos usuários;
- Validação dos dados informados;
- Verificação de duplicidade de e-mail e CPF;
- Geração de identificadores únicos;
- Derivação criptográfica das senhas;
- Verificação de credenciais;
- Criação e encerramento de sessões;
- Identificação do usuário autenticado;
- Verificação do nível de acesso;
- Gerenciamento de movimentações vinculadas à conta.

Essa separação facilita a manutenção do código e permite evoluir a autenticação sem concentrar todas as regras de negócio nos componentes visuais.

### 6.2. Fluxo de Cadastro

O processo de cadastro segue as seguintes etapas:

1. O usuário acessa o formulário de cadastro.
2. A interface captura os dados informados: nome, e-mail, CPF e senha.
3. O arquivo `acesso-interface.js` encaminha as informações ao método `cadastrarUsuario()`.
4. O serviço valida os campos obrigatórios, o formato do e-mail, o CPF e o comprimento mínimo da senha.
5. O sistema normaliza os dados e verifica se já existe uma conta associada ao e-mail ou CPF.
6. Um identificador único é gerado para o novo usuário.
7. A senha passa pelo processo de derivação criptográfica utilizando PBKDF2.
8. Os dados do usuário são armazenados localmente.
9. O sistema tenta iniciar uma sessão para o usuário recém-cadastrado.

### 6.3. Fluxo de Login

O processo de login segue as seguintes etapas:

1. O usuário informa seu e-mail ou CPF e sua senha.
2. A interface encaminha as informações ao método `entrar()`.
3. O sistema identifica se o campo informado corresponde a um e-mail ou CPF.
4. A conta correspondente é localizada no armazenamento.
5. A senha informada é validada por meio da comparação com o hash armazenado.
6. Se as credenciais forem válidas, o sistema cria uma sessão.
7. A interface atualiza o estado de autenticação e disponibiliza as funcionalidades correspondentes ao usuário.

Caso os dados estejam incorretos, o processo é interrompido e uma mensagem de erro é apresentada.

### 6.4. Fluxo de Encerramento de Sessão

Ao realizar o logout, o sistema remove o registro de sessão armazenado no navegador.

A interface é atualizada para refletir o encerramento da autenticação, impedindo que o usuário continue sendo reconhecido como autenticado naquela sessão local.

### 6.5. Proteção e Armazenamento de Senhas

O Bolso Jovem utiliza a API nativa **Web Crypto** para realizar a derivação criptográfica das senhas.

A implementação utiliza o algoritmo **PBKDF2 com SHA-256**.

**Parâmetros criptográficos identificados:**

| Parâmetro | Configuração |
|:---|:---|
| Algoritmo | PBKDF2 |
| Função de hash | SHA-256 |
| Iterações | 120.000 |
| Salt | 16 bytes aleatórios |
| Tamanho do hash derivado | 256 bits |
| API utilizada | Web Crypto API |

#### Processo de Proteção

Durante o cadastro, a senha original não é armazenada diretamente.

O sistema realiza as seguintes operações:

1. Gera um salt aleatório e individual para o usuário.
2. Utiliza PBKDF2 com SHA-256 para derivar um hash a partir da senha e do salt.
3. Converte os resultados para Base64.
4. Armazena o algoritmo, o salt e o hash associado ao usuário.

A estrutura armazenada segue o seguinte formato conceitual:

```javascript
{
    algoritmo: "PBKDF2-SHA-256",
    salt: "SALT_EM_BASE64",
    hash: "HASH_EM_BASE64"
}
```

Durante o login, a senha informada é processada novamente com o salt armazenado. O resultado é comparado ao hash registrado.

O acesso somente é autorizado quando a validação é concluída com sucesso.

> **Importante:** o processo é uma derivação criptográfica de senha, e não uma criptografia reversível. Portanto, a senha original não pode ser recuperada a partir do hash armazenado.

### 6.6. Gerenciamento de Sessões

A implementação atual utiliza `localStorage` para manter o estado de autenticação no navegador.

O registro de sessão segue a seguinte estrutura conceitual:

```javascript
{
    versao: 1,
    usuarioId: "IDENTIFICADOR_DO_USUARIO",
    criadaEm: "DATA_DE_CRIACAO"
}
```

O sistema utiliza o identificador do usuário para localizar os dados da conta e determinar qual usuário está autenticado.

#### Chaves de Armazenamento da Autenticação

| Chave | Finalidade |
|:---|:---|
| `bolsojovem:usuarios:v1` | Armazenamento dos dados dos usuários cadastrados. |
| `bolsojovem:sessao:v1` | Armazenamento da sessão ativa. |
| `bolsojovem:registros:v1:<id>` | Movimentações financeiras vinculadas ao identificador da conta. |

#### Persistência e Atualização

A sessão é consultada a partir dos dados armazenados localmente.

O sistema também utiliza o evento `storage` para identificar alterações realizadas em outras abas do navegador.

Quando uma alteração de autenticação ocorre, a interface pode ser atualizada por meio do evento personalizado:

```javascript
bolsojovem:sessao-alterada
```

Esse mecanismo permite manter a interface sincronizada com o estado de autenticação.

### 6.7. Tokens de Autenticação

A versão analisada não utiliza autenticação baseada em JWT ou tokens de acesso.

Não foram identificados mecanismos de:

- Access Token;
- Refresh Token;
- JWT;
- Cookies de autenticação;
- Validação de sessão em servidor.

O controle atual é realizado por meio de um registro local de sessão associado ao identificador do usuário.

Portanto, o registro armazenado no navegador não deve ser interpretado como um token seguro de autenticação para aplicações com backend.

### 6.8. Controle de Acesso e Permissões

O sistema possui verificações relacionadas ao nível de acesso do usuário e à disponibilidade de funcionalidades, incluindo recursos associados ao plano Premium.

Na implementação analisada, essas verificações são realizadas no lado do cliente, utilizando as informações disponíveis no armazenamento local.

Esse mecanismo permite controlar a apresentação de funcionalidades na interface, mas não representa uma autorização segura para operações protegidas.

Em uma arquitetura com backend, as permissões deverão ser verificadas também no servidor, impedindo que alterações feitas diretamente no navegador liberem recursos restritos.

### 6.9. Validações Implementadas

O processo de cadastro realiza verificações para reduzir inconsistências nos dados recebidos.

Entre as validações identificadas estão:

- Preenchimento dos campos obrigatórios;
- Validação do formato do e-mail;
- Verificação do CPF com 11 dígitos;
- Comprimento mínimo de oito caracteres para a senha;
- Normalização de e-mail e CPF;
- Verificação de e-mail já cadastrado;
- Verificação de CPF já cadastrado;
- Validação das credenciais durante o login.

> **Observação:** a validação do CPF identificada nessa implementação verifica o comprimento informado, não sendo equivalente à validação completa dos dígitos verificadores do documento.

### 6.10. Recuperação de Senha

A interface do Bolso Jovem apresenta um modal destinado à recuperação de senha.

Entretanto, na implementação analisada, não foi identificado um fluxo completo com:

- Envio de e-mail;
- Geração de token temporário;
- Validação de token;
- Expiração de solicitação;
- Redefinição de senha validada por servidor.

Assim, o recurso deve ser considerado uma interface demonstrativa, e não um serviço completo de recuperação de credenciais.

### 6.11. Segurança: Limitações e Pontos de Atenção

Embora a implementação utilize recursos criptográficos para proteger as senhas, o armazenamento local apresenta limitações importantes.

**Armazenamento no localStorage**

Os dados armazenados no `localStorage` podem ser acessados e modificados pelo próprio navegador. Além disso, scripts executados indevidamente na página, como em um cenário de XSS, podem ter acesso a essas informações.

**Sessões sem validação no servidor**

Como não existe validação de sessão em backend nessa implementação, o estado de autenticação depende dos dados locais. Isso permite que um usuário com conhecimento técnico manipule os registros do navegador.

**Controle de acesso no Front-end**

As verificações de acesso Premium são realizadas no cliente. Por isso, não devem ser consideradas uma barreira de segurança para recursos que exigem autorização.

**Processamento de senhas no cliente**

O uso de PBKDF2 com Web Crypto protege a representação armazenada da senha, mas não substitui uma arquitetura de autenticação no servidor. O backend deve ser responsável por validar credenciais e proteger os dados de autenticação.

### 6.12. Recomendações de Evolução da Segurança

Para aumentar a segurança e preparar a plataforma para uso em produção, recomenda-se:

1. Implementar uma API de autenticação conectada ao banco de dados.
2. Realizar a derivação e validação das senhas no servidor, utilizando parâmetros atualizados e adequados à tecnologia escolhida.
3. Implementar gerenciamento seguro de sessões.
4. Utilizar cookies com atributos `HttpOnly`, `Secure` e `SameSite`, caso seja adotada autenticação baseada em cookies.
5. Implementar expiração e invalidação de sessões.
6. Realizar validação de permissões no backend.
7. Implementar recuperação de senha com tokens temporários, expiração e uso único.
8. Adotar proteções contra XSS, CSRF e tentativas automatizadas de acesso.
9. Evitar exposição de dados pessoais e credenciais em logs e mensagens de erro.
10. Implementar políticas de privacidade, retenção e proteção de dados compatíveis com a LGPD.

### 6.13. Operações Disponíveis no Serviço

O serviço central de acesso está implementado em `js/acesso.js` e é disponibilizado globalmente como `BolsoJovemAcesso`.

Entre as operações disponíveis estão:

| Método | Finalidade |
|:---|:---|
| `cadastrarUsuario(dados)` | Cadastro de uma nova conta. |
| `entrar(identificador, senha)` | Autenticação utilizando e-mail ou CPF. |
| `encerrarSessao()` | Encerramento da sessão atual. |
| `obterUsuarioAtual()` | Recuperação dos dados do usuário autenticado. |
| `estaConectado()` | Verificação da existência de uma sessão. |
| `obterNivelAcesso()` | Consulta do nível de acesso da conta. |
| `atualizarAssinaturaAtual(dados)` | Atualização do estado demonstrativo da assinatura. |
| `listarRegistrosDoUsuario()` | Consulta das movimentações vinculadas ao usuário. |
| `adicionarRegistro(dados)` | Cadastro de movimentação financeira. |
| `excluirRegistro(identificador)` | Exclusão de movimentação financeira. |

### 6.14. Tecnologias e Recursos da Autenticação

| Tecnologia / Recurso | Aplicação |
|:---|:---|
| JavaScript | Regras de autenticação e integração com a interface. |
| Web Crypto API | Derivação criptográfica das senhas. |
| PBKDF2 | Proteção das senhas por derivação de chave. |
| SHA-256 | Função de hash utilizada no PBKDF2. |
| `localStorage` | Persistência local de usuários e sessões. |
| UUID | Identificação única dos usuários. |
| Custom Events | Comunicação de alterações no estado da sessão. |
| Storage Event | Sincronização entre abas do navegador. |

### 6.15. Considerações Técnicas sobre Autenticação

A autenticação do Bolso Jovem foi estruturada com separação entre interface e regras de negócio, utilizando recursos nativos do navegador e mecanismos de derivação criptográfica para o tratamento das senhas.

A solução atende ao propósito de demonstrar o funcionamento de cadastro, login e gerenciamento local de usuários em um projeto acadêmico de desenvolvimento Front-end.

Entretanto, o modelo atual não deve ser considerado uma solução de autenticação pronta para produção, principalmente por depender do armazenamento local e não possuir validação de identidade e autorização em servidor.

A evolução da arquitetura para um backend integrado a banco de dados permitirá centralizar a autenticação, fortalecer a proteção das informações pessoais e financeiras e estabelecer controles de acesso mais confiáveis.

---

## ♿ 7. Acessibilidade

O projeto inclui recursos voltados à acessibilidade, buscando proporcionar uma navegação mais inclusiva e facilitar o acesso às informações.

**Recursos implementados:**

- Barra de acessibilidade com controles de aumento e redução de fonte;
- Modo de alto contraste;
- Leitura em voz alta do texto selecionado ou do conteúdo principal, utilizando a Speech Synthesis API do navegador;
- Integração com VLibras;
- Atributos e estados acessíveis em componentes interativos, como `aria-label`, `aria-expanded`, `aria-hidden` e gerenciamento de foco;
- Uso de `inert` no cartão interativo da página inicial para evitar foco em conteúdo oculto.

**Arquivos principais:**

- `js/acessibilidade.js`;
- `css/acessibilidade.css`;
- `js/vlibras.js`.

> A disponibilidade e o comportamento da leitura em voz alta dependem do suporte do navegador e das vozes instaladas no dispositivo.

---

## 🚀 8. Como Executar o Projeto Localmente

Para executar o Bolso Jovem em ambiente local, siga as instruções abaixo.

### 8.1. Pré-requisitos

- Git instalado;
- Visual Studio Code ou editor de código equivalente;
- Navegador atualizado;
- Extensão de servidor local, como Live Server.

### 8.2. Clonar o Repositório

Abra o terminal e execute:

```bash
git clone https://github.com/kailanibittencourt/bolsoJovem.git
```

Entre na pasta do projeto:

```bash
cd bolsoJovem
```

### 8.3. Executar a Aplicação

1. Abra a pasta do projeto no Visual Studio Code.
2. Localize o arquivo `index.html`.
3. Clique com o botão direito sobre o arquivo.
4. Selecione **Open with Live Server**.
5. Acesse o endereço local fornecido pela extensão.

> A execução por servidor local é recomendada porque algumas páginas utilizam recursos de navegador e carregamento de componentes que podem não funcionar corretamente ao abrir os arquivos diretamente pelo caminho `file://`.

---

## 📊 9. Funcionalidades Implementadas e Pontos de Evolução

A tabela abaixo diferencia os recursos localizados no código atual daqueles que ainda precisam ser integrados ou desenvolvidos.

| Recurso | Situação observada |
|:---|:---|
| Página inicial e cartão interativo | Implementado. |
| Cadastro e login demonstrativos | Implementados com armazenamento local. |
| Derivação criptográfica de senhas | Implementada com PBKDF2 e SHA-256. |
| Sessão local e identificação da conta | Implementadas. |
| Cadastro e exclusão de movimentações em Meus Registros | Implementados. |
| Pesquisa, filtros e paginação em Meus Registros | Implementados. |
| Indicadores mensais em Meus Registros | Implementados. |
| Painel com gráfico semanal e filtros | Implementado com armazenamento separado. |
| Sincronização entre Meu Painel e Meus Registros | Não identificada; os scripts usam estruturas diferentes. |
| Criação de meta | Cria cartão na interface; sem persistência identificada. |
| Edição de movimentações | Não identificada na interface atual. |
| Educação Financeira com conclusão de mundos | Implementada com armazenamento local. |
| Jornada Financeira com XP e ranks | Implementada de forma demonstrativa. |
| Integração entre conclusão educativa e XP | Não identificada. |
| Perfil e foto | Armazenamento local implementado. |
| Preferências e tema escuro | Implementados localmente. |
| Notificações reais e autenticação em dois fatores | Não identificadas. |
| Pagamento/assinatura Premium real | Não identificado; fluxo demonstrativo. |
| Recuperação de senha por e-mail | Não identificada integração de envio. |
| Formulário de contato conectado a atendimento | Não identificado. |
| Banco de dados remoto e sincronização entre dispositivos | Não identificados na versão pública analisada. |
| Integração com WhatsApp e IA | Ideia para evolução futura, não implementada no código inspecionado. |

### 9.1. Próximas Evoluções Recomendadas

Para ampliar a funcionalidade e a confiabilidade da plataforma, são recomendadas as seguintes melhorias:

- Unificar o armazenamento das transações para que Meu Painel e Meus Registros utilizem a mesma fonte de dados;
- Implementar persistência de metas e sua associação à conta;
- Desenvolver edição de movimentações;
- Integrar a conclusão dos conteúdos educativos ao XP da Jornada;
- Substituir os dados demonstrativos por dados calculados a partir de uma única fonte;
- Implementar backend e banco de dados para autenticação e sincronização;
- Adicionar serviços reais de recuperação de senha, notificações e atendimento, caso façam parte do escopo;
- Integrar um provedor de pagamento somente se o projeto evoluir para uma operação comercial;
- Revisar os textos de Privacidade e Termos conforme a arquitetura efetivamente adotada.

---

## 👥 10. Equipe

Projeto desenvolvido pela equipe **Bolso Jovem — Grupo 2, Turma 12**, no curso de Front-end do PROA.

| Integrante | Responsabilidade |
|:---|:---|
| Kailani Bittencourt | Product Owner (PO) |
| Pedro Coelho | Desenvolvimento Front-end |
| Gustavo Rentanero | Desenvolvimento Front-end |
| Guilherme Romano | Desenvolvimento Front-end |
| Vitoria | UX Design |

---

## 📚 11. Referências Técnicas

### Documentação do Projeto

- [Repositório oficial — Bolso Jovem](https://github.com/kailanibittencourt/bolsoJovem)
- [Site publicado](https://bolsojovem.netlify.app)
- [Apresentação do projeto](https://docs.google.com/presentation/d/1fLUHqY8gfhiqYnpCz91O_5G5mF4_tDprFkPown67oio/edit?usp=sharing)

### Arquivos de Autenticação

- [Serviço de autenticação — acesso.js](https://github.com/kailanibittencourt/bolsoJovem/blob/main/js/acesso.js)
- [Interface de autenticação — acesso-interface.js](https://github.com/kailanibittencourt/bolsoJovem/blob/main/js/acesso-interface.js)
- [Componentes de autenticação — modais.html](https://github.com/kailanibittencourt/bolsoJovem/blob/main/components/modais.html)

### Referências de Tecnologia e Segurança

- [MDN — Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [MDN — Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [OWASP — Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [OWASP — Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)

---

## 📌 12. Observações sobre o Escopo do Projeto

O Bolso Jovem foi desenvolvido como protótipo acadêmico para demonstrar conceitos de desenvolvimento Front-end, organização financeira e educação financeira.

Esta documentação descreve os arquivos e comportamentos encontrados no repositório analisado.

Recursos apresentados visualmente, planejados ou simulados foram identificados como tais, para não confundir proposta de evolução com funcionalidade concluída.

A plataforma possui finalidade educacional e demonstrativa, não devendo ser utilizada como sistema de armazenamento de informações financeiras reais ou sensíveis.

---

<p align="center">
  <strong>💚 Bolso Jovem</strong><br>
  <em>Seu dinheiro. Suas escolhas. Seu futuro.</em>
</p>

<p align="center">
  Desenvolvido com dedicação pela equipe Grupo 2 — Turma 12 | PROA
</p>
