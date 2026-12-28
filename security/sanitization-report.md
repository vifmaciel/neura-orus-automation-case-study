# Relatório de sanitização

## Escopo

Este documento registra os critérios de sanitização aplicados ao repositório
público `neura-orus-automation-case-study`.

O objetivo é impedir a publicação de:

- dados pessoais;
- dados sensíveis;
- credenciais;
- URLs privadas;
- identificadores operacionais;
- exports completos do n8n;
- prompts proprietários;
- regras comerciais integrais;
- documentos internos de operação.

> Este relatório descreve a política pública do case.
> Ele não substitui a auditoria final antes do primeiro commit e de cada release.

---

## Estado atual

| Item | Estado |
|---|---|
| Dados das fixtures | Sintéticos |
| Schemas públicos | Reduzidos e genéricos |
| Banco demonstrativo | Sem registros reais |
| Workflows públicos | 3 demos + 9 reais higienizados (28/12/2026) |
| Código JavaScript público | Ainda não adicionado |
| Testes públicos | Ainda não adicionados |
| Auditoria final do repositório | Pendente |
| Publicação no GitHub | Ativa — 9 workflows reais higienizados (4 em 28/12/2026, +5 no mesmo dia) |

---

## Fontes privadas que não devem ser copiadas diretamente

Não copiar integralmente para este repositório:

- exports operacionais do n8n;
- arquivos `AGENTS.md`;
- skills internas;
- diários técnicos;
- backups;
- outputs reais de execução;
- planilhas de clientes;
- exports do NocoDB;
- históricos de WhatsApp;
- prompts completos;
- arquivos `.env`;
- logs locais;
- relatórios com identificadores reais.

---

## Categorias de risco

### 1. Dados pessoais

Exemplos:

- nome;
- telefone;
- e-mail;
- endereço;
- cidade associada a uma pessoa;
- identificador de cliente;
- nome de empresa associado a um atendimento;
- texto de conversa.

Tratamento público:

```text
nome real        → Pessoa Demonstração
telefone real    → removido
e-mail real      → exemplo em domínio .invalid
external_id real → lead_demo_001
texto real       → resumo totalmente reescrito e fictício
```

---

### 2. Dados sensíveis

Exemplos:

- informação médica;
- condição de saúde;
- documento;
- carteirinha;
- dado biométrico;
- histórico clínico;
- informação sobre dependentes reais.

Tratamento:

- não publicar;
- não usar como fixture;
- não substituir apenas o nome mantendo o contexto;
- recriar o cenário com conteúdo fictício e genérico.

---

### 3. Credenciais e segredos

Exemplos:

- API key;
- token;
- senha;
- bearer token;
- webhook ativo;
- chave de banco;
- cookie;
- client secret;
- ID de credencial do n8n;
- valor de `.env`.

Tratamento:

- remover;
- rotacionar caso tenha sido exposto;
- usar apenas nome de variável em `.env.example`;
- impedir indexação via `.gitignore`.

---

### 4. Infraestrutura privada

Exemplos:

- URL do NocoDB;
- URL do n8n;
- host da VPS;
- endpoint interno;
- ID de planilha;
- ID de base;
- ID de tabela;
- caminho local do projeto privado;
- nome interno de credencial.

Tratamento:

```text
https://servidor-real/... → https://example.invalid/...
ID real                   → demo_resource_001
caminho privado           → removido
```

---

### 5. Regras e prompts proprietários

Não publicar:

- prompt completo da análise;
- regras comerciais integrais;
- listas reais de operadores;
- regras específicas de clientes;
- critérios internos que reproduzam o produto;
- instruções operacionais do Codex;
- skills privadas.

Tratamento:

- descrever o padrão arquitetural;
- usar regra genérica;
- demonstrar validação e segurança;
- não reproduzir a inteligência completa.

---

## Padrões sintéticos permitidos

### Identidades

```text
lead_demo_001
raw:demo_001
run_demo_001
analysis:raw:demo_001
interaction:raw:demo_001
person:raw:demo_001:1
pipeline:lead_demo_001
lead_demo_001|commercial|v1
reactivation:lead_demo_001:v1
```

### Pessoas

```text
Pessoa Demonstração
Cliente Exemplo
Operador Demo
```

### E-mail

Usar domínio reservado:

```text
pessoa.demo@example.invalid
```

### Telefone

Preferência:

- remover completamente;
- não armazenar em fixtures públicas.

Quando necessário para teste de sanitização, usar padrão explicitamente
fictício:

```text
+55 11 90000-0000
```

### URLs

```text
https://example.invalid/api/demo
```

---

## Arquivos já sanitizados neste case

