# Revisão humana

## Papel

A automação apoia a decisão. Casos ambíguos ou de maior risco permanecem sob
controle humano.

## Gatilhos de revisão

- contrato incompleto;
- dados contraditórios;
- baixa confiança;
- saída LLM inválida;
- quantidade e identidade incompatíveis;
- dado sensível;
- possível degradação;
- ação comercial irreversível;
- duplicidade inconsistente;
- estado anterior divergente.

## Payload mínimo de revisão

```json
{
  "external_id": "lead_demo_001",
  "event_key": "raw:demo_001",
  "run_id": "run_demo_001",
  "review_reason": "ambiguous_event",
  "evidence_summary": "Resumo sintético do conflito.",
  "suggested_options": [
    "approve",
    "reject",
    "request_more_information"
  ]
}
```

## Decisões permitidas

```text
approve
reject
request_more_information
technical_review
```

## Regras

- revisão precisa de motivo;
- decisão humana precisa ser registrada;
- aprovação não deve reconstruir chaves;
- rejeição encerra ou devolve o evento;
- informação adicional cria novo contexto, não apaga o anterior;
- revisão não deve expor dado desnecessário.

## Benefícios

- reduz automação indevida;
- melhora confiança;
- cria evidência;
- facilita correção de regra;
- separa bug técnico de dúvida de negócio.

## Limitação

Revisão humana não resolve arquitetura ruim. Ela é uma camada de segurança, não
um substituto para contratos e testes.
