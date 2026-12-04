<div align="center">

# Vestiq

### A plataforma que conecta marcas e revendedoras.

Gestão para quem revende · Rede para quem cresce · Valor para quem fabrica

<br />

<img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
<img src="https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
<img src="https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white" alt="Stripe" />

</div>

---

## Sobre

O **Vestiq** é uma plataforma **B2B2B** para redes de revenda de moda. A
**fábrica** contrata o Vestiq e o oferece à sua rede; as **revendedoras** usam a
plataforma para gerir o próprio negócio e fazer o estoque parado circular dentro
da rede.

```text
                FÁBRICA  ── contrata o Vestiq
                   │
              REDE PRIVADA
     ┌─────────────┼─────────────┐
 Revendedora A  Revendedora B  Revendedora C
     └──── ofertas e negociação de estoque ────┘
```

| Pilar | O que a plataforma faz |
| --- | --- |
| **Gerir** | catálogo com variações (cor × tamanho) e fotos, estoque derivado de movimentações, clientes, vendas com baixa atômica, dashboard |
| **Conectar** | rede privada da fábrica, convite de revendedoras, perfil público, painel da rede para a fábrica |
| **Negociar** | ofertas visíveis só dentro da rede, proposta → aceite → conclusão com transferência transacional de estoque, chat e notificações em tempo real |
| **Abastecer** | busca de fornecedores, pedidos de abastecimento, pagamento com cartão (Stripe) e comissão da plataforma (Stripe Connect) |
| **Confiança** | avaliação de transações concluídas, denúncias e painel de moderação |

---

## Specification-Driven Development

O Vestiq foi construído com **SDD**: nenhuma feature começou pelo código.

```text
PROBLEMA → REQUISITO (RF) → USER STORY (US) → CRITÉRIO DE ACEITAÇÃO (AC)
         → CASO DE TESTE (TC) → DESIGN TÉCNICO → TASKS → IMPLEMENTAÇÃO → VALIDAÇÃO
```

| Camada | Onde | O que tem |
| --- | --- | --- |
| Produto | [`docs/SDD.md`](./docs/SDD.md) | visão, perfis, requisitos funcionais e não funcionais, Definition of Ready / Done, política de cobertura |
| Especificações | [`specs/`](./specs/) | 17 features, cada uma com `SPEC.md`, `ACCEPTANCE.md` (Gherkin) e `TESTS.md` (matriz RF → AC → TC) |
| Decisões | [`docs/adr/`](./docs/adr/) | 13 Architecture Decision Records |
| Design técnico | [`docs/`](./docs/) | arquitetura, modelo de dados, segurança, testes, desempenho |
| Prova | testes em `src/` e `e2e/` | cada teste cita o caso que prova: `it("… (TC-NEG-11)")` |
| Rastreabilidade | [`specs/TRACEABILITY.md`](./specs/TRACEABILITY.md) | matriz **gerada** a partir das specs e dos testes (`npm run spec:trace`) |

Exemplo de um requisito do documento de produto até o banco:
[`specs/README.md` → Exemplo ponta a ponta](./specs/README.md#exemplo-ponta-a-ponta--concluir-uma-negociação).
Mapa completo da documentação: [`docs/README.md`](./docs/README.md).

---

## Stack

| Camada | Tecnologia |
| --- | --- |
| Aplicação | Next.js 16 (App Router, Server Actions), React 19, TypeScript estrito |
| Interface | Tailwind CSS, Atomic Design, Motion, Recharts |
| Backend | Supabase — PostgreSQL com RLS, Auth, Storage, Realtime |
| Regras críticas | funções PostgreSQL transacionais (venda, transferência, pedido) — [ADR-0004](./docs/adr/0004-atomic-operations-via-postgres-functions.md) |
| Pagamentos | Stripe Checkout + Connect — [ADR-0012](./docs/adr/0012-payment-provider.md) |
| Validação | Zod, compartilhado entre cliente e servidor |
| Testes | Vitest + Testing Library (unit, integration, component), Playwright (e2e e acessibilidade), k6 (carga e estresse) |
| Entrega | GitHub Actions, Netlify |

## Estrutura

```text
docs/        produto (SDD), arquitetura, ADRs, segurança, testes, deploy
specs/       uma pasta por feature: SPEC · ACCEPTANCE · TESTS
src/
├── app/         rotas (App Router) — só roteamento e composição
├── components/  design system: atoms → molecules → organisms → templates
├── features/    um diretório por domínio: actions, queries, validation, componentes, testes
├── lib/         env, clientes Supabase, utilitários
└── types/       tipos gerados do banco
supabase/    migrations SQL versionadas (tabelas, RLS, funções transacionais)
e2e/         testes Playwright dos fluxos principais
scripts/     seed de demonstração, testes de carga, rastreabilidade
```

Detalhes em [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).

---

## Executando localmente

Pré-requisitos: Node.js 22 (`.nvmrc`), Docker.

```bash
npm install
npx supabase start          # Postgres, Auth, Storage e Realtime locais + migrations
cp .env.example .env.local  # preencher com as chaves que o comando acima imprime
node scripts/seed.mjs       # contas, rede, catálogo, estoque e oferta de demonstração
npm run dev                 # http://localhost:3000
```

Contas de demonstração (senha `vestiq123`):

| Email | Perfil |
| --- | --- |
| `fabrica@vestiq.dev` | administradora da fábrica (Fábrica Modah) |
| `revenda@vestiq.dev` | revendedora com vendas e estoque (Atelier Sarah) |
| `revenda2@vestiq.dev` | segunda revendedora da rede (Clara Boutique) |

## Comandos principais

| Comando | O quê |
| --- | --- |
| `npm run dev` | servidor de desenvolvimento |
| `npm test` | testes unit, component e integration (Vitest; integration exige o Supabase local) |
| `npm run test:e2e` | testes de ponta a ponta (Playwright) |
| `npm run lint` · `npm run typecheck` | qualidade estática |
| `npm run spec:trace` | matriz de rastreabilidade RF → AC → TC → teste |
| `npm run spec:check` | falha se um requisito ficar sem spec ou sem caso de teste |

Lista completa, fluxo de Git e checklist de PR em [`CONTRIBUTING.md`](./CONTRIBUTING.md).

---

## Equipe

- **Tech Lead & Developer** — [João Marcello](https://github.com/Joaomarcellodev)
- **Developer Software** — [Wellyson Santos](https://github.com/wss124)
