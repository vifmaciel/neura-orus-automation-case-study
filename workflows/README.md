# Workflows públicos

## Escopo

Esta pasta contém três demonstrações arquiteturais não operacionais.

Elas foram criadas do zero para o portfólio e não são exports sanitizados por
cópia direta dos workflows privados.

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

Todos os arquivos:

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

## Importação

No n8n:

1. abra um ambiente de desenvolvimento;
2. escolha `Import from File`;
3. importe um JSON;
4. revise os nós;
5. execute manualmente.

Nenhum serviço externo é necessário.

## Componentes omitidos

Importação de fonte, distribuição, finalização, comercial e fila manual são
explicados na documentação e nos diagramas, mas não são publicados como
workflows executáveis.

A omissão é intencional para proteger a implementação privada.
