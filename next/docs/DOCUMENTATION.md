# Documentação do Projeto Next.js - AntiGolpe

## 1. Visão Geral

O frontend do projeto AntiGolpe é construído com Next.js e TypeScript, fornecendo uma interface de usuário moderna, responsiva e interativa para o sistema. Ele se comunica com o backend Django para lidar com autenticação, gerenciamento de dados e outras operações do lado do servidor.

## 2. Estrutura de Pastas

O projeto segue uma estrutura de pastas bem organizada para separar as preocupações e promover a manutenibilidade.

- **`src/app`**: Contém as páginas e rotas principais do aplicativo, incluindo a página inicial, painel, perfil e páginas de conteúdo estático (por exemplo, política de privacidade, termos de serviço).
- **`src/components`**: Abriga os componentes reutilizáveis da interface do usuário, como botões, modais e seções de layout.
- **`src/context`**: Fornece o gerenciamento de estado global usando a API de Contexto do React, principalmente para autenticação.
- **`src/hooks`**: Contém hooks customizados do React que encapsulam a lógica reutilizável.
- **`src/lib`**: Inclui funções utilitárias e inicialização para bibliotecas de terceiros como Firebase e Stripe.
- **`src/services`**: Define os serviços para comunicação com a API de backend.
- **`src/styles`**: Contém os arquivos de estilo global, incluindo CSS e animações.

## 3. Componentes Principais

### 3.1. `AuthContext.tsx`

Este contexto fornece o estado de autenticação e as funções para toda a aplicação. Ele lida com:

- Registro e login de usuário usando a autenticação do Firebase.
- Login com o Google.
- Logout e gerenciamento de sessão.
- Atualização das informações do perfil do usuário.

### 3.2. Serviços (`services/`)

- **`apiService.ts`**: Uma classe utilitária para fazer requisições HTTP para o backend, padronizando o tratamento de erros e a configuração de cabeçalhos.
- **`backendService.ts`**: Centraliza todas as chamadas de API para o backend, incluindo autenticação, gerenciamento de perfil e operações de pagamento.
- **`contactService.ts`**: Lida com o envio de e-mails de contato através da API de backend.

### 3.3. Hooks (`hooks/`)

- **`useScrollAnimation.ts`**: Aplica animações aos elementos com base na posição de rolagem.
- **`useSectionObserver.ts`**: Usa a API de Intersection Observer para detectar quando os elementos entram na viewport, acionando animações ou outras ações.

### 3.4. Biblioteca (`lib/`)

- **`firebase.ts`**: Inicializa e exporta as instâncias do Firebase Auth e outros serviços do Firebase.
- **`stripe.ts`**: Inicializa o Stripe.js para processamento de pagamentos no lado do cliente.
- **`renderPHP.ts`**: Uma função utilitária para executar scripts PHP do backend, se necessário.

## 4. Fluxos de Trabalho Principais

### 4.1. Autenticação de Usuário

1. O usuário interage com os componentes de login ou registro na interface do usuário.
2. O `AuthContext` é usado para acionar as funções de autenticação do Firebase (por exemplo, `signInWithEmailAndPassword`, `signInWithPopup`).
3. Após a autenticação bem-sucedida com o Firebase, um token de ID é enviado para o backend Django para verificação.
4. O backend cria uma sessão e retorna um cookie de sessão para o frontend, que é usado para autenticar as solicitações subsequentes.

### 4.2. Interação com o Backend

- Todas as comunicações com o backend são tratadas através dos serviços definidos em `src/services`.
- O `backendService` usa o `apiService` para fazer requisições para os endpoints da API do Django, enviando e recebendo dados no formato JSON.

### 4.3. Pagamentos com Stripe

1. O usuário seleciona um plano de assinatura na interface do usuário.
2. O frontend chama o `backendService` para criar uma sessão de checkout do Stripe.
3. O backend retorna uma URL de sessão de checkout, e o frontend redireciona o usuário para a página de pagamento do Stripe.
4. Após o pagamento bem-sucedido, o usuário é redirecionado de volta para a aplicação.

## 5. Configuração e Instalação

Para executar o projeto Next.js localmente, siga estas etapas:

1. Navegue até o diretório `next`.
2. Instale as dependências: `npm install`
3. Crie um arquivo `.env.local` e configure as variáveis de ambiente necessárias (por exemplo, chaves de API do Firebase, chave publicável do Stripe).
4. Inicie o servidor de desenvolvimento: `npm run dev`

Consulte o arquivo `next/README.md` para obter informações mais detalhadas sobre os scripts disponíveis e as práticas recomendadas.
