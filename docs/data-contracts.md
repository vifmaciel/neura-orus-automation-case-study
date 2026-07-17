# Contratos públicos de dados

## Escopo

Os contratos deste case representam apenas identidade, estados e segurança.

Eles não incluem fórmulas, pesos, scores, campos específicos do domínio,
prompts ou regras comerciais do sistema privado.

## Evento RAW

```json
{
  "external_id": "lead_demo_001",
  "event_key": "raw:demo_001",
  "source_type": "workflow_demo",
  "raw_text_sanitized": "Evento confirmado com sinal objetivo.",
  "processing_status": "pending",
  "requires_review": false,
  "created_at": "2026-07-17T12:00:00.000Z"
}
```

## Resultado de análise

```json
{
  "analysis_key": "analysis:raw:demo_001",
  "external_id": "lead_demo_001",
  "event_key": "raw:demo_001",
  "run_id": "run_demo_001",
  "route": "deterministic",
  "analysis_status": "approved",
  "llm_used": false,
  "requires_human_review": false,
  "structured_output": {
    "signal_band": "sufficient",
    "confidence_band": "medium",
    "action_code": "manual_review"
  }
}
```

## Registro downstream genérico

```json
{
  "commercial_key": "lead_demo_001|commercial|v1",
  "external_id": "lead_demo_001",
  "commercial_status": "ready",
  "decision_band": "medium",
  "action_code": "manual_review",
  "requires_review": false,
  "source_event_key": "raw:demo_001",
  "run_id": "run_demo_001"
}
```

## Item de fila manual

```json
{
  "reactivation_key": "reactivation:lead_demo_001:v1",
  "external_id": "lead_demo_001",
  "commercial_key": "lead_demo_001|commercial|v1",
  "reactivation_potential": "medium",
  "reactivation_priority": "medium",
  "suggested_action": "manual_contact_review",
  "contact_mode": "manual",
  "queue_status": "not_started"
}
```

## O que foi omitido

- regras de elegibilidade;
- pesos;
- limites temporais;
- critérios de classificação;
- campos específicos do setor;
- prompt;
- nomes de tabelas privadas;
- payloads operacionais;
- lógica de persistência real.
