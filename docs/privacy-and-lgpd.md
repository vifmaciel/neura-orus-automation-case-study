# Privacidade e LGPD

## Objetivo

Aplicar minimização, finalidade e proteção desde a entrada até a publicação.

## Classificação pública de dados

### Dados sintéticos

Permitidos no repositório:

```text
lead_demo_001
raw_demo_001
run_demo_001
```

### Dados pessoais

Não publicar:

- nome real;
- telefone;
- e-mail;
- endereço;
- identificador real;
- conversa real.

### Dados sensíveis

Não publicar nem enviar para LLM sem base e proteção:

- informação médica;
- documento;
- dado biométrico;
- histórico de saúde;
- número de carteirinha.

## Minimização

Cada etapa deve receber somente o necessário para sua responsabilidade.

Exemplos:

- o Test Runner não precisa de clientes reais;
- o README não precisa de IDs operacionais;
- a análise não precisa de telefone;
- a fila pública não precisa de mensagem real.

## Finalidade

Um dado coletado para depuração não deve ser reutilizado para demonstração
pública.

## Separação de ambientes

```text
projeto privado
    dados e integrações operacionais

case público
    estruturas reduzidas e fixtures sintéticas
```

## Sanitização

Remover ou substituir:

- nomes;
- números;
- e-mails;
- URLs;
- IDs;
- textos;
- chaves;
- credenciais;
- referências a clientes.

## Retenção

O case público não define retenção operacional do produto privado.

Para uma futura produção, será necessário definir:

- prazo de retenção;
- revogação;
- exclusão;
- exportação;
- auditoria;
- controle de acesso.

## Revisão antes do Git

Executar busca por:

```text
token
secret
password
authorization
bearer
webhook
telefone
email
cpf
cnpj
external_id real
nome de cliente
```

## Regra

Na dúvida, não publicar.
