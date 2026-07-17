# Limitações atuais

## Escopo do case público

A edição pública é reduzida e não reproduz o produto operacional.

## Integração ponta a ponta

Os componentes privados tiveram validações em diferentes momentos e níveis.

Não é declarado que toda a cadeia opera autonomamente em produção.

## Persistência

O case público não escreve em banco externo.

Persistência é representada por funções, schemas, fixtures e testes.

## Workflows

Os exports públicos serão demonstrativos e menores que os privados.

Eles não conterão:

- credenciais;
- URLs reais;
- prompts completos;
- regras comerciais integrais;
- dados reais.

## LLM

As respostas são simuladas.

Não há custo, latência ou comportamento real de fornecedor no case.

## Test Runner

A estratégia é ampla, mas a cobertura pública dependerá dos testes realmente
implementados em `tests/`.

## Locks

O modelo público demonstra lógica de lock, mas não substitui teste real de
concorrência em banco transacional.

## Segurança

O case não implementa:

- autenticação;
- autorização;
- gestão de usuários;
- criptografia operacional;
- observabilidade de produção;
- gestão de segredos;
- políticas completas de retenção.

## Funcionalidades não declaradas

- RAG;
- embeddings;
- banco vetorial;
- agentes autônomos;
- multiagente;
- WhatsApp automático;
- integração oficial Meta;
- produção multiempresa;
- SLA;
- alta disponibilidade.

## Resultados de negócio

Não são publicados:

- receita;
- clientes ativos;
- taxa de conversão;
- volume de produção;
- economia comprovada.

## Documentação

A documentação descreve arquitetura e intenção. A fonte final de verdade pública
será sempre o código e os testes versionados.
