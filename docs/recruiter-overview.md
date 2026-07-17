# Visão rápida para recrutadores

## O projeto em uma frase

A NEURA/ORUS é uma arquitetura modular de automação que transforma eventos
comerciais brutos em informações estruturadas, auditáveis e revisáveis, usando
n8n, JavaScript, APIs, banco de dados, regras determinísticas e LLMs controladas.

## Qual problema foi tratado?

Informações comerciais estavam distribuídas entre planilhas, anotações,
históricos e diferentes etapas operacionais.

Isso criava riscos como:

- perda de contexto;
- duplicidade;
- decisões inconsistentes;
- follow-ups esquecidos;
- falta de rastreabilidade;
- envio indevido de dados para IA;
- escrita incorreta no banco.

## Qual foi minha responsabilidade?

Atuei na transformação de regras de negócio em arquitetura técnica:

- construção e refatoração de workflows n8n;
- funções JavaScript em Code nodes;
- contratos de entrada e saída;
- integração entre workflows;
- idempotência por evento;
- anti-duplicidade;
- validação antes de persistir;
- uso controlado de LLM;
- revisão humana;
- logs e rastreabilidade;
- locks de concorrência;
- Test Runners com snapshots e assertions;
- documentação de decisões e riscos.

## Arquitetura resumida

```text
fonte externa
→ importação
→ evento RAW
→ orquestração
→ análise
→ distribuição
→ finalização
→ pipeline
→ comercial
→ reativação manual
```

Camadas transversais:

```text
privacidade
idempotência
locks
logs
revisão humana
testes
```

## O que o projeto demonstra

- domínio prático de n8n;
- JavaScript aplicado a automação;
- integração de APIs e JSON;
- modelagem de dados;
- tratamento de lote;
- preservação de identidade;
- prevenção de duplicidade;
- uso responsável de LLM;
- capacidade de investigar falhas;
- documentação técnica;
- aprendizado autodirigido.

## Estado honesto

Há componentes validados em diferentes níveis:

- importação histórica controlada;
- análise e orquestração validadas em dry-run;
- distribuição e finalização validadas em ciclos próprios;
- camada comercial executada de forma controlada;
- Test Runner comercial utilizado;
- locks e logs em evolução.

O projeto não é apresentado como operação autônoma completa em produção.

## Limitações declaradas

Este case não declara:

- RAG funcional;
- banco vetorial;
- agentes autônomos;
- multiagente;
- WhatsApp automático;
- integração oficial com Meta;
- produção sem supervisão;
- resultados financeiros comprovados.

## Por que o repositório é sanitizado?

A versão operacional contém dados, regras e integrações que não devem ser
publicadas.

A edição pública preserva os padrões de engenharia sem expor clientes,
credenciais, prompts ou o produto completo.
