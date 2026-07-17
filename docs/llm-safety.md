# Segurança no uso de LLM

## Princípio

LLM é usada quando agrega valor. Regra determinística vence quando é suficiente.

## Fluxo seguro

```text
evento
→ contrato
→ normalização
→ minimização
→ sanitização
→ decisão pré-LLM
→ chamada
→ parser
→ validação
→ revisão ou persistência
```

## Quando não chamar LLM

- regra determinística resolve;
- evento está vazio;
- contrato está inválido;
- dado sensível ainda não foi sanitizado;
- saída anterior válida já existe;
- evento está bloqueado;
- finalidade não justifica envio.

## Entrada

A entrada enviada ao modelo deve conter somente o necessário.

Não enviar no case público:

- nomes reais;
- telefones;
- e-mails;
- documentos;
- informações médicas;
- histórico completo;
- credenciais;
- URLs privadas.

## Saída esperada

Preferir JSON estruturado com:

- campos obrigatórios;
- tipos definidos;
- enums;
- motivo;
- confiança;
- necessidade de revisão.

## Validação

A resposta não é confiável apenas porque é JSON válido.

Verificar:

- schema;
- tipos;
- enums;
- coerência com evento;
- campos proibidos;
- identidade;
- contradições;
- perda de dados;
- confiança.

## Falha fechada

Saída inválida deve resultar em:

```text
human_review
ou
blocked
```

Nunca em persistência automática silenciosa.

## Modelo simulado

Este repositório não chama API externa. Fixtures simulam respostas válidas e
inválidas.

## Riscos tratados

- alucinação;
- classificação sem evidência;
- JSON quebrado;
- enum inexistente;
- vazamento de dados;
- substituição de fatos válidos por null;
- decisão global baseada em um único evento;
- confiança excessiva no modelo.
