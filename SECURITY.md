# Política de segurança

## Escopo

Este repositório é uma edição sanitizada de portfólio.

Ele não deve conter dados pessoais, credenciais, URLs privadas, exports
operacionais completos ou regras proprietárias do projeto privado NEURA/ORUS.

## Dados permitidos

Somente dados sintéticos e claramente identificados como demonstração.

Exemplos permitidos:

```text
lead_demo_001
raw_demo_001
run_demo_001
pessoa_demo_001
```

## Dados proibidos

Não publicar:

- nomes reais;
- telefones;
- e-mails reais;
- CPF;
- CNPJ relacionado a clientes;
- textos de conversas;
- históricos de WhatsApp;
- external_ids reais;
- IDs de registros de produção;
- nomes de credenciais;
- tokens;
- chaves de API;
- bearer tokens;
- senhas;
- webhooks ativos;
- URLs privadas;
- IDs de planilhas;
- IDs de bases;
- exports completos do n8n;
- prompts proprietários;
- documentos AGENTS ou skills operacionais;
- backups;
- outputs de execução com dados reais.

## Workflows n8n

Os workflows públicos devem:

- usar gatilho manual;
- não conter credenciais;
- não realizar escrita externa;
- não chamar APIs pagas;
- utilizar dados sintéticos;
- deixar ações externas simuladas;
- terminar em estados explícitos;
- conter notas explicativas.

Exports privados não devem ser copiados integralmente.

## Modelos de linguagem

A edição pública utiliza respostas simuladas.

Nenhum teste deve depender de Groq, OpenAI, Anthropic, Gemini ou qualquer outra API externa.

## Banco de dados

Os schemas públicos são modelos reduzidos.

Eles não representam integralmente o banco privado e não devem conter registros reais.

## Comunicação de vulnerabilidades

Não abra uma issue pública contendo dados sensíveis ou uma vulnerabilidade explorável.

Contato: contato1.viniciusfm@gmail.com

## Em caso de exposição

1. interromper a publicação;
2. remover o arquivo do índice do Git;
3. rotacionar qualquer credencial envolvida;
4. revisar o histórico do repositório;
5. documentar a correção;
6. repetir a auditoria de segurança.
