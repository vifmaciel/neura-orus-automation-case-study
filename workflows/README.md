# Workflows públicos

## Escopo

Esta pasta contém três demonstrações arquiteturais não operacionais e quatro workflows reais higienizados.

As demonstrações foram criadas do zero para o portfólio. Os quatro workflows reais são exports sanitizados dos workflows do projeto (criados entre maio e julho de 2026, higienizados em 27/12/2026): credenciais, URLs privadas, e-mails, telefones e dados reais foram removidos ou substituídos por placeholders, com a lógica preservada.

## Arquivos

### `01_ORCHESTRATOR_ARCHITECTURE_DEMO.json`

Demonstra:

- configuração;
- lote sintético;
- identidade;
- lock simulado;
- pedido genérico de análise;
- normalização do retorno;
- resumo.

Não contém:

- consulta de pendências;
- SQL;
- tabela;
- subworkflow real;
- persistência;
- retry;
- regra de elegibilidade.

### `02_ANALYSIS_SAFETY_DEMO.json`

Demonstra:

- contrato;
- privacidade;
- estados de rota;
- LLM simulada;
- revisão humana;
- bloqueio;
- validação de saída.

Não contém:

- prompt;
- regras comerciais;
- campos do setor;
- pesos;
- thresholds;
- configuração de modelo;
- chamada externa.

### `03_TEST_RUNNER_ARCHITECTURE_DEMO.json`

Demonstra:

- cenários sintéticos;
- snapshot anterior;
- execução simulada;
- snapshot posterior;
- assertions;
- classificação genérica;
- resumo.

Não contém:

- workflows privados;
- IDs;
- queries;
- tabelas;
- massas reais;
- rotinas de reset;
- taxonomia operacional completa.

## Segurança

Os três arquivos demonstrativos:

- usam Manual Trigger;
- estão inativos;
- não possuem credenciais;
- não possuem HTTP Request;
- não possuem banco;
- não possuem planilha;
- não possuem webhook;
- não possuem schedule;
- não realizam escrita externa;
- usam somente objetos sintéticos.

Os quatro arquivos reais higienizados:

- estão inativos;
- não possuem credenciais (nomes de credencial removidos);
- não possuem URLs privadas (substituídas por placeholders);
- não possuem e-mails, telefones ou dados reais;
- não possuem pinData ou staticData com dados reais;
- mantêm webhook, HTTP Request e acesso a banco na estrutura, mas sem valores reais — precisam de credenciais próprias para executar.

## Importação

No n8n:

1. abra um ambiente de desenvolvimento;
2. escolha `Import from File`;
3. importe um JSON;
4. revise os nós;
5. execute manualmente.

Nenhum serviço externo é necessário.

## Workflows reais higienizados

### `alerta-chefe-whatsapp.sanitizado.json` — criado em 22/05/2026 (6 nós)

Webhook do WhatsApp, filtro de chefe e grupo, alertas por Gmail, Telegram, ntfy (Android) e Alexa.

### `wf-d-finalizacao-v1-416.sanitizado.json` — criado em 09/06/2026 (18 nós)

Prefetch de cinco tabelas, decisão criar/atualizar/ignorar, verificação de pipeline existente e registro do resultado da finalização.

### `wf-e-comercial-v1.sanitizado.json` — criado em 14/07/2026 (45 nós)

Pipeline comercial: busca de leads, validação de payload, hash de deduplicação, decisão criar/ignorar/bloquear e criação do lead comercial. Inclui ramos de simulação (dry-run).

### `wf-01-bridge-inspect-manual.sanitizado.json` — criado em 23/07/2026 (12 nós)

Ponte manual de inspeção de vídeo: verificação de health do worker, inspeção e validação do resultado.

## Componentes omitidos

Importação de fonte, distribuição e fila manual são explicados na documentação e nos diagramas, mas não são publicados como workflows executáveis.

A omissão é intencional para proteger a implementação privada.
