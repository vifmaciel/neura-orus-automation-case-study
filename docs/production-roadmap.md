# Roadmap de produção

## Princípio

Evoluir por gates. Nenhuma etapa deve avançar apenas porque a anterior parece
funcionar visualmente.

## Fase 1 — Fechar o case público

- schemas;
- fixtures;
- funções;
- testes;
- workflows demo;
- CI;
- checklist de segurança;
- auditoria final.

Critério:

```text
npm test aprovado
nenhum dado real
nenhuma credencial
README coerente
```

## Fase 2 — Fechar núcleo privado controlado

- contratos finais;
- estado persistente da RAW;
- locks;
- liberação e recuperação;
- logs;
- persistência seletiva;
- readback;
- terminais seguros.

Critério:

- dry-run aprovado;
- testes negativos;
- idempotência;
- rollback definido.

## Fase 3 — Integração de distribuição e finalização

- validar contratos atuais;
- reconectar somente após gates;
- lote pequeno;
- snapshots;
- comparação de entidades;
- revisão humana.

## Fase 4 — Camada comercial

- elegibilidade;
- anti-duplicidade;
- atualização de pipeline;
- Test Runner comercial;
- produção controlada em lote pequeno.

## Fase 5 — Reativação assistida

- fila priorizada;
- próxima ação;
- mensagem assistida;
- revisão humana;
- registro de resultado.

Sem envio automático inicialmente.

## Fase 6 — Segurança operacional

- autenticação;
- autorização;
- segregação de ambiente;
- gestão de segredos;
- retenção;
- exclusão;
- auditoria;
- backups;
- recuperação.

## Fase 7 — Observabilidade

- métricas;
- alertas;
- duração;
- falhas por categoria;
- taxa de revisão;
- taxa de duplicidade;
- locks expirados.

## Fase 8 — Schedule controlado

- execução periódica;
- limite de lote;
- janela operacional;
- circuit breaker;
- lock;
- alertas;
- pausa manual.

## Fase 9 — Evoluções de IA

Somente após o núcleo confiável:

- avaliação de qualidade;
- versionamento de prompts;
- testes de regressão;
- troca controlada de modelos;
- custo e latência;
- possível RAG, se houver necessidade real.

## Critério de produção

Produção não significa apenas workflow ativo.

Exige:

- dados protegidos;
- contrato estável;
- idempotência;
- concorrência;
- observabilidade;
- testes;
- rollback;
- responsabilidade humana;
- documentação operacional.
