# Documentação Vestiq

O Vestiq segue **Specification-Driven Development (SDD)**: o produto é descrito
antes de ser construído, cada feature tem uma especificação revisada, e cada
teste aponta para o requisito que ele prova. Esta pasta guarda o *porquê* e o
*como*; o *o quê* de cada feature fica em [`../specs/`](../specs/).

## Como a documentação se encaixa

```
 docs/SDD.md ──────────────► specs/<feature>/ ──────────────► src/ · supabase/ · e2e/
 produto e requisitos         SPEC · ACCEPTANCE · TESTS        código e testes que citam
 (RF, RNF, DoR, DoD)          (RF → US → AC → TC)              os ids dos casos (TC-…)
        │                              │                                │
        └──────── docs/adr/ ───────────┘                                │
                  decisões técnicas e o motivo delas                    │
                                                                         ▼
                         specs/TRACEABILITY.md  ◄── npm run spec:trace (gerado)
```

## 1. Produto — o quê e por quê

| Documento | Conteúdo |
| --- | --- |
| [**SDD.md**](./SDD.md) | Documento canônico do produto: visão, perfis, privacidade, **requisitos funcionais (§9–§18)** e **não funcionais (§19)**, processo SDD (§29–§38), sprints (§39) e fluxo de Git |

Seções para começar: §1 Visão · §5 Escopo do MVP · §29 Specification-Driven
Development · §32 Rastreabilidade · §36 Definition of Ready · §37 Definition of
Done · §38 Política de cobertura.

## 2. Especificações — o quê de cada feature

| Documento | Conteúdo |
| --- | --- |
| [`../specs/README.md`](../specs/README.md) | Processo, anatomia de uma spec, exemplo ponta a ponta e índice das 17 features |
| [`../specs/TRACEABILITY.md`](../specs/TRACEABILITY.md) | Matriz RF → AC → TC → teste automatizado, **gerada** a partir das specs e dos testes |
| [`../specs/_templates/`](../specs/_templates/) | Modelos de `SPEC.md`, `ACCEPTANCE.md` e `TESTS.md` |

## 3. Decisões — por que assim

| Documento | Conteúdo |
| --- | --- |
| [`adr/`](./adr/) | 13 Architecture Decision Records (contexto, decisão, consequências), do convite como único onboarding ao Stripe como provedor de pagamento |

## 4. Design técnico — como

| Documento | Conteúdo |
| --- | --- |
| [`ARCHITECTURE.md`](./ARCHITECTURE.md) | Stack, princípios, estrutura de pastas, camadas, Server Actions e fluxo de dados |
| [`DATA_MODEL.md`](./DATA_MODEL.md) | Entidades, relacionamentos, enums, movimentações de estoque e migrations |
| [`SECURITY.md`](./SECURITY.md) | Autenticação, RLS, isolamento multi-tenant, segredos e checklist de PR |
| [`design/`](./design/) | Referência visual por tela (`screen.png` + `code.html`) e o design system em [`design/vestiq_core/DESIGN.md`](./design/vestiq_core/DESIGN.md), portado para o [`tailwind.config.ts`](../tailwind.config.ts) |

## 5. Qualidade — como provamos

| Documento | Conteúdo |
| --- | --- |
| [`TESTING.md`](./TESTING.md) | Metas, pirâmide (unit, integration, component, e2e), ferramentas, convenções, regras críticas e CI |
| [`PERF.md`](./PERF.md) | Latência das requisições (RNF-PERF): diagnóstico, medições em produção e a decisão da ADR-0013 |
| [`LOAD_TEST.md`](./LOAD_TEST.md) | Teste de carga: cenário, resultados e gargalos |
| [`STRESS_TEST.md`](./STRESS_TEST.md) | Teste de estresse: pontos de ruptura e recuperação |

## 6. Entrega e operação

| Documento | Conteúdo |
| --- | --- |
| [`IMPLEMENTATION_PLAN.md`](./IMPLEMENTATION_PLAN.md) | Roadmap por fase e feature, dependências e status |
| [`DEPLOY.md`](./DEPLOY.md) | Deploy no Netlify (CLI e painel), variáveis de ambiente, Supabase e troubleshooting |
| [`../CONTRIBUTING.md`](../CONTRIBUTING.md) | Branches, Conventional Commits e checklist de Pull Request |

> Duas capturas de design estão corrompidas no export original
> (`vestiq_vendas/screen.png`, `vestiq_rede_conectada_1/screen.png`); use o
> `code.html` correspondente como referência.
