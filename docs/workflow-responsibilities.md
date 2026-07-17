# Responsabilidades dos workflows

## Princípio

Cada workflow deve ter uma responsabilidade principal, contrato claro e
terminais explícitos.

## 00 — Importação de fonte

Referência privada histórica:

```text
WF_PILOTO_0_IMPORTAR_LEAD_REAL_SHEETS_POR_EXTERNAL_ID_RC1
```

Responsabilidade pública:

- receber uma linha fictícia;
- normalizar `external_id`;
- validar origem;
- criar evento RAW;
- retornar resultado de importação.

Não deve:

- classificar comercialmente;
- chamar LLM;
- avançar pipeline;
- criar registro comercial.

## 01 — Orquestrador

Referência privada:

```text
WF_00_ORQUESTRAR_PENDENCIAS_RAW_PARA_WFD
```

Responsabilidade:

- adquirir lock;
- consultar pendências;
- controlar lote;
- preservar evento e cardinalidade;
- chamar análise;
- normalizar retorno;
- liberar lock;
- produzir resumo da execução.

Não deve:

- reconstruir identidades válidas;
- decidir conteúdo comercial;
- persistir entidades distribuídas.

## 02 — Análise

Referência privada:

```text
WF_D_ANALISE_DELTA_SAFE
```

Responsabilidade:

- validar contrato;
- normalizar evento;
- sanitizar;
- escolher rota;
- executar regra ou LLM;
- validar saída;
- decidir revisão;
- construir pedido de persistência;
- retornar um resultado por evento.

Terminais esperados:

- aprovado;
- revisão;
- bloqueado;
- erro técnico;
- ignorado por idempotência.

## 03 — Distribuição

Referência privada:

```text
WF_D_DISTRIBUICAO
```

Responsabilidade:

- receber análise aprovada;
- validar contrato;
- montar entidades;
- gerar chaves determinísticas;
- evitar duplicidade;
- devolver resultado distribuído.

Entidades públicas:

- interação;
- pessoa;
- estado operacional.

## 04 — Finalização

Referência privada:

```text
WF_D_FINALIZACAO
```

Responsabilidade:

- consolidar resultados;
- verificar alertas;
- determinar estágio;
- atualizar estado de pipeline;
- encaminhar revisão ou comercial.

## 05 — Comercial

Referência privada:

```text
WF_E_COMERCIAL
```

Responsabilidade:

- consultar pipeline elegível;
- validar dados comerciais;
- construir `commercial_key`;
- buscar existente;
- criar, ignorar ou bloquear;
- registrar execução;
- atualizar status comercial.

## 06 — Fila de reativação

Referência privada:

```text
WF_SYNC_FILA_REATIVACAO_MANUAL_V1
```

Responsabilidade:

- selecionar elegíveis;
- classificar potencial;
- atribuir prioridade;
- evitar duplicidade;
- montar próxima ação;
- produzir fila manual.

Não deve enviar WhatsApp automaticamente.

## 07 — Test Runner de análise

Responsabilidade pública:

- carregar cenário;
- preparar fixture;
- snapshot antes;
- executar análise demonstrativa;
- snapshot depois;
- assertions;
- classificação de falha;
- resumo.

Somente deve ser criado como workflow importável quando a implementação pública
for realmente construída.

## 08 — Test Runner comercial

Referência privada:

```text
WF_TEST_RUNNER_E_COMERCIAL_V1
```

Responsabilidade:

- validar setup;
- testar sanidade;
- testar anti-duplicidade;
- comparar banco antes/depois;
- classificar erro;
- gerar resultado auditável.

## Regras comuns

Todos os workflows públicos devem:

- usar dados sintéticos;
- não conter credenciais;
- usar gatilho manual;
- falhar de forma explícita;
- preservar identidade;
- não executar escrita externa real;
- documentar limitações;
- terminar em estados reconhecíveis.
