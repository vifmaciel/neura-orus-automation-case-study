# Estratégia de idempotência

## Problema

O mesmo dado pode aparecer em mais de uma execução.

Sem idempotência, o sistema pode:

- duplicar análise;
- duplicar interação;
- duplicar pessoa;
- duplicar registro comercial;
- alterar pipeline repetidamente;
- criar filas duplicadas.

## Identidades

### `external_id`

Identifica o lead ou entidade principal.

Não é suficiente para idempotência, porque o mesmo lead pode gerar vários
eventos legítimos.

### `event_key`

Identifica o evento específico.

Exemplo público:

```text
raw:demo_001
```

### `run_id`

Identifica a execução.

Uma nova execução não significa um novo evento.

## Regra principal

```text
mesmo event_key + resultado válido existente
→ não criar novamente
```

## Matriz de decisão demonstrativa

| Quantidade encontrada | Identidade confere? | Decisão |
|---:|---|---|
| 0 | n/a | elegível para criar |
| 1 | sim | ignorar ou atualizar seletivamente |
| 1 | não | bloquear |
| >1 | qualquer | bloquear por duplicidade inconsistente |

## Chaves derivadas

```text
analysis_key    = analysis:<event_key>
interaction_key = interaction:<event_key>
person_key      = person:<event_key>:<ordem>
commercial_key  = <external_id>|commercial|v1
reactivation_key = reactivation:<external_id>:v1
```

## Regras de proteção

- não reconstruir `event_key` quando já veio válida;
- não trocar `external_id` no meio do fluxo;
- não usar `run_id` como chave de negócio;
- quantidade maior que um deve falhar fechado;
- conflito entre chave e quantidade deve bloquear;
- update deve ser seletivo;
- vazio não deve substituir valor válido;
- reexecução deve produzir o mesmo resultado lógico.

## Testes necessários

- evento novo;
- evento repetido;
- um registro com identidade divergente;
- dois registros encontrados;
- chave ausente;
- reexecução com novo `run_id`;
- lote com eventos diferentes do mesmo lead.
