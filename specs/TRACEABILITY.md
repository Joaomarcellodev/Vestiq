# Matriz de rastreabilidade — Vestiq

> Gerado por `npm run spec:trace -- --write` a partir de `docs/SDD.md`, `specs/*/` e
> dos testes em `src/` e `e2e/`. **Não editar à mão** — rode o script de novo.

Cadeia medida (SDD §32): `RF` (requisito) → `AC` (critério de aceitação) →
`TC` (caso de teste) → teste automatizado que cita o `TC` no nome ou comentário.

## Resumo

| Indicador | Valor |
| --- | --- |
| Requisitos do SDD (§9–§18) com spec | **55/55** (100%) |
| Requisitos adicionados pelas specs (pós-MVP e refinamentos) | 37 |
| Requisitos das specs com caso de teste na matriz | **95/95** (100%) |
| Critérios de aceitação (Gherkin) | 213 |
| Casos de teste especificados | 222 |
| Casos de teste citados por testes automatizados | **125/222** (56%) |

## Por feature

| Spec | Status | RF | AC | TC | TC automatizados | |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| [SPEC-001 — Autenticação e Controle de Acesso](./auth/SPEC.md) | Implementada | 4 | 13 | 14 | 0 (0%) | `░░░░░░░░░░` |
| [SPEC-002 — Organizações e Membros](./organizations/SPEC.md) | Implementada | 3 | 8 | 8 | 0 (0%) | `░░░░░░░░░░` |
| [SPEC-003 — Rede da Fábrica (Conectar)](./network/SPEC.md) | Implementada | 8 | 18 | 16 | 4 (25%) | `███░░░░░░░` |
| [SPEC-004 — Catálogo (Categorias, Produtos, Variações)](./catalog/SPEC.md) | Implementada | 7 | 22 | 22 | 12 (55%) | `█████░░░░░` |
| [SPEC-005 — Estoque e Movimentações](./inventory/SPEC.md) | Implementada — pendências listadas em Tasks | 6 | 12 | 12 | 2 (17%) | `██░░░░░░░░` |
| [SPEC-006 — Clientes](./customers/SPEC.md) | Implementada | 4 | 10 | 11 | 0 (0%) | `░░░░░░░░░░` |
| [SPEC-007 — Vendas](./sales/SPEC.md) | Implementada | 9 | 13 | 13 | 9 (69%) | `███████░░░` |
| [SPEC-008 — Ofertas na Rede (Marketplace privado)](./offers/SPEC.md) | Implementada — pendências listadas em Tasks | 9 | 18 | 19 | 7 (37%) | `████░░░░░░` |
| [SPEC-009 — Negociação e Transferência de Estoque](./negotiations/SPEC.md) | Implementada | 13 | 24 | 23 | 20 (87%) | `█████████░` |
| [SPEC-010 — Dashboards (Revendedora e Fábrica)](./dashboard/SPEC.md) | Implementada — pendências listadas em Tasks | 2 | 11 | 11 | 0 (0%) | `░░░░░░░░░░` |
| [SPEC-011 — Fornecedores (busca de fornecedores e produtos para reposição)](./suppliers/SPEC.md) | Implementada | 4 | 10 | 11 | 11 (100%) | `██████████` |
| [SPEC-012 — Pedidos de abastecimento (compra direta do fornecedor)](./supply-orders/SPEC.md) | Implementada | 8 | 13 | 14 | 12 (86%) | `█████████░` |
| [SPEC-013 — Notificações em tempo real](./notifications/SPEC.md) | Implementada | 3 | 7 | 7 | 7 (100%) | `██████████` |
| [SPEC-014 — Pagamento de pedidos de abastecimento (cartão à vista)](./payments/SPEC.md) | Implementada | 4 | 11 | 18 | 18 (100%) | `██████████` |
| [SPEC-015 — Comissão da plataforma e recebimento da fábrica (Stripe Connect)](./commission/SPEC.md) | Implementada (falta ativar o Connect na conta Stripe para o teste real) | 4 | 6 | 6 | 6 (100%) | `██████████` |
| [SPEC-016 — Avaliação de transação concluída](./reviews/SPEC.md) | Implementada | 3 | 7 | 6 | 6 (100%) | `██████████` |
| [SPEC-017 — Denúncias e moderação](./moderation/SPEC.md) | Implementada | 4 | 10 | 11 | 11 (100%) | `██████████` |

