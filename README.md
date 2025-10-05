# Prenta

Plataforma de aceleração de candidaturas com automações, currículos inteligentes e analytics em tempo real.

## Monorepo

- `apps/web` – Frontend Next.js + Tailwind (landing page, onboarding dinâmico e dashboard demo).
- `apps/api` – Backend NestJS com endpoints REST de referência.
- `packages` – Espaço reservado para bibliotecas compartilhadas (tipos, SDKs, UI kits).

## Pré-requisitos

- Node.js 20+
- pnpm 9+

## Instalação

```bash
pnpm install --filter web # instala dependências do frontend (gera pnpm-lock automaticamente)
pnpm install --filter api # instala dependências do backend
```

> O scaffold inicial usa `npm`. Reinstale com `pnpm install` para alinhar com o monorepo.

## Scripts úteis

```bash
pnpm dev:web    # inicia o Next.js em modo desenvolvimento
pnpm dev:api    # inicia o NestJS com watch
pnpm lint       # roda eslint em todos os workspaces
pnpm build      # build completo (web + api)
```

## Frontend (Next.js)

- Landing page com seções: hero, fluxograma de uso, benefícios, depoimentos e CTA final.
- Onboarding/questionário dinâmico (`/onboarding`) com feedback motivacional, cards interativos e resumo do perfil dentro do layout da área autenticada.
- Dashboard autenticado (`/dashboard`) com cards de métricas, vagas salvas, alertas, currículos versionados e kits de aplicação (dados mockados).
- Rotas internas organizadas em `src/app/(app)` usando o layout `sidebar-07` do shadcn para navegação fixa.
- Fluxo de autenticação com layout dedicado (`/login` e `/register`) e formulário de cadastro dinâmico para capturar preferências do candidato.

### UI kit (shadcn)

- CLI configurada (`.mcp.json`) para uso do servidor shadcn via MCP nos IDEs suportados.
- Componentes adicionados: sidebar responsiva, botão, inputs, dropdowns, skeletons etc. (ver `src/components/ui`).
- Para adicionar novos blocos/componentes:

  ```bash
  pnpm dlx shadcn@latest add <componente-ou-bloco>
  ```

- Ajustar os imports para `@/lib/utils` e `@/hooks/use-mobile` conforme o padrão deste projeto.

## Backend (NestJS)

Endpoints REST iniciais com dados mockados para consumo do MVP:

- `GET /api` – status do serviço.
- `GET /api/users/profile`
- `GET /api/applications`, `GET /api/applications/metrics`
- `GET /api/jobs`, `GET /api/jobs/saved`
- `GET /api/resumes`
- `GET /api/payments/plans`, `GET /api/payments/subscription`

## Próximos passos sugeridos

1. Configurar camada de persistência (PostgreSQL) e repositórios NestJS.
2. Integrar autenticação (Keycloak/Auth0) e proteger rotas do dashboard.
3. Conectar frontend aos endpoints reais (React Query/RTK Query) e implementar estado global.
4. Integrar Stripe para checkout de planos e webhooks.
5. Mapear integrações com APIs de vagas e estruturar serviços de automação.

## Roadmap de produto

1. **MVP 1.0** – Landing page, onboarding dinâmico, dashboard básico, Stripe.
2. **1.1** – Busca de vagas integrada, favoritos, relatórios.
3. **1.2** – Automação de candidaturas, currículos IA, kits.
4. **2.0** – Matching inteligente e feedback automatizado.
