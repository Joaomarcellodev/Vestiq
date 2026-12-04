# Plano de Implementação

Deriva das 7 sprints do SDD §39, detalhado em features com dependências técnicas.
Status: **atualizar a cada PR**.

## Legenda de status

`⬜ não iniciado` · `🟨 em andamento` · `✅ concluído`

## Fase 0 — Fundação técnica

| Item | Status |
| --- | --- |
| Scaffold Next.js 16 + TS estrito + Tailwind (tokens do design) | ✅ |
| Tooling: ESLint, Prettier, Husky + lint-staged, EditorConfig | ✅ |
| Testes: Vitest + Testing Library + Playwright | ✅ |
| Supabase CLI + `config.toml` + clients (browser/server/admin) | ✅ |
| Validação de env (Zod, fail-fast) | ✅ |
| Proxy de sessão + guarda de rota | ✅ |
| Estrutura de pastas do SDD (`features/`, `components/`, `lib/`, `specs/`) | ✅ |
| Documentação: ARCHITECTURE, DATA_MODEL, SECURITY, TESTING, ADRs | ✅ |
| CI GitHub Actions (lint → typecheck → test → e2e) — `.github/workflows/ci.yml` | ✅ |
| ~~Configurar provedores OAuth (Google, Apple)~~ — descartado: login só por email e senha, conta criada pelo convite (ADR-0002 revisada) | — |
| `develop` protegida no GitHub | ⬜ |
| Ambiente local Supabase (portas 544xx) + migrations 0001–0009 aplicadas | ✅ |
| Seed de desenvolvimento (`scripts/seed.mjs`) | ✅ |
| 70 testes unit/integration + 5 E2E verdes; `build`/`lint`/`typecheck` limpos | ✅ |

## Fase 1 — Modelo de dados & RLS

| Item | Ref | Status |
| --- | --- | --- |
| Migration `0001` enums + `profiles` + trigger `on_auth_user_created` | §23 | ✅ |
| Funções auxiliares RLS (`auth_org_ids`, `is_org_member`, `has_org_role`, `shares_network`) — migrations 0002/0003 | SECURITY | ✅ |
| Trigger `set_updated_at` (migration 0006) | — | ✅ |
| Seed de demonstração (fábrica, 2 revendedoras, rede) — em `scripts/seed.mjs`, não em `seed.sql` | — | ✅ |
| Suíte de testes de RLS com 2 tenants (`*.integration.test.ts` de cada feature) | RNF-SEC-002 | ✅ |

As demais migrations acompanham cada feature.

## Fase 2 — Design System

| Item | Status |
| --- | --- |
| Tokens no `tailwind.config.ts` + `globals.css` | ✅ |
| Atoms: Button, TextField, Checkbox, Icon, Badge, Spinner, Logo | ✅ |
| Atoms restantes: Avatar, IconButton, Label, Toggle | ⬜ |
| Molecules: SearchInput, PriceField, MoneyInput, StockBadge, FormField, SegmentedControl, EmptyState | ⬜ |
| Organisms: TopAppBar, BottomNav | 🟨 |
| Organisms: SidebarNav (desktop), ProductForm, InventoryTable, OfferCard, NegotiationPanel, SalesTable | ⬜ |
| Templates: AppShell | 🟨 |
| Templates: AuthTemplate, ManagementTemplate, MarketplaceTemplate | ⬜ |

## Fase 3 — Features (ordem e dependências)

| # | Feature | Sprint | RF | Telas | Depende de | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **auth** | 1 | RF-AUTH-001..004 | login | Fase 0 | ✅ |
| 2 | **organizations** | 1 | base RF-NET, RF-AUTH-004 | — | auth | ✅ |
| 3 | **network** | 1 / 6 | RF-NET-001..008 | rede conectada 1·2, perfil da revendedora | organizations | ✅ back-end + telas base + email de convite pelo Supabase Auth (senha definida no aceite); perfil público da revendedora (`/rede/revendedoras/[id]`, migration 0044, VES-65) |
| 4 | **catalog** | 2 | RF-PROD-001..006 | novo produto, detalhes do produto, inventário | organizations | ✅ CRUD funcional; upload e gestão de fotos (capa, remover), archive UI (arquivar publica o estoque como ofertas na rede, VES-69, `0025`), gestão de categorias (`/produtos/categorias` + filtro) e edição das variações (VES-68, `0027`) prontos |
| 5 | **inventory** | 3 | RF-INV-001..006 | inventário, detalhes do produto | catalog | ✅ RPCs + controles + histórico de movimentações por variação; tela de inventário pendente |
| 6 | **customers** | 3 | RF-CUSTOMER-001..004 | clientes, detalhes do cliente | organizations | ✅ CRUD + histórico + editar/arquivar na UI |
| 7 | **sales** | 3 | RF-SALE-001..009 | registrar venda, vendas | inventory, customers | ✅ confirmar/cancelar transacional + telas |
| 8 | **offers** | 4 | RF-OFFER-001..007 | detalhes da oferta, rede | inventory, network | ✅ publicar/cancelar + feed com busca e foto + detalhe; peers veem o produto pela projeção pública (0022); fotos próprias da oferta (0026, VES-106); filtros do feed pendentes |
| 9 | **negotiations** | 5 | RF-NEG-001..009 | negociações, chat de negociação | offers | ✅ proposta→aceite→conclusão transacional + timeline |
| 10 | **dashboard (revendedora)** | 3→6 | RF-DASH-001 | dashboard | sales, inventory, offers, negotiations | 🟨 KPIs principais; falta "mais vendidos", highlights da rede |
| 11 | **dashboard (fábrica)** | 6 | RF-FACTORY-DASH-001 | (nova) | network, offers, negotiations | ✅ `/rede-fabrica` lê a view `security_barrier` `factory_network_stats` (migration 0028, VES-61/75): só agregados por rede; convites pendentes fora da contagem (VES-76) |