| Caminho | Critério aplicado |
|---|---|
| `README.md` | Sem dados reais, credenciais ou URLs privadas |
| `SECURITY.md` | Política pública e contato do mantenedor |
| `db/schema-demo.sql` | Modelo reduzido, sem registros |
| `db/logical-model.mmd` | Somente conceitos arquiteturais |
| `docs/` | Descrição técnica sem material operacional completo |
| `diagrams/` | Fluxos conceituais |
| `fixtures/` | Dados sintéticos |
| `schemas/` | Contratos públicos genéricos |
| `workflows/alerta-chefe-whatsapp.sanitizado.json` | Webhook e 4 alertas; credenciais, URLs e dados reais removidos (22/05/2026, higienizado 27/12/2026) |
| `workflows/wf-d-finalizacao-v1-416.sanitizado.json` | Credenciais NocoDB, URLs e dados reais removidos (09/06/2026, higienizado 27/12/2026) |
| `workflows/wf-e-comercial-v1.sanitizado.json` | Credenciais NocoDB, URLs e dados reais removidos; seed de hash verificado como constante, não dado pessoal (14/07/2026, higienizado 27/12/2026) |
| `workflows/wf-01-bridge-inspect-manual.sanitizado.json` | URLs e dados reais removidos (23/07/2026, higienizado 27/12/2026) |
| `workflows/wf-piloto-0-importar-lead-real.sanitizado.json` | Credencial Google Sheets, ID de planilha e nome de aba reais substituídos por placeholders; versão limpa de 77 itens, só importação (22/05/2026, higienizado 28/12/2026) |
| `workflows/wf-d-extracao-semantica-anotacoes-v2.sanitizado.json` | Credenciais, URLs, IDs de tabela NocoDB e `meta.instanceId` substituídos; sintaxe JS validada (05/06/2026, higienizado 28/12/2026) |
| `workflows/wf-d-v3-corrigido.sanitizado.json` | Credenciais, URLs, IDs de tabela NocoDB e `meta.instanceId` substituídos; sintaxe JS validada (07/06/2026, higienizado 28/12/2026) |
| `workflows/wf-d-baseline-delta-safe-dry-run.sanitizado.json` | Credenciais, URLs, IDs de tabela NocoDB substituídos; dados de teste anonimizados; sintaxe JS validada (05/07/2026, higienizado 28/12/2026) |
| `workflows/wf-d-persistencia-controlada-8807.sanitizado.json` | Credenciais, URLs, IDs de tabela NocoDB e `meta.instanceId` substituídos; dados de teste anonimizados; sintaxe JS validada (04/08/2026, higienizado 28/12/2026) |

---

## Arquivos ainda sujeitos a auditoria futura

| Área | Risco principal |
|---|---|
| `src/` | Regra privada copiada por engano |
| `tests/` | Fixture ou texto real |
| `workflows/` | Credencial, URL, ID e regra operacional |
| `.github/` | Secret ou endpoint externo |
| exemplos futuros | Dados pessoais plausíveis |
| screenshots | Nome, URL, telefone ou ambiente interno |

---

## Busca recomendada antes da publicação

Executar na raiz do projeto:

```powershell
git grep -nEi "api[_-]?key|token|secret|password|authorization|bearer|webhook"
```

```powershell
git grep -nEi "cpf|cnpj|telefone|phone|e-mail|email|whatsapp|diagnóstico|saúde"
```

```powershell
git grep -nEi "nocodb|google sheets|spreadsheetId|credential|host|localhost:[0-9]+"
```

Essas buscas produzem falsos positivos. Cada resultado precisa ser revisado.

---

## Registro de achados

Preencher durante a auditoria final:

| Arquivo | Linha aproximada | Categoria | Severidade | Ação | Estado |
|---|---:|---|---|---|---|
| — | — | — | — | — | Nenhum achado registrado ainda |

Se um segredo for encontrado, não copiar seu valor para este relatório.

---

## Critérios de severidade

### Crítica

- credencial válida;
- token;
- senha;
- dado sensível real;
- webhook ativo;
- banco ou planilha acessível.

Ação:

- bloquear publicação;
- remover;
- rotacionar;
- revisar histórico do Git.

### Alta

- nome e telefone real;
- texto de WhatsApp;
- external_id real;
- URL privada;
- export operacional completo.

Ação:

- bloquear publicação;
- substituir por exemplo sintético;
- revisar arquivos relacionados.

### Média

- caminho local;
- nome interno de ambiente;
- referência a estrutura privada;
- regra de negócio excessivamente detalhada.

Ação:

- remover ou generalizar.

### Baixa

- comentário antigo;
- nome inconsistente;
- documentação desatualizada;
- exemplo genérico pouco claro.

Ação:

- corrigir antes da release quando possível.

---

## Regra de aprovação

O repositório só pode ser publicado quando:

```text
nenhuma credencial
nenhum dado pessoal real
nenhum dado sensível
nenhum export operacional completo sem sanitização (nota 28/12/2026: exports sanitizados verificados dos nove workflows reais foram aprovados; os cinco últimos passaram por duas rodadas de higienização e validação de sintaxe JS dos 255 nós Code)
nenhuma URL privada
nenhuma fixture real
nenhum arquivo interno proibido
testes aprovados
checklist assinado
```