## Lacunas

**Requisitos do SDD sem spec:** nenhum ✅

**Requisitos sem linha na matriz de `TESTS.md`:** nenhum ✅

**Casos de teste ainda não citados por um teste automatizado** — podem estar
cobertos por testes que não trazem o id no nome, ou ser verificação manual:

- `auth` (14): TC-AUTH-001-01, TC-AUTH-001-02, TC-AUTH-001-03, TC-AUTH-001-04, TC-AUTH-001-05, TC-AUTH-001-06, TC-AUTH-002-01, TC-AUTH-003-01, TC-AUTH-003-02, TC-AUTH-003-03, TC-AUTH-003-04, TC-AUTH-004-01, TC-AUTH-004-02, TC-AUTH-004-03
- `organizations` (8): TC-ORG-01, TC-ORG-02, TC-ORG-03, TC-ORG-04, TC-ORG-05, TC-ORG-06, TC-ORG-07, TC-ORG-08
- `network` (12): TC-NET-01, TC-NET-02, TC-NET-03, TC-NET-04, TC-NET-16, TC-NET-05, TC-NET-06, TC-NET-07, TC-NET-08, TC-NET-09, TC-NET-10, TC-NET-11
- `catalog` (10): TC-PROD-01, TC-PROD-02, TC-PROD-03, TC-PROD-04, TC-PROD-05, TC-PROD-06, TC-PROD-07, TC-PROD-08, TC-PROD-09, TC-PROD-22
- `inventory` (10): TC-INV-01, TC-INV-02, TC-INV-03, TC-INV-11, TC-INV-12, TC-INV-05, TC-INV-06, TC-INV-07, TC-INV-08, TC-INV-09
- `customers` (11): TC-CUS-01, TC-CUS-02, TC-CUS-03, TC-CUS-04, TC-CUS-05, TC-CUS-06, TC-CUS-07, TC-CUS-08, TC-CUS-09, TC-CUS-10, TC-CUS-11
- `sales` (4): TC-SALE-01, TC-SALE-02, TC-SALE-04, TC-SALE-05
- `offers` (12): TC-OFFER-01, TC-OFFER-02, TC-OFFER-03, TC-OFFER-04, TC-OFFER-05, TC-OFFER-06, TC-OFFER-07, TC-OFFER-08, TC-OFFER-09, TC-OFFER-10, TC-OFFER-11, TC-OFFER-12
- `negotiations` (3): TC-NEG-01, TC-NEG-22, TC-NEG-23
- `dashboard` (11): TC-DASH-01, TC-DASH-02, TC-DASH-03, TC-DASH-04, TC-DASH-05, TC-DASH-06, TC-DASH-07, TC-DASH-08, TC-DASH-09, TC-DASH-10, TC-DASH-11
- `supply-orders` (2): TC-ORD-13, TC-ORD-14

## Onde cada caso automatizado é testado

<details><summary>Expandir</summary>

