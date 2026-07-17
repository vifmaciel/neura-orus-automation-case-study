# Linhagem pública dos dados

## Objetivo

Mostrar como um evento sintético percorre a arquitetura sem perder identidade,
rastreabilidade ou responsabilidade.

## Fluxo público

```mermaid
flowchart TD
    A["Fonte sintética"] --> B["Importação e normalização"]
    B --> C[("raw_events")]

    C --> D["Orquestração"]
    D --> E["Análise segura"]

    E --> F[("semantic_analyses")]
    F --> G[("operational_states")]

    G --> H["Consolidação"]
    H --> I[("pipeline_states")]

    I --> J["Camada downstream"]
    J --> K[("commercial_records")]

    K --> L["Preparação de ação humana"]
    L --> M[("manual_action_queue")]

    D -. controla .-> N[("execution_locks")]
    D -. registra .-> O[("execution_logs")]
    E -. registra .-> O

    P["Test Runner"] --> Q[("test_scenarios")]
    P --> R[("test_snapshots")]
    P --> S[("test_results")]
```

## 1. Fonte sintética

A fonte pública representa qualquer entrada externa de demonstração.

Ela não contém:

- planilha real;
- ID de planilha;
- cliente;
- telefone;
- conversa;
- integração operacional.

## 2. Importação e normalização

A entrada é:

- validada;
- normalizada;
- associada a uma origem;
- convertida em evento;
- protegida por uma chave determinística.

## 3. Evento RAW

`raw_events` preserva:

- `external_id`;
- `event_key`;
- origem;
- estado;
- texto sintético sanitizado;
- necessidade de revisão.

## 4. Orquestração

A orquestração demonstra:

- seleção de lote sintético;
- preservação de identidade;
- lock simulado;
- construção de pedido genérico;
- normalização do retorno;
- resumo da execução.

## 5. Análise segura

A análise pode terminar em:

- rota determinística;
- LLM simulada;
- revisão humana;
- bloqueio.

A saída precisa respeitar contrato antes de avançar.

## 6. Resultado estruturado

`semantic_analyses` registra:

- rota;
- estado;
- execução;
- revisão;
- saída genérica.

Nenhuma regra de domínio é publicada.

## 7. Estado operacional

`operational_states` representa:

- estado;
- banda de prioridade;
- código de ação;
- necessidade de revisão;
- origem.

## 8. Pipeline

`pipeline_states` controla:

- estágio;
- status;
- prontidão downstream;
- motivo.

## 9. Registro downstream

`commercial_records` demonstra:

- chave determinística;
- idempotência;
- banda de decisão;
- ação genérica;
- revisão.

Campos e critérios privados foram removidos.

## 10. Fila manual

`manual_action_queue` recebe somente um resultado genérico elegível.

Ela representa:

- banda de potencial;
- banda de prioridade;
- próxima ação;
- modo manual ou assistido;
- estado da fila.

Nenhum contato é enviado automaticamente.

## Identidades

```text
external_id
    entidade principal

event_key
    evento específico

run_id
    execução específica

analysis_key
    resultado de análise

operational_key
    estado operacional

pipeline_key
    estado de pipeline

commercial_key
    registro downstream

queue_key
    item de ação manual
```

## Auditoria transversal

`execution_logs` responde:

- qual execução ocorreu?
- qual evento foi processado?
- qual rota foi usada?
- qual foi o estado final?
- houve falha?
- qual categoria?

`execution_locks` representa prevenção de concorrência.

## Testes

O Test Runner utiliza apenas fixtures sintéticas para:

- preparar cenários;
- capturar snapshot anterior;
- executar lógica demonstrativa;
- capturar snapshot posterior;
- comparar;
- classificar;
- resumir.
