# NEURA/ORUS — Automation Reliability Case Study

[![CI](https://github.com/vifmaciel/neura-orus-automation-case-study/actions/workflows/ci.yml/badge.svg)](https://github.com/vifmaciel/neura-orus-automation-case-study/actions/workflows/ci.yml)

Case técnico público e sanitizado de uma arquitetura modular de automação com
n8n, JavaScript, APIs, banco de dados, validação de dados e uso controlado de
modelos de linguagem.

A solução demonstra como eventos operacionais brutos podem ser transformados
em estados estruturados, auditáveis e revisáveis, com idempotência, privacidade,
concorrência, revisão humana e testes automatizados.

> Este repositório não contém o sistema operacional completo.
> Dados pessoais, credenciais, prompts proprietários, fórmulas e regras
> comerciais sensíveis foram removidos ou substituídos por exemplos sintéticos.

---

## Visão em 60 segundos

A NEURA/ORUS foi criada para organizar informações distribuídas entre fontes
externas, anotações e etapas operacionais.

A arquitetura separa responsabilidades para:

- importar e normalizar eventos;
- preservar identidade e origem;
- decidir entre regra determinística, LLM simulada ou revisão humana;
- bloquear entradas inválidas ou sensíveis;
- atualizar estados downstream de forma controlada;
- evitar duplicidades;
- impedir concorrência indevida;
- registrar execuções;
- testar cenários, snapshots e falhas.

A decisão final continua humana em casos ambíguos ou de maior risco.

---

## Problema tratado

Operações baseadas em dados não estruturados podem sofrer com:

- registros duplicados;
- históricos incompletos;
- falta de rastreabilidade;
- perda de identidade durante processamento em lote;
- atualizações concorrentes;
- persistência antes da validação;
- confiança excessiva em saídas de IA;
- avanço automático de casos que exigem revisão.

Este case demonstra padrões de engenharia usados para reduzir esses riscos.

---

## Arquitetura pública

```mermaid
flowchart LR
    SOURCE["Fonte sintética"] --> IMPORT["Importação e normalização"]
    IMPORT --> RAW[("raw_events")]

    RAW --> ORCHESTRATOR["Orquestração"]
    ORCHESTRATOR --> ANALYSIS["Análise segura"]

    ANALYSIS --> RULES["Rota determinística"]
    ANALYSIS --> LLM["Rota LLM simulada"]
    ANALYSIS --> REVIEW["Revisão humana"]
    ANALYSIS --> BLOCK["Bloqueio seguro"]

    RULES --> VALIDATE["Validação de saída"]
    LLM --> VALIDATE
    REVIEW --> VALIDATE

    VALIDATE --> ANALYSIS_DB[("semantic_analyses")]
    ANALYSIS_DB --> OPERATION[("operational_states")]
    OPERATION --> PIPELINE[("pipeline_states")]
    PIPELINE --> DOWNSTREAM[("commercial_records")]
    DOWNSTREAM --> QUEUE[("manual_action_queue")]

    LOCKS[("execution_locks")] -. concorrência .-> ORCHESTRATOR
    LOGS[("execution_logs")] -. auditoria .-> ORCHESTRATOR
    LOGS -. auditoria .-> ANALYSIS

    TESTS["Test Runner"] -. cenários e snapshots .-> ANALYSIS
```

---

## Identidades e idempotência

A arquitetura diferencia três identidades:

| Identidade | Finalidade |
|---|---|
| `external_id` | entidade lógica principal |
| `event_key` | evento determinístico processado |
| `run_id` | execução específica |

A mesma entidade pode possuir vários eventos legítimos. O mesmo evento não deve
ser processado repetidamente.

Exemplo público:

```text
external_id = lead_demo_001
event_key   = raw:demo_001
run_id      = run_demo_001
```

---

## Fluxo de análise

```text
evento sintético
→ validação de contrato
→ normalização
→ sanitização
→ decisão de rota
→ regra determinística, LLM simulada, revisão ou bloqueio
→ validação da saída
→ atualização demonstrativa de estado
→ auditoria
```

A saída de uma LLM nunca é considerada válida apenas porque o modelo respondeu.

Ela precisa passar por:

- validação estrutural;
- validação de tipos;
- validação de enums;
- comparação com a identidade original;
- verificação de campos proibidos;
- encaminhamento para revisão quando necessário.

---

## Workflows públicos

Doze workflows são publicados: três demonstrativos (sintéticos, criados do zero) e nove reais higienizados (exports sanitizados dos workflows do projeto, criados entre maio e agosto de 2026; quatro higienizados em 27/12/2026 e cinco em 28/12/2026):

```text
workflows/
├── 01_ORCHESTRATOR_ARCHITECTURE_DEMO.json
├── 02_ANALYSIS_SAFETY_DEMO.json
├── 03_TEST_RUNNER_ARCHITECTURE_DEMO.json
├── alerta-chefe-whatsapp.sanitizado.json
├── wf-01-bridge-inspect-manual.sanitizado.json
├── wf-d-finalizacao-v1-416.sanitizado.json
├── wf-e-comercial-v1.sanitizado.json
├── wf-piloto-0-importar-lead-real.sanitizado.json
├── wf-d-extracao-semantica-anotacoes-v2.sanitizado.json
├── wf-d-v3-corrigido.sanitizado.json
├── wf-d-baseline-delta-safe-dry-run.sanitizado.json
├── wf-d-persistencia-controlada-8807.sanitizado.json
└── README.md
```

### Orchestrator Architecture Demo

Mostra:

- lote sintético;
- preservação de identidade;
- lock simulado;
- pedido genérico de análise;
- normalização do retorno;
- resumo da execução.

### Analysis Safety Demo

Mostra:

- gate de contrato;
- gate de privacidade;
- estados determinístico, LLM simulada, revisão e bloqueio;
- validação genérica de saída.

### Test Runner Architecture Demo

Mostra:

- cenários sintéticos;
- snapshot anterior;
- execução simulada;
- snapshot posterior;
- assertions;
- classificação genérica de falha;
- resumo final.

Os três workflows:

- usam Manual Trigger;
- permanecem inativos;
- não possuem credenciais;
- não chamam APIs;
- não acessam banco;
- não acessam planilhas;
- não possuem webhook;
- não realizam escrita externa.

### Workflows reais higienizados

Nove workflows reais do projeto, publicados como exports sanitizados. Credenciais, URLs privadas, e-mails, telefones e dados reais foram removidos ou substituídos por placeholders. A lógica e a estrutura foram preservadas; os arquivos importam no n8n, mas precisam de credenciais próprias para executar.

#### Alerta Chefe WhatsApp — criado em 22/05/2026 (6 nós)

Webhook do WhatsApp, filtro de chefe e grupo, e quatro canais de alerta: Gmail, Telegram, ntfy (Android) e Alexa. Mostra filtragem por webhook e alerta multicanal.

#### WF-D Finalização V1 416 — criado em 09/06/2026 (18 nós)

Prefetch de cinco tabelas, decisão criar/atualizar/ignorar, verificação de pipeline existente e registro do resultado. Mostra finalização de pipeline e idempotência.

#### WF-E Comercial V1 — criado em 14/07/2026 (45 nós)

Pipeline comercial: busca de leads prontos, validação de payload, hash de deduplicação, decisão criar/ignorar/bloquear e criação do lead comercial. Mostra o pipeline comercial de ponta a ponta, incluindo ramos de simulação (dry-run).

#### WF-01 Bridge Inspect Manual — criado em 23/07/2026 (12 nós)

Ponte manual de inspeção de vídeo: verificação de health do worker, inspeção e validação do resultado. Mostra gating por health-check e fluxo de inspeção.

#### WF Piloto Importar Lead Real — criado em 22/05/2026 (73 nós)

Importação de leads reais do Google Sheets por `external_id`, com dedupe por hash, validação de payload e escrita controlada. Versão limpa de 77 itens (só importação).

#### Analisa Lead — Extração Semântica de Anotações V2 — criado em 05/06/2026 (126 nós)

Extração semântica de anotações de lead com LLM (Groq), loop de extração, validação e atualização da operação ativa.

#### WF-D V3 Corrigido — criado em 07/06/2026 (131 nós)

Pipeline D consolidado: extração, LLM com retry e rate limit, reconciliação, comparação por LLM (não testada, mantida desligada), LGPD e revisão humana. Versão limpa do canvas (293 → 131 nós).

#### WF-D Baseline Delta Safe Dry-Run — criado em 05/07/2026 (84 nós)

Baseline delta com dry-run aprovado em 15/07/2026: compara o estado atual com a baseline antes de aplicar mudanças, sem escrever nada no dry-run. É uma variante da mesma cadeia D da Persistência Controlada: os 90 nós do Baseline estão todos presentes na Persistência (que tem só 2 nós a mais, ambos de teste); a diferença é o modo de comparação (delta/dry-run) em vez da persistência completa.

#### WF-D Persistência Controlada 8807 — criado em 04/08/2026 (86 nós)

Cadeia D completa: LLM + LGPD + revisão humana + persistência idempotente controlada.

Os cinco workflows acima passaram por duas rodadas de higienização em 28/12/2026; os 255 nós `Code` foram validados com `node --check`, sem erros. Nós desativados foram preservados como estavam no projeto original (ver `workflows/README.md`).

Outros componentes privados continuam explicados apenas conceitualmente na documentação, sem export executável.

---

## Modelo lógico público

```text
raw_events
semantic_analyses
operational_states
pipeline_states
commercial_records
manual_action_queue
execution_logs
execution_locks
test_scenarios
test_snapshots
test_results
```

Esse modelo é deliberadamente reduzido. Ele não reproduz as tabelas, campos ou
relações completas do sistema privado.

Consulte:

- [`db/schema-demo.sql`](db/schema-demo.sql)
- [`db/logical-model.mmd`](db/logical-model.mmd)
- [`docs/database-inventory.md`](docs/database-inventory.md)
- [`docs/data-lineage.md`](docs/data-lineage.md)

---

## Código demonstrativo

A pasta `src/` contém funções genéricas para demonstrar:

- normalização;
- chave determinística;
- validação de contrato;
- sanitização;
- validação de saída de LLM;
- decisão arquitetural de rota;
- estado de pipeline;
- chave downstream;
- classificação por bandas genéricas;
- comparação de snapshots;
- classificação de falhas;
- aquisição e liberação de lock lógico.

As funções não contêm prompts privados, pesos, fórmulas comerciais ou regras
específicas do domínio operacional.

---

## Testes

A suíte pública cobre:

- normalização;
- identidade;
- idempotência;
- privacidade;
- saída inválida de LLM;
- decisão de rota;
- pipeline;
- registro downstream;
- fila manual;
- snapshots;
- locks.

Para executar:

```bash
npm ci
npm test
```

Os testes são locais e não acessam internet, n8n externo, banco, planilhas ou
APIs de modelos de linguagem.

---

## Tecnologias

- n8n
- JavaScript
- Node.js
- JSON Schema
- SQL demonstrativo
- Mermaid
- GitHub Actions
- APIs REST como conceito arquitetural
- modelos de linguagem em modo simulado

---

## Estrutura do repositório

```text
.github/workflows/  CI local e segura
db/                 modelo lógico público
diagrams/           diagramas Mermaid
docs/               documentação técnica
fixtures/           dados sintéticos
schemas/            contratos JSON públicos
security/           checklist e relatório de sanitização
src/                funções demonstrativas
tests/              testes automatizados
workflows/          três demos + nove workflows reais higienizados
```

---

## Como executar

### Requisitos

- Node.js 20 ou superior
- npm

### Instalação

```bash
git clone https://github.com/vifmaciel/neura-orus-automation-case-study.git
cd neura-orus-automation-case-study
npm ci
```

### Testes

```bash
npm test
```

### Workflows n8n

Importe os arquivos da pasta `workflows/` em um ambiente de desenvolvimento.

Nenhum serviço externo é necessário.

---

## Segurança e privacidade

Este repositório não deve conter:

- dados reais de clientes;
- telefone ou e-mail real;
- conversas reais;
- documentos;
- informação médica identificável;
- credenciais;
- webhooks ativos;
- URLs privadas;
- IDs operacionais;
- exports completos do sistema privado;
- prompts proprietários;
- regras comerciais integrais;
- backups ou outputs reais.

Consulte:

- [`SECURITY.md`](SECURITY.md)
- [`security/sanitization-report.md`](security/sanitization-report.md)
- [`security/publication-checklist.md`](security/publication-checklist.md)

---

## Limitações honestas

Este case não declara:

- operação autônoma ponta a ponta em produção;
- persistência externa real;
- RAG funcional;
- banco vetorial;
- agentes autônomos;
- arquitetura multiagente;
- WhatsApp automático;
- integração oficial com Meta;
- autenticação e autorização completas;
- resultados financeiros comprovados;
- ausência total de falhas.

O objetivo é demonstrar padrões de engenharia de automação, não distribuir o
produto privado.

---

## O que este projeto demonstra profissionalmente

- transformação de problema operacional em arquitetura;
- domínio prático de n8n e JavaScript;
- contratos de dados;
- idempotência;
- controle de concorrência;
- uso responsável de IA;
- revisão humana;
- testes de workflows;
- investigação de falhas;
- documentação técnica;
- segurança por minimização;
- aprendizado autodirigido.

---

## Documentação recomendada

1. [`docs/recruiter-overview.md`](docs/recruiter-overview.md)
2. [`docs/architecture.md`](docs/architecture.md)
3. [`docs/workflow-responsibilities.md`](docs/workflow-responsibilities.md)
4. [`docs/testing-strategy.md`](docs/testing-strategy.md)
5. [`docs/current-limitations.md`](docs/current-limitations.md)

---

## Autor

**Vinícius Fernandes Maciel**

- GitHub: `vifmaciel`
- Projeto independente em desenvolvimento e validação controlada

---

## Licença

Este repositório utiliza uma licença restritiva de avaliação de portfólio.

Consulte [`LICENSE`](LICENSE).