Cada feature: `SPEC → ACCEPTANCE → TESTS` (em `specs/<feature>/`) → migration + RLS
→ `queries.ts`/`actions.ts` → componentes → composição da página → testes → PR
(checklist SDD §42).

## Fase 5 — Evoluções pós-MVP (SDD §6 "possíveis evoluções")

| # | Feature | RF | Telas | Depende de | Status |
| --- | --- | --- | --- | --- | --- |
| 12 | **suppliers** — busca de fornecedores e produtos (SPEC-011) | RF-SUP-001..004 | `/fornecedores`, fornecedor, produto do fornecedor | network, catalog (RF-PROD-007) | ✅ |
| 13 | **supply-orders** — pedido de abastecimento ao fornecedor (SPEC-012) | RF-ORD-001..006 | pedido (grade cor × tamanho), `/pedidos`, detalhe | suppliers | ✅ pedido + resposta da fábrica; despacho/recebimento/entrada no estoque pendentes |
| 14 | **negotiations** — chat em tempo real (ADR-0010) | RF-NEG-010..011 | chat de negociação | negotiations | ✅ Supabase Realtime + envio otimista |
| 15 | **notifications** — sino em tempo real + alertas do navegador (SPEC-013, ADR-0011) | RF-NOTIF-001..003 | sino de notificações | negotiations, offers | ✅ Realtime + alerta com aba em segundo plano + contador no título; Web Push (navegador fechado) pendente |
| 16 | **reviews** — avaliação de transação concluída (SPEC-016, VES-42) | RF-REV-001..003 | bloco "Avaliação" na negociação e no pedido, nota no perfil público | negotiations, supply-orders, network | ✅ `reviews` + `submit_review` (migration 0045) |
| 17 | **moderation** — denúncias e painel de moderação (SPEC-017, VES-43/44) | RF-MOD-001..004 | `/denunciar`, `/moderacao`, `/moderacao/denuncias/[id]`, `/conta-suspensa` | network, offers, negotiations | ✅ `reports` (0046) + `moderation_actions` e suspensão aplicada pelos helpers de RLS (0047) |

## Fase 4 — Estabilização (Sprint 7)

| Item | Ref |
| --- | --- |
| E2E do fluxo principal completo | SDD §35 |
| Auditoria de RLS + segurança | SECURITY §Auditoria |
| Responsividade em smartphone | RNF-USA-001/002 |
| Acessibilidade WCAG 2.1 AA nos fluxos principais | RNF-ACC-001 |
| Performance < 2s nas páginas principais | RNF-PERF-001/002 |
| Matriz de rastreabilidade 100% (RF → US → AC → TC) — gerada em [`specs/TRACEABILITY.md`](../specs/TRACEABILITY.md) por `npm run spec:trace` | SDD §32/§38 |
| Teste com fábrica + revendedoras | SDD §39 Sprint 7 |
| Release `v1.0.0` | — |

## Decisões travadas (2026-08-28)

| Tema | Decisão | ADR |
| --- | --- | --- |
| Login social | Revisada: sem login social; email e senha, conta criada pelo convite | 0002 |
| Gerenciador de pacotes | npm | — |
| Supabase | Projeto único | 0003 |
| Branching | `develop` primeiro, depois `main` | CONTRIBUTING |
| Moeda | Real (BRL), sem multi-moeda | 0008 |
| Chat de negociação | Tempo real via Supabase Realtime (substitui o "sem realtime" da 0007) | 0010 |
| Notificações | Sino via Supabase Realtime + Notification API com opt-in; Web Push depois | 0011 |
