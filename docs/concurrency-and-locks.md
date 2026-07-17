# Concorrência e locks

## Problema

Duas execuções simultâneas podem:

- selecionar a mesma pendência;
- processar o mesmo lote;
- criar registros duplicados;
- atualizar estados em ordem incorreta;
- liberar um lock que pertence a outra execução.

## Lock lógico

Campos mínimos:

```text
lock_key
workflow_name
run_id
lock_status
acquired_at
expires_at
released_at
release_reason
```

## Aquisição

Fluxo conceitual:

```text
consultar lock ativo
→ nenhum ativo: adquirir
→ ativo e válido: bloquear execução concorrente
→ ativo e expirado: recuperar de forma controlada
```

## TTL

O lock precisa expirar para impedir bloqueio eterno após falha.

TTL não significa que qualquer execução pode sobrescrever o lock.

## Liberação

Somente a execução proprietária deve liberar seu lock, salvo rotina explícita de
recuperação.

Motivos públicos possíveis:

```text
workflow_success
workflow_failure
expired_recovery
manual_recovery
```

## Estados

```text
acquired
released
expired
blocked
recovery_required
```

## Regras de segurança

- `run_id` deve conferir;
- lock ativo não deve ser ignorado;
- expiração deve ser comparada com horário atual;
- liberação deve ser idempotente;
- falha antes da liberação deve ser registrada;
- recuperação precisa de motivo;
- lock não substitui idempotência no banco.

## Testes

- aquisição sem lock;
- disputa com lock ativo;
- recuperação de expirado;
- tentativa de liberar lock de outro `run_id`;
- liberação repetida;
- falha durante a execução;
- duas execuções do mesmo workflow.
