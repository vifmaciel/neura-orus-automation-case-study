# Arquitetura

## Objetivo arquitetural

Separar responsabilidades para que cada etapa possa ser validada, testada e
evoluída sem transformar o sistema em um único workflow monolítico.

## Visão geral

```mermaid
flowchart LR
    S["Fonte"] --> I["Importação"]
    I --> R[("RAW")]
    R --> O["Orquestração"]
    O --> A["Análise"]
    A --> D["Distribuição"]
    D --> F["Finalização"]
    F --> P[("Pipeline")]
    P --> C["Comercial"]
    C --> Q["Reativação manual"]

    L[("Locks")] -. controla .-> O
    G[("Logs")] -. registra .-> O
    G -. registra .-> A
    G -. registra .-> C
    T["Test Runners"] -. valida .-> A
    T -. valida .-> C
```

## Camada de entrada

Responsabilidades:

- receber dados de fontes externas;
- validar campos mínimos;
- normalizar formatos;
- construir identidade do evento;
- preservar origem;
- criar registro bruto auditável.

A entrada não é considerada confiável automaticamente.

## Camada RAW

O evento bruto preserva:

- `external_id`;
- `event_key`;
- origem;
- estado de processamento;
- conteúdo sanitizado;
- necessidade de revisão;
- data de criação.

A camada RAW permite reprocessar, auditar e distinguir eventos do mesmo lead.

## Orquestração

O orquestrador:

- busca pendências elegíveis;
- controla lote;
- tenta adquirir lock;
- preserva cardinalidade;
- chama a análise por evento;
- normaliza retornos;
- registra resultado;
- libera lock.

Ele não deve executar análise semântica profunda nem assumir a responsabilidade
da camada comercial.

## Análise

A análise decide entre:

- regra determinística;
- LLM;
- revisão humana;
- bloqueio.

A decisão considera:

- qualidade do contrato;
- riqueza do texto;
- sinais objetivos;
- presença de dados sensíveis;
- confiança;
- ambiguidade.

## Distribuição

Transforma uma análise aprovada em entidades separadas:

- interações;
- pessoas;
- estado operacional.

A distribuição não deve reinterpretar livremente o evento. Ela consome uma
saída já validada.

## Finalização

Consolida:

- alertas;
- consistência;
- estado da análise;
- prontidão para comercial;
- necessidade de revisão;
- transição do pipeline.

## Comercial

A camada comercial:

- verifica elegibilidade;
- monta chave comercial;
- busca registro existente;
- cria, ignora ou bloqueia;
- atualiza pipeline;
- preserva rastreabilidade.

## Reativação manual

Recebe registros elegíveis e prepara:

- potencial;
- prioridade;
- próxima ação;
- fila para atuação humana.

Contato e decisão final permanecem humanos.

## Camadas transversais

### Privacidade

Minimização e sanitização antes de LLM ou publicação.

### Idempotência

O mesmo evento não deve produzir escrita repetida.

### Concorrência

Locks evitam que execuções simultâneas processem o mesmo trabalho.

### Observabilidade

Logs, `run_id`, snapshots e resultados de teste permitem investigação.

### Human-in-the-loop

Ambiguidade, contradição ou baixa confiança seguem para revisão.

## Diagrama externo

Veja também:

- [`system-architecture.mmd`](../diagrams/system-architecture.mmd)
