# Estratégia de testes

## Objetivo

Testar não apenas o caso feliz, mas contratos, banco, duplicidade, privacidade,
concorrência e degradação.

## Estrutura do Test Runner

```text
configuração
→ cenário
→ fixture
→ validação de setup
→ snapshot antes
→ execução
→ snapshot depois
→ comparação
→ assertions
→ classificação
→ resumo
```

## Tipos de teste

### Sanidade

Confirma que o workflow inicia, termina e produz contrato mínimo.

### Contrato

Valida campos, tipos, enums e identidade.

### Idempotência

Reexecuta o mesmo evento e espera ausência de nova escrita.

### Anti-duplicidade

Testa quantidade 0, 1 e maior que 1.

### Privacidade

Confirma bloqueio ou remoção de dado proibido.

### Saída LLM

Testa JSON válido, inválido, incompleto e contraditório.

### Rota

Confirma deterministic, LLM, revisão ou bloqueio.

### Persistência

Compara resultado esperado sem acessar banco real no case público.

### Snapshot

Detecta alteração indevida entre estado anterior e posterior.

### Concorrência

Testa aquisição, disputa, TTL e liberação.

### Lote

Confirma cardinalidade e isolamento entre itens.

## Classificação de falhas

```text
setup
contract
identity
duplication
privacy
route
llm_output
data_degradation
persistence
lock
timeout
unknown
```

## Assertions mínimas

- status final;
- rota;
- quantidade de itens;
- identidade preservada;
- ausência de escrita em bloqueio;
- ausência de campos sensíveis;
- snapshot consistente;
- categoria da falha;
- terminal correto.

## Fixtures

Todas as fixtures são sintéticas e devem ser pequenas.

## CI

A CI pública deve executar testes locais sem:

- internet;
- credenciais;
- NocoDB;
- n8n externo;
- Google Sheets;
- LLM real.

## Diagrama

Veja:

- [`test-runner-flow.mmd`](../diagrams/test-runner-flow.mmd)
