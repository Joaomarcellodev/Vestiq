# Especificações — Vestiq

O Vestiq é construído com **Specification-Driven Development** (SDD §29–§38):
nenhuma feature começa pelo código. Cada uma nasce de um requisito do
[documento de produto](../docs/SDD.md), vira uma especificação revisada nesta
pasta e só então é implementada — e cada teste aponta de volta para o caso de
teste que ele prova.

```
PROBLEMA → REQUISITO (RF) → USER STORY (US) → CRITÉRIO DE ACEITAÇÃO (AC)
         → CASO DE TESTE (TC) → DESIGN TÉCNICO → TASKS → IMPLEMENTAÇÃO → VALIDAÇÃO
```

## Anatomia de uma feature

```
specs/<feature>/
├── SPEC.md         o quê e por quê: problema, escopo, RF, US, regras (BR), estados,
│                   modelo de dados, segurança, casos de erro e tasks
├── ACCEPTANCE.md   critérios de aceitação em Gherkin (Dado / Quando / Então), um ou
│                   mais por RF
└── TESTS.md        matriz RF → AC → TC e a descrição de cada caso de teste,
                    com o nível (unit, integration, component, e2e)
```

Decisões que valem só para a feature ficam num `ADR.md` local; decisões
transversais em [`docs/adr/`](../docs/adr/). Os modelos em branco estão em
[`_templates/`](./_templates/).

## Exemplo ponta a ponta — concluir uma negociação

O mesmo requisito, do documento de produto até o banco:

| Etapa | Artefato | Onde |
| --- | --- | --- |
| Requisito | **RF-NEG-007** — a conclusão deve gerar movimentações de estoque | [`docs/SDD.md` §16](../docs/SDD.md) |
| User story | **US-NEG-04** — como vendedora, concluir uma negociação aceita para efetivar a transferência | [`negotiations/SPEC.md`](./negotiations/SPEC.md) |
| Regra de negócio | **BR-NEG-04** — transições válidas da máquina de estados | [`negotiations/SPEC.md`](./negotiations/SPEC.md) |
| Critério | **AC-NEG-007-01** — *Então* há `TRANSFERENCIA_SAIDA` de −2 em A *e* `TRANSFERENCIA_ENTRADA` de +2 em B | [`negotiations/ACCEPTANCE.md`](./negotiations/ACCEPTANCE.md) |
| Caso de teste | **TC-NEG-11** — integration, regra crítica (SDD §38) | [`negotiations/TESTS.md`](./negotiations/TESTS.md) |
| Decisão técnica | **ADR-0004** — operações críticas como funções PostgreSQL transacionais | [`docs/adr/0004`](../docs/adr/0004-atomic-operations-via-postgres-functions.md) |
| Implementação | RPC `complete_negotiation` | [`supabase/migrations/…09_negotiations.sql`](../supabase/migrations/00000000000009_negotiations.sql) |
| Teste automatizado | `it("… (TC-NEG-11)")` | [`negotiation-rules.integration.test.ts`](../src/features/negotiations/negotiation-rules.integration.test.ts) |

## Rastreabilidade medida

A meta do SDD (§32/§38) é que todo requisito chegue até um teste. A matriz é
**gerada a partir dos próprios arquivos** — specs e testes — e não mantida à mão:

```bash
npm run spec:trace              # imprime o relatório
npm run spec:trace -- --write   # atualiza specs/TRACEABILITY.md
npm run spec:check              # falha se um RF do SDD não tiver spec ou um RF não tiver TC
```

Resultado atual: **[TRACEABILITY.md](./TRACEABILITY.md)**. Um teste entra na conta
quando cita o id do caso no nome ou num comentário — por exemplo
`it("refuses more units than the offer has left (TC-NEG-03)")`.

## Índice de features

| Spec | Feature | Requisitos | Sprint | Status |
| --- | --- | --- | --- | --- |
| SPEC-001 | [auth](./auth/) | RF-AUTH-001..004 | 1 | ✅ |
| SPEC-002 | [organizations](./organizations/) | RF-AUTH-004; base RF-NET | 1 | ✅ |
| SPEC-003 | [network](./network/) | RF-NET-001..008 | 1 · 6 | ✅ |
| SPEC-004 | [catalog](./catalog/) | RF-PROD-001..007 | 2 | ✅ |
| SPEC-005 | [inventory](./inventory/) | RF-INV-001..006 | 3 | 🟨 tela de inventário e limiar por organização |
| SPEC-006 | [customers](./customers/) | RF-CUSTOMER-001..004 | 3 | ✅ |
| SPEC-007 | [sales](./sales/) | RF-SALE-001..009 | 3 | ✅ |
| SPEC-008 | [offers](./offers/) | RF-OFFER-001..009 | 4 | 🟨 filtros do feed |
| SPEC-009 | [negotiations](./negotiations/) | RF-NEG-001..013 | 5 | ✅ |
| SPEC-010 | [dashboard](./dashboard/) | RF-DASH-001; RF-FACTORY-DASH-001 | 3 → 6 | 🟨 highlights da rede |
| SPEC-011 | [suppliers](./suppliers/) | RF-SUP-001..004 (pós-MVP) | — | ✅ |
| SPEC-012 | [supply-orders](./supply-orders/) | RF-ORD-001..006 (pós-MVP) | — | ✅ |
| SPEC-013 | [notifications](./notifications/) | RF-NOTIF-001..003 | 3 | ✅ (Web Push fica para depois) |
| SPEC-014 | [payments](./payments/) | RF-PAY-001..004 (pós-MVP) | 5 | ✅ |
| SPEC-015 | [commission](./commission/) | RF-COM-001..004 (pós-MVP) | 5 | 🟨 ativar o Connect na conta Stripe |
| SPEC-016 | [reviews](./reviews/) | RF-REV-001..003 (pós-MVP) | 6 | ✅ |
| SPEC-017 | [moderation](./moderation/) | RF-MOD-001..004 (pós-MVP) | 6 | ✅ |

`✅` implementada · `🟨` implementada com pendências (listadas nas Tasks da spec)

## Quando uma spec está pronta (SDD §36) e quando a feature está feita (SDD §37)

- **Definition of Ready** — tem requisito, ator, objetivo, critérios de aceitação,
  regras de negócio claras, dependências, cenários de erro e testes esperados.
- **Definition of Done** — critérios atendidos, TypeScript e lint limpos, testes
  previstos verdes (incluindo E2E e RLS quando aplicável), PR revisado,
  documentação atualizada e **requisito rastreável** (`npm run spec:check`).

## Convenções de identificador

| Prefixo | Significado | Exemplo |
| --- | --- | --- |
| `RF-<ÁREA>-NNN` | requisito funcional (SDD ou spec) | `RF-NEG-007` |
| `RNF-<ÁREA>-NNN` | requisito não funcional (SDD §19) | `RNF-SEC-002` |
| `US-<FEATURE>-NN` | user story | `US-NEG-04` |
| `BR-<FEATURE>-NN` | regra de negócio | `BR-NEG-04` |
| `AC-<RF>-NN` | critério de aceitação, ancorado no RF | `AC-NEG-007-01` |
| `TC-<FEATURE>-NN` | caso de teste | `TC-NEG-11` |
