# Inventário lógico do banco público

## Escopo

Este documento descreve o modelo reduzido do case público NEURA/ORUS.

Ele não é uma cópia do banco privado e não contém tabelas, campos, fórmulas,
regras ou registros operacionais completos.

## Princípios

O modelo público diferencia:

- identidade da entidade;
- identidade do evento;
- identidade da execução;
- resultado de análise;
- estado operacional;
- estado downstream;
- fila manual;
- auditoria;
- concorrência;
- testes.

---

## `raw_events`

Responsabilidade:

- preservar o evento recebido;
- manter uma `event_key` determinística;
- registrar origem e estado de processamento;
- indicar revisão ou bloqueio.

Produzida por:

- importação demonstrativa.

Consumida por:

- orquestração;
- análise.

---

## `semantic_analyses`

Responsabilidade:

- registrar rota;
- registrar estado da análise;
- guardar saída genérica;
- indicar uso simulado de LLM;
- registrar necessidade de revisão;
- relacionar evento e execução.

Produzida por:

- análise segura.

Consumida por:

- estado operacional;
- auditoria.

---

## `operational_states`

Responsabilidade:

- consolidar um estado operacional reduzido;
- registrar banda de prioridade;
- registrar código genérico de ação;
- manter origem e revisão.

Produzida por:

- processamento posterior à análise.

Consumida por:

- pipeline.

---

## `pipeline_states`

Responsabilidade:

- representar estágio atual;
- controlar status;
- separar estado principal de estado downstream;
- impedir avanço sem contrato válido.

Produzida por:

- finalização conceitual.

Consumida por:

- camada downstream.

---

## `commercial_records`

Responsabilidade pública:

- representar um registro downstream genérico;
- aplicar chave determinística;
- demonstrar criação, bloqueio ou idempotência;
- manter banda de decisão e ação genérica.

O nome é mantido apenas para refletir a origem do case. Campos específicos,
scores e regras do sistema privado foram omitidos.

---

## `manual_action_queue`

Responsabilidade:

- representar uma fila de atuação humana;
- manter potencial e prioridade em bandas genéricas;
- registrar próxima ação;
- manter contato em modo manual ou assistido.

Não contém:

- telefone;
- mensagem real;
- critérios privados;
- fórmula de priorização.

---

## `execution_logs`

Responsabilidade:

- registrar workflow;
- rota;
- status;
- categoria de falha;
- evento;
- execução.

Uso:

- auditoria;
- investigação;
- observabilidade conceitual.

---

## `execution_locks`

Responsabilidade:

- representar aquisição;
- expiração;
- liberação;
- disputa;
- recuperação controlada.

O helper público demonstra lógica em memória. Não promete garantia transacional
de banco.

---

## `test_scenarios`

Responsabilidade:

- definir cenário;
- fixture;
- alvo;
- resultado esperado.

---

## `test_snapshots`

Responsabilidade:

- registrar estado anterior;
- registrar estado posterior;
- permitir comparação.

---

## `test_results`

Responsabilidade:

- registrar assertions;
- status;
- categoria;
- motivo de falha.

---

## Segurança

O modelo público não deve conter:

- dados pessoais reais;
- dados sensíveis;
- textos reais;
- IDs operacionais;
- URLs privadas;
- credenciais;
- regras comerciais completas.

## Fonte técnica

Consulte:

- `db/schema-demo.sql`
- `db/logical-model.mmd`
- `docs/data-lineage.md`