| TC | Arquivos |
| --- | --- |
| TC-NET-13 | `src/features/network/invite-email.integration.test.ts`<br>`src/features/network/reseller-profile.integration.test.ts` |
| TC-NET-14 | `src/features/network/invite-email.integration.test.ts` |
| TC-NET-15 | `src/features/network/components/network-panel.test.tsx`<br>`src/features/network/invite-email.integration.test.ts` |
| TC-NET-12 | `src/features/network/reseller-profile.integration.test.ts` |
| TC-PROD-10 | `src/features/catalog/catalog.integration.test.ts` |
| TC-PROD-11 | `src/features/catalog/wholesale.integration.test.ts` |
| TC-PROD-12 | `src/features/catalog/wholesale.integration.test.ts` |
| TC-PROD-13 | `src/features/catalog/wholesale.integration.test.ts` |
| TC-PROD-14 | `src/features/catalog/wholesale.integration.test.ts` |
| TC-PROD-15 | `src/features/catalog/catalog.integration.test.ts` |
| TC-PROD-16 | `src/features/catalog/catalog.integration.test.ts` |
| TC-PROD-17 | `src/features/catalog/catalog.integration.test.ts` |
| TC-PROD-18 | `src/features/catalog/components/category-components.test.tsx` |
| TC-PROD-21 | `e2e/suppliers.spec.ts`<br>`src/features/catalog/catalog.integration.test.ts`<br>`src/features/catalog/components/catalog-forms.test.tsx` |
| TC-PROD-19 | `src/features/catalog/archive-to-offers.integration.test.ts`<br>`src/features/catalog/components/archive-to-offers-form.test.tsx` |
| TC-PROD-20 | `src/features/catalog/archive-to-offers.integration.test.ts`<br>`src/features/catalog/components/archive-to-offers-form.test.tsx` |
| TC-INV-04 | `src/features/inventory/inventory-history.integration.test.ts` |
| TC-INV-10 | `src/features/inventory/inventory-history.integration.test.ts` |
| TC-SALE-03 | `src/features/sales/sales-rules.integration.test.ts` |
| TC-SALE-06 | `src/features/sales/sales-rules.integration.test.ts` |
| TC-SALE-07 | `src/features/sales/sales-rules.integration.test.ts` |
| TC-SALE-08 | `src/features/sales/sales-rules.integration.test.ts` |
| TC-SALE-09 | `src/features/sales/sales-rules.integration.test.ts` |
| TC-SALE-10 | `src/features/sales/sales-rules.integration.test.ts` |
| TC-SALE-11 | `src/features/sales/sales-rules.integration.test.ts` |
| TC-SALE-12 | `src/features/sales/sales-rules.integration.test.ts` |
| TC-SALE-13 | `src/features/sales/sales-rules.integration.test.ts` |
| TC-OFFER-13 | `e2e/offer-photos.spec.ts`<br>`src/features/offers/components/offer-forms.test.tsx`<br>`src/features/offers/offer-photos.integration.test.ts` |
| TC-OFFER-14 | `e2e/offer-photos.spec.ts`<br>`src/features/offers/components/offer-forms.test.tsx`<br>`src/features/offers/offer-photos.integration.test.ts` |
| TC-OFFER-15 | `src/features/offers/offer-photos.integration.test.ts` |
| TC-OFFER-16 | `src/features/offers/offer-stock-reservation.integration.test.ts` |
| TC-OFFER-17 | `src/features/offers/offer-stock-reservation.integration.test.ts` |
| TC-OFFER-18 | `src/features/offers/offer-stock-reservation.integration.test.ts` |
| TC-OFFER-19 | `src/features/offers/edit-offer.integration.test.ts` |
| TC-NEG-02 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-03 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-04 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-05 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-06 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-07 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-08 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-09 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-10 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-11 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-12 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-13 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-14 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-15 | `src/features/negotiations/negotiation-rules.integration.test.ts` |
| TC-NEG-20 | `src/features/offers/offer-stock-reservation.integration.test.ts` |
| TC-NEG-21 | `src/features/negotiations/negotiations.integration.test.ts`<br>`src/features/offers/offer-stock-reservation.integration.test.ts` |
| TC-NEG-16 | `e2e/negotiation-chat.spec.ts`<br>`src/features/negotiations/negotiation-chat.integration.test.ts` |
| TC-NEG-17 | `src/features/negotiations/negotiation-chat.integration.test.ts` |
| TC-NEG-18 | `src/features/negotiations/negotiation-chat.integration.test.ts` |
| TC-NEG-19 | `e2e/negotiation-chat.spec.ts` |
| TC-SUP-01 | `src/features/suppliers/suppliers.integration.test.ts` |
| TC-SUP-02 | `src/features/suppliers/suppliers.integration.test.ts` |
| TC-SUP-03 | `src/features/suppliers/suppliers.integration.test.ts` |
| TC-SUP-04 | `src/features/suppliers/suppliers.integration.test.ts` |
| TC-SUP-05 | `src/features/suppliers/suppliers.integration.test.ts` |
| TC-SUP-06 | `src/features/suppliers/suppliers.integration.test.ts` |
| TC-SUP-07 | `src/features/suppliers/suppliers.integration.test.ts` |
| TC-SUP-08 | `src/features/suppliers/suppliers.integration.test.ts` |
| TC-SUP-09 | `src/features/suppliers/suppliers.integration.test.ts` |
| TC-SUP-10 | `src/features/suppliers/suppliers.integration.test.ts` |
| TC-SUP-11 | `e2e/suppliers.spec.ts` |
| TC-ORD-01 | `src/features/supply-orders/supply-orders.integration.test.ts` |
| TC-ORD-02 | `src/features/supply-orders/supply-orders.integration.test.ts` |
| TC-ORD-03 | `src/features/supply-orders/supply-orders.integration.test.ts` |
| TC-ORD-04 | `src/features/supply-orders/order-math.test.ts` |
| TC-ORD-05 | `src/features/supply-orders/supply-orders.integration.test.ts` |
| TC-ORD-06 | `src/features/supply-orders/supply-orders.integration.test.ts` |
| TC-ORD-07 | `src/features/supply-orders/supply-orders.integration.test.ts` |
| TC-ORD-08 | `src/features/supply-orders/supply-orders.integration.test.ts` |
| TC-ORD-09 | `src/features/supply-orders/supply-orders.integration.test.ts` |
| TC-ORD-10 | `src/features/supply-orders/state.test.ts`<br>`src/features/supply-orders/supply-orders.integration.test.ts` |
| TC-ORD-11 | `src/features/supply-orders/supply-orders.integration.test.ts` |
| TC-ORD-12 | `e2e/supply-orders.spec.ts` |
| TC-NOTIF-01 | `src/components/organisms/notification-bell.test.tsx`<br>`src/features/notifications/live.test.ts` |
| TC-NOTIF-02 | `src/components/organisms/notification-bell.test.tsx`<br>`src/features/notifications/live.test.ts` |
| TC-NOTIF-03 | `src/components/organisms/notification-bell.test.tsx`<br>`src/features/notifications/live.test.ts` |
| TC-NOTIF-04 | `src/components/organisms/notification-bell.test.tsx` |
| TC-NOTIF-05 | `src/features/notifications/notifications-realtime.integration.test.ts` |
| TC-NOTIF-06 | `src/features/notifications/notifications-realtime.integration.test.ts` |
| TC-NOTIF-07 | `e2e/notifications.spec.ts` |
| TC-PAY-01 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-02 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-03 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-04 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-05 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-06 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-07 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-08 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-09 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-10 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-11 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-12 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-13 | `src/features/payments/status.test.ts` |
| TC-PAY-14 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-15 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-16 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-17 | `src/features/payments/payments.integration.test.ts` |
| TC-PAY-18 | `src/features/payments/payments.integration.test.ts` |
| TC-COM-01 | `src/features/payments/payments.integration.test.ts` |
| TC-COM-02 | `src/features/payments/payments.integration.test.ts` |
| TC-COM-03 | `src/features/payments/payments.integration.test.ts` |
| TC-COM-04 | `src/features/payments/payments.integration.test.ts` |
| TC-COM-05 | `src/features/payments/payments.integration.test.ts` |
| TC-COM-06 | `src/features/payments/payments.integration.test.ts` |
| TC-REV-01 | `src/features/reviews/reviews.integration.test.ts` |
| TC-REV-02 | `src/features/reviews/reviews.integration.test.ts` |
| TC-REV-03 | `src/features/reviews/reviews.integration.test.ts` |
| TC-REV-04 | `src/features/reviews/reviews.integration.test.ts` |
| TC-REV-05 | `src/features/reviews/reviews.integration.test.ts` |
| TC-REV-06 | `src/features/reviews/reviews.integration.test.ts` |
| TC-REP-01 | `src/features/reports/reports.integration.test.ts` |
| TC-REP-02 | `src/features/reports/reports.integration.test.ts` |
| TC-REP-03 | `src/features/reports/reports.integration.test.ts` |
| TC-REP-04 | `src/features/reports/reports.integration.test.ts` |
| TC-REP-05 | `src/features/reports/reports.integration.test.ts` |
| TC-MOD-01 | `src/features/moderation/moderation.integration.test.ts` |
| TC-MOD-02 | `src/features/moderation/moderation.integration.test.ts` |
| TC-MOD-03 | `src/features/moderation/moderation.integration.test.ts` |
| TC-MOD-04 | `src/features/moderation/moderation.integration.test.ts` |
| TC-MOD-05 | `src/features/auth/auth.integration.test.ts`<br>`src/features/moderation/moderation.integration.test.ts` |
| TC-MOD-06 | `src/features/moderation/moderation.integration.test.ts` |

</details>
