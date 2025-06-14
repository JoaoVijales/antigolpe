# Documentação do Frontend (Next.js)

Este diretório contém a documentação referente ao frontend do projeto AntiGolpe, desenvolvido em Next.js.

## Índice
- [Visão Geral](#visão-geral)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Configuração e Instalação](#configuração-e-instalação)
- [Scripts Principais](#scripts-principais)
- [Boas Práticas](#boas-práticas)
- [Referências](#referências)

## Visão Geral
O frontend utiliza Next.js para fornecer uma interface web moderna, responsiva e segura para usuários e administradores do sistema AntiGolpe.

## Estrutura de Pastas
- `src/app/` - Páginas e rotas principais da aplicação.
- `src/components/` - Componentes reutilizáveis de UI.
- `src/context/` - Contextos globais (ex: autenticação, tema).
- `src/hooks/` - Hooks customizados.
- `src/lib/` - Funções utilitárias e integrações externas.
- `src/services/` - Serviços de API e comunicação com backend.
- `src/styles/` - Estilos globais e temas.
- `public/` - Arquivos estáticos (imagens, ícones).

## Configuração e Instalação
1. Acesse o diretório `next/`.
2. Instale as dependências:
   ```sh
   npm install
   ```
3. Configure variáveis de ambiente conforme necessário (exemplo: `.env.local`).
4. Inicie o servidor de desenvolvimento:
   ```sh
   npm run dev
   ```

## Scripts Principais
- `npm run dev` — Inicia o servidor de desenvolvimento.
- `npm run build` — Gera a build de produção.
- `npm start` — Inicia o servidor em modo produção.

## Boas Práticas
- Utilize componentes reutilizáveis sempre que possível.
- Separe lógica de negócio em hooks e serviços.
- Mantenha o código limpo e documentado.
- Utilize o ESLint e siga as regras de linting do projeto.

## Referências
- [Documentação oficial do Next.js](https://nextjs.org/docs)
- [Guia de Estilo do Projeto](../README_GERAL.md)

---

Para dúvidas ou sugestões, consulte o README principal do projeto ou entre em contato com os mantenedores.
