# Ciclo de vida do evento

## Identidades

```text
external_id = entidade principal
event_key   = evento específico
run_id      = execução específica
```

Um lead pode ter vários eventos legítimos. O mesmo evento não deve ser
processado duas vezes.

## Estados principais

### `received`

Evento recebido, ainda sem validação.

### `invalid`

Contrato mínimo ausente ou inválido.

### `normalized`

Campos básicos normalizados.

### `sanitized`

Conteúdo minimizado para uso seguro.

### `deterministic`

Regra objetiva é suficiente; LLM não é necessária.

### `llm_pending`

Evento exige interpretação assistida.

### `human_review`

Contradição, ambiguidade, baixa confiança ou risco.

### `validated`

Saída aprovada pelo contrato.

### `duplicate`

A mesma `event_key` já possui resultado válido.

### `persistence_ready`

Evento novo e elegível para persistência controlada.

### `distributed`

Resultado separado em entidades operacionais.

### `finalized`

Alertas e estado consolidados.

### `commercial_ready`

Pipeline liberado para a camada comercial.

### `queued_manual`

Item priorizado para ação humana.

### `blocked`

Falha fechada; nenhuma escrita posterior deve ocorrer.

### `closed`

Ciclo encerrado.

## Transições críticas

```text
received → invalid
received → normalized
normalized → sanitized
sanitized → deterministic | llm_pending | human_review
llm_pending → validated | human_review | blocked
validated → duplicate | persistence_ready
persistence_ready → distributed
distributed → finalized
finalized → commercial_ready | human_review | closed
commercial_ready → created | existing | blocked
created → queued_manual
```

## Regras de segurança

- evento inválido não segue;
- saída de LLM inválida não segue;
- duplicidade não cria novo registro;
- conflito de identidade bloqueia;
- revisão humana não pode ser contornada;
- terminal bloqueado não executa escrita;
- `run_id` não substitui `event_key`.

## Diagrama

Veja:

- [`event-lifecycle.mmd`](../diagrams/event-lifecycle.mmd)
