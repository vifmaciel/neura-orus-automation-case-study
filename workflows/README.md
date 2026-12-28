# Workflows públicos

## Escopo

Esta pasta contém três demonstrações arquiteturais não operacionais e nove workflows reais higienizados.

As demonstrações foram criadas do zero para o portfólio. Os nove workflows reais são exports sanitizados dos workflows do projeto (criados entre maio e agosto de 2026; os quatro primeiros higienizados em 27/12/2026 e os cinco seguintes em 28/12/2026, com uma segunda rodada de correção no mesmo dia): credenciais, URLs privadas, e-mails, telefones e dados reais foram removidos ou substituídos por placeholders, com a lógica preservada.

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

Os nove arquivos reais higienizados:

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

### `wf-piloto-0-importar-lead-real.sanitizado.json` — criado em 22/05/2026 (73 nós)

Importação de leads reais do Google Sheets por `external_id`, com dedupe por hash, validação de payload e escrita controlada no NocoDB. Versão limpa de 77 itens (só importação; as etapas de mensagens e fila final foram removidas na limpeza do canvas e vivem no pipeline V3/Analisa Lead).

### `wf-d-extracao-semantica-anotacoes-v2.sanitizado.json` — criado em 05/06/2026 (126 nós)

Extração semântica de anotações de lead com LLM (Groq), loop de extração, validação e atualização da operação ativa em vez de criar uma nova. Mostra extração por LLM com loop e reconciliação.

### `wf-d-v3-corrigido.sanitizado.json` — criado em 07/06/2026 (131 nós)

Pipeline D consolidado: extração, LLM com retry e rate limit, reconciliação, comparação por LLM (marcada como não testada e mantida desligada), LGPD e revisão humana. Versão limpa do canvas (293 → 131 nós, cópias duplicadas removidas com backup).

### `wf-d-baseline-delta-safe-dry-run.sanitizado.json` — criado em 05/07/2026 (84 nós)

Baseline delta com dry-run aprovado em 15/07/2026: compara o estado atual com a baseline antes de aplicar mudanças, sem escrever nada no dry-run. Mostra comparação segura antes de escrita. É uma variante da mesma cadeia D da Persistência Controlada: os 90 nós do Baseline estão todos presentes na Persistência (que tem só 2 nós a mais, ambos de teste); a diferença é o modo de comparação (delta/dry-run) em vez da persistência completa.

### `wf-d-persistencia-controlada-8807.sanitizado.json` — criado em 04/08/2026 (86 nós)

Cadeia D completa: LLM + LGPD + revisão humana + persistência idempotente controlada. Mostra a cadeia de persistência de ponta a ponta.

## Notas de higienização (28/12/2026)

Os cinco workflows acima passaram por duas rodadas de higienização no mesmo dia. Na primeira, uma regra de mascaramento de telefone substituiu constantes numéricas e trechos de UUIDs por `+55 00 00000-0000`, quebrando a sintaxe JavaScript em quatro nós e corrompendo 20 `node.id`. A segunda rodada restaurou os valores originais (divisões por `1000000000`, seed de hash `2166136261`), regenerou os IDs corrompidos, anonimizou os dados de teste e substituiu os IDs de tabela NocoDB e o `meta.instanceId`. Os 255 nós `Code` dos cinco arquivos foram validados com `node --check`, sem erros.

Nós desativados foram preservados como estavam no projeto original: o V3 mantém 4 nós desativados/isolados (incluindo o caminho de comparação por LLM, não testado e mantido desligado); Persistência e Baseline mantêm o ramo de revisão pós-LLM desligado e nós de teste. Analisa Lead e Piloto não têm nós mortos.


## Componentes omitidos

Importação de fonte, distribuição e fila manual são explicados na documentação e nos diagramas, mas não são publicados como workflows executáveis.

A omissão é intencional para proteger a implementação privada.
