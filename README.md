# MostraLoja — sua loja bonita num link

<div align="center">

[![CI](https://github.com/leorecoa/Projeto-Site-Mansao-Maromba/actions/workflows/ci.yml/badge.svg)](https://github.com/leorecoa/Projeto-Site-Mansao-Maromba/actions/workflows/ci.yml)
[![Deploy](https://github.com/leorecoa/Projeto-Site-Mansao-Maromba/actions/workflows/deploy.yml/badge.svg)](https://github.com/leorecoa/Projeto-Site-Mansao-Maromba/actions/workflows/deploy.yml)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Vitest-Testes-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
[![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?style=flat-square&logo=playwright&logoColor=white)](https://playwright.dev/)

</div>

## Visão geral

SaaS de vitrine para o dono montar a loja sem dificuldade: foto, preço e produtos em telas simples; cliente vê a vitrine e pede pelo WhatsApp. Base reaproveitada com auth, checkout, admin, segurança e qualidade de entrega.

Identidade visual própria e clean: branco, preto e azul, com movimento de scroll suave e respeito a `prefers-reduced-motion`. A vitrine pública mostra produto, preço e pedido sem dificuldade.

A vitrine pública revela os produtos com movimento ao rolar, cards claros com foto, preço e botão de adicionar ao pedido. Um teste de contrato impede o retorno do visual escuro com brilho.

## Demo

- Live: `https://projeto-site-mansao-maromba.vercel.app/`
- Repositório: `https://github.com/leorecoa/Projeto-Site-Mansao-Maromba`

## Decisões de arquitetura

- Supabase como backend para reduzir boilerplate sem perder controle SQL.
- Checkout via RPC SQL (`create_order`) para atomicidade transacional.
- RLS + RBAC para isolamento de acesso e proteção da área administrativa.
- Edge Functions para operações sensíveis e integrações externas.
- ErrorBoundary global para resiliência da UI.

## Stack

### Frontend

- React 19
- TypeScript
- Vite
- React Router
- Zustand
- TanStack Query
- Tailwind CSS

### Backend e plataforma

- Supabase Auth
- Supabase Postgres
- Supabase Storage
- Supabase Edge Functions (`process-order`, `payment-webhook`, `send-email`)

## Funcionalidades

### Autenticação

- Login por email/senha.
- Login com Google OAuth.
- Callback OAuth endurecido (tratamento de erro e redirect).
- Fluxo de login ajustado para reduzir latência percebida.
- Cadastro com feedback robusto e tratamento de erros comuns.

### Loja e checkout

- Catálogo e detalhes de produto.
- Carrinho com persistência local.
- Checkout com criação de pedido via RPC SQL (`create_order`).
- Validação de estoque no backend.
- Página de sucesso com `orderId`.

### Admin

- Rotas protegidas para admins.
- CRUD de produtos.
- Upload de imagem com validação de tipo/tamanho e bucket configurável.
- Gestão de pedidos.

### UX e resiliência

- Páginas institucionais: Termos, Privacidade, FAQ.
- Página 404 e página de erro.
- ErrorBoundary global para falhas inesperadas na UI.
- Catálogo com tempo limite de 5 segundos e retorno aos produtos locais se o Supabase não responder, sem travar o login.

## Segurança

- RBAC para área administrativa (`user_profiles.role`).
- Service role restrita ao backend/edge (não usar no frontend).
- Webhook com validação de assinatura.
- Sanitização/validação de entrada e tratamento de erro consistente.
- Cabeçalhos de segurança na Vercel: CSP compatível com Tailwind CDN, Google Fonts, Supabase, ViaCEP, QR, mapa do Google e Tag Manager, além de HSTS, Referrer-Policy e Permissions-Policy.

## Qualidade

### Testes locais

- Unit/integration: `npm test`
- E2E: `npm run test:e2e`

### Qualidade de código local

- Lint: `npm run lint`
- Format check: `npm run format:check`
- Environment guard: `npm run env:check`
- Secrets scan: `npm run secrets:scan`

### Convenção de commits

- Commit messages validadas com Commitlint (`@commitlint/config-conventional`).
- Hook `commit-msg` via Husky executa: `npx --no -- commitlint --edit "$1"`.
- Use formato Conventional Commits, ex.: `feat: adiciona validação de checkout`.

### CI

Workflow em `.github/workflows/ci.yml`:

- lint + format check + env check + secrets scan + type-check + build
- testes com cobertura dos módulos unitários (`npm run test:coverage`); o restante da interface é coberto pelos gates E2E
- preview nativo da Vercel em cada pull request
- gate E2E de checkout crítico
- gate E2E de ErrorBoundary (com artifact do Playwright); a prova pública sempre roda e a prova admin pula nomeada somente se a credencial admin estiver ausente, inválida ou não confirmada, ou se a autenticação ficar sem resposta/indisponível no Supabase

### CD

Workflow em `.github/workflows/cd.yml`, a cada push na `main`:

- quality gate (type-check, testes unitários e build) antes de qualquer deploy
- Edge Functions (`send-email`, `payment-webhook`, `process-order`) publicadas com Supabase CLI em versão fixada e `supabase/config.toml` no repositório
- preflight na Management API do Supabase antes de publicar as funções: segredo ausente, token inválido/expirado, referência de projeto não encontrada ou projeto não ativo pulam nomeados com aviso no log, sem bloquear o deploy do frontend; erro de código/bundle da função continua falhando o CD
- frontend publicado na Vercel depois das funções

## Setup

### 1) Instalar dependências

```bash
npm install
```

### 2) Variáveis de ambiente

Crie `.env` baseado em `.env.example`.

Mínimo para rodar frontend:

```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

Para admin upload:

```env
VITE_SUPABASE_PRODUCTS_BUCKET=product-images
VITE_PRODUCTS_ALLOWED_MIME_TYPES=image/jpeg,image/png,image/webp,image/gif
VITE_PRODUCTS_MAX_FILE_SIZE_MB=5
```

### 3) Rodar projeto

```bash
npm run dev
```

### Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run format
npm run format:check
npm run env:check
npm run secrets:scan
npm run type-check
npm test
npm run test:coverage
npm run test:e2e
```

## Documentação

- Índice geral: `docs/README.md`
- Arquitetura: `docs/architecture/TECHNICAL_DEEP_DIVE.md`
- Backend e Supabase: `docs/backend/`
- DevOps e ambientes: `docs/devops/`
- Testes: `docs/testing/`
- Analytics: `docs/analytics/`

## Limites

- Parte do pagamento ainda está simplificada e deve evoluir para confirmação full webhook-first.
- Observabilidade pode evoluir com stack dedicada (ex.: Sentry + painel de funil).

## Uso de IA

Uso de AI como ferramenta de aceleração em análise, implementação e revisão, mantendo responsabilidade integral sobre arquitetura e decisões críticas.

## Autor

- Leandro Jessé
- GitHub: `leorecoa`

## Licença

Projeto de portfólio e estudo. Nenhuma licença de uso, cópia, modificação ou distribuição é concedida por este repositório.

---

Se quiser contexto de arquitetura para entrevista sênior, leia `docs/architecture/TECHNICAL_DEEP_DIVE.md`.
