# Documentação técnica

Esta pasta apresenta a arquitetura pública e sanitizada do case NEURA/ORUS.

O objetivo é permitir que uma pessoa recrutadora compreenda o projeto
rapidamente e que uma pessoa técnica consiga avaliar decisões de arquitetura,
dados, segurança, idempotência, concorrência e testes.

## Ordem recomendada de leitura

1. [Visão rápida para recrutadores](recruiter-overview.md)
2. [Arquitetura](architecture.md)
3. [Responsabilidades dos workflows](workflow-responsibilities.md)
4. [Ciclo de vida do evento](event-lifecycle.md)
5. [Contratos de dados](data-contracts.md)
6. [Linhagem dos dados](data-lineage.md)
7. [Inventário lógico do banco](database-inventory.md)
8. [Estratégia de idempotência](idempotency-strategy.md)
9. [Concorrência e locks](concurrency-and-locks.md)
10. [Segurança no uso de LLM](llm-safety.md)
11. [Privacidade e LGPD](privacy-and-lgpd.md)
12. [Revisão humana](human-review.md)
13. [Estratégia de testes](testing-strategy.md)
14. [Limitações atuais](current-limitations.md)
15. [Roadmap de produção](production-roadmap.md)

## Diagramas

- [Arquitetura geral](../diagrams/system-architecture.mmd)
- [Ciclo de vida do evento](../diagrams/event-lifecycle.mmd)
- [Fluxo do Test Runner](../diagrams/test-runner-flow.mmd)

## Regra de interpretação

Este repositório é um case público reduzido.

Os documentos:

- não reproduzem integralmente os workflows privados;
- não expõem prompts proprietários;
- não contêm dados de clientes;
- não declaram produção autônoma ponta a ponta;
- distinguem validação isolada, dry-run, execução controlada e produção.

## Fonte de verdade pública

A documentação pública deve permanecer coerente com:

1. `README.md` na raiz;
2. schemas e fixtures demonstrativos;
3. funções em `src/`;
4. testes em `tests/`;
5. workflows reduzidos em `workflows/`.

Quando uma implementação pública ainda não existir, o documento deve dizer que
ela está planejada ou representada conceitualmente.
