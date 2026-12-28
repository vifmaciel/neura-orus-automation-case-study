# Checklist de publicação

## Como usar

Marque cada item somente após verificar o conteúdo real do repositório.

```text
[ ] pendente
[x] verificado
```

Não marque itens por suposição.

---

## 1. Estrutura do repositório

- [ ] `README.md` apresenta o projeto em menos de 60 segundos.
- [ ] A arquitetura descrita corresponde aos arquivos públicos.
- [ ] `SECURITY.md` está presente.
- [ ] `LICENSE` está presente.
- [ ] `CHANGELOG.md` está presente.
- [ ] `.env.example` contém somente valores fictícios.
- [ ] `.gitignore` cobre dados, segredos, backups e arquivos privados.
- [ ] Não há arquivos vazios que prometem funcionalidades inexistentes.
- [ ] Não há PDF pessoal, currículo ou documento privado na raiz.
- [ ] Não há pastas `.openai`, `.codex`, `.agents` ou `.obsidian`.

---

## 2. Dados e privacidade

- [ ] Todas as fixtures são sintéticas.
- [ ] Não há nomes de clientes reais.
- [ ] Não há telefones reais.
- [ ] Não há e-mails reais de clientes.
- [ ] Não há CPF.
- [ ] Não há CNPJ associado a atendimento real.
- [ ] Não há endereços reais.
- [ ] Não há textos reais de WhatsApp.
- [ ] Não há informação médica ou de saúde identificável.
- [ ] Não há `external_id` real.
- [ ] Não há IDs reais de registros.
- [ ] Screenshots foram revisadas.
- [ ] Exemplos em documentação foram revisados.
- [ ] O relatório `sanitization-report.md` está atualizado.

---

## 3. Credenciais e infraestrutura

- [ ] Não há arquivos `.env`.
- [ ] Não há API keys.
- [ ] Não há tokens.
- [ ] Não há senhas.
- [ ] Não há bearer tokens.
- [ ] Não há cookies.
- [ ] Não há client secrets.
- [ ] Não há webhooks ativos.
- [ ] Não há nomes ou IDs reais de credenciais n8n.
- [ ] Não há URL privada do n8n.
- [ ] Não há URL privada do NocoDB.
- [ ] Não há host ou IP da VPS.
- [ ] Não há ID real de planilha.
- [ ] Não há ID real de base ou tabela.
- [ ] Não há caminho local do projeto privado em arquivos públicos.
- [ ] Nenhuma credencial apareceu anteriormente no histórico Git.

---

## 4. Workflows n8n

- [ ] Todos os workflows públicos usam dados fictícios.
- [ ] Todos utilizam gatilho manual ou ficam desativados.
- [ ] Não há credenciais configuradas.
- [ ] Não há chamadas a APIs pagas.
- [ ] Não há escrita em banco externo.
- [ ] Não há URLs privadas.
- [ ] Não há IDs de planilhas reais.
- [ ] Não há telefone, nome ou texto real.
- [ ] Sticky Notes explicam cada bloco principal.
- [ ] Os terminais são explícitos.
- [ ] Estados de sucesso, revisão, bloqueio e erro são distinguíveis.
- [ ] O workflow falha fechado.
- [ ] Os exports não são cópias integrais dos workflows privados.

> Nota 28/12/2026 (aprovado por Vinícius Fernandes Maciel): nove workflows reais passaram a ser publicados como exports sanitizados (quatro + cinco, credenciais, URLs privadas, e-mails, telefones e dados reais removidos ou substituídos por placeholders, lógica preservada; os cinco últimos passaram por duas rodadas de higienização com validação de sintaxe JS). A regra passa a proibir exports operacionais completos sem sanitização, não exports sanitizados verificados.
- [ ] A documentação distingue demo e operação real.
- [ ] O JSON importa corretamente em uma instância de teste do n8n.

---

## 5. Código-fonte

- [ ] O código em `src/` é genérico e demonstrativo.
- [ ] Nenhuma regra proprietária foi copiada integralmente.
- [ ] Não há dependência desnecessária.
- [ ] Não há chamada externa em testes.
- [ ] Não há leitura de arquivo privado.
- [ ] Não há caminho absoluto do computador.
- [ ] Erros são tratados.
- [ ] Entradas são validadas.
- [ ] Enums inesperados são bloqueados.
- [ ] `null` não apaga valor válido silenciosamente.
- [ ] Identidades são preservadas.
- [ ] Idempotência é demonstrada.
- [ ] Locks são demonstrados sem prometer garantia transacional real.

---

## 6. Schemas e contratos

- [ ] Todos os schemas são JSON válido.
- [ ] Todos os schemas seguem Draft 2020-12.
- [ ] Campos obrigatórios estão corretos.
- [ ] Enums estão coerentes com o código.
- [ ] Patterns aceitam as fixtures válidas.
- [ ] Patterns rejeitam identidades fora do padrão demo.
- [ ] `additionalProperties` foi decidido conscientemente.
- [ ] Contratos de revisão exigem motivo.
- [ ] Contratos de bloqueio exigem motivo quando aplicável.
- [ ] Datas usam ISO-8601.
- [ ] Identidades de evento, lead e execução não são confundidas.

---

## 7. Testes

- [ ] `npm install` foi executado.
- [ ] `package-lock.json` foi criado.
- [ ] `npm test` passou.
- [ ] Teste de evento válido passou.
- [ ] Teste de duplicidade passou.
- [ ] Teste de privacidade passou.
- [ ] Teste de saída LLM inválida passou.
- [ ] Teste de revisão humana passou.
- [ ] Teste de pipeline passou.
- [ ] Teste comercial passou.
- [ ] Teste de reativação passou.
- [ ] Teste de snapshot passou.
- [ ] Teste de lock passou.
- [ ] Nenhum teste acessa internet.
- [ ] Nenhum teste exige secret.
- [ ] Nenhum teste escreve em serviço externo.

---

## 8. Documentação

- [ ] `docs/README.md` possui links válidos.
- [ ] `recruiter-overview.md` não exagera o estado do projeto.
- [ ] `architecture.md` corresponde ao diagrama.
- [ ] `workflow-responsibilities.md` separa responsabilidades.
- [ ] `event-lifecycle.md` corresponde ao código.
- [ ] `data-contracts.md` corresponde aos schemas.
- [ ] `data-lineage.md` corresponde ao modelo lógico.
- [ ] `database-inventory.md` declara que o modelo é reduzido.
- [ ] `idempotency-strategy.md` corresponde aos testes.
- [ ] `concurrency-and-locks.md` declara limitações.
- [ ] `llm-safety.md` deixa claro que a API é simulada.
- [ ] `privacy-and-lgpd.md` não promete conformidade jurídica completa.
- [ ] `human-review.md` mantém decisão humana.
- [ ] `testing-strategy.md` corresponde à cobertura real.
- [ ] `current-limitations.md` está atualizado.
- [ ] `production-roadmap.md` separa futuro de implementado.

---

## 9. Git e histórico

Executar antes do primeiro commit:

```powershell
git status --short
git ls-files
git diff --check
```

Depois do `git add .`:

```powershell
git diff --cached --check
git diff --cached --stat
git diff --cached
```

Checklist:

- [ ] A lista de arquivos indexados foi revisada.
- [ ] Nenhum arquivo ignorado foi forçado com `git add -f`.
- [ ] Não há pasta `.git` copiada de outro projeto.
- [ ] O repositório remoto é novo e específico para o case.
- [ ] O projeto privado não é o remote deste case.
- [ ] O primeiro commit não contém segredo.
- [ ] O histórico anterior não contém segredo.
- [ ] O nome da branch foi revisado.
- [ ] A visibilidade pública só será ativada após auditoria.

---

## 10. CI do GitHub

- [ ] `.github/workflows/ci.yml` existe.
- [ ] A CI usa versão suportada do Node.
- [ ] A CI executa `npm ci`.
- [ ] A CI executa `npm test`.
- [ ] A CI não usa secrets.
- [ ] A CI não chama n8n externo.
- [ ] A CI não chama NocoDB.
- [ ] A CI não chama Sheets.
- [ ] A CI não chama LLM real.
- [ ] A CI não publica ou faz deploy.
- [ ] O badge só será adicionado após a primeira execução aprovada.

---

## 11. Honestidade técnica

- [ ] O README não afirma produção autônoma completa.
- [ ] O README não afirma RAG.
- [ ] O README não afirma banco vetorial.
- [ ] O README não afirma agentes autônomos.
- [ ] O README não afirma multiagente.
- [ ] O README não afirma WhatsApp automático.
- [ ] O README não afirma integração oficial Meta.
- [ ] O README não afirma clientes ativos.
- [ ] O README não afirma resultados financeiros.
- [ ] O README distingue validação isolada, dry-run e execução controlada.
- [ ] Limitações estão visíveis.
- [ ] Funcionalidades planejadas não são apresentadas como prontas.

---

## 12. Busca final

Executar:

```powershell
git grep -nEi "api[_-]?key|token|secret|password|authorization|bearer|webhook"
```

```powershell
git grep -nEi "cpf|cnpj|telefone|phone|email|whatsapp|saúde|diagnóstico"
```

```powershell
git grep -nEi "nocodb|spreadsheetId|credential|host|vps|localhost:[0-9]+"
```

Para cada resultado:

- [ ] Foi revisado.
- [ ] É apenas documentação segura ou exemplo fictício.
- [ ] Não contém valor real.
- [ ] Foi removido quando desnecessário.

---

## 13. Aprovação final

### Critérios obrigatórios

- [ ] Testes aprovados.
- [ ] CI configurada.
- [ ] Nenhum dado real.
- [ ] Nenhuma credencial.
- [ ] Nenhuma URL privada.
- [ ] Nenhum export operacional completo.

> Nota 28/12/2026: ver nota da seção 4 — exports sanitizados verificados dos nove workflows reais foram aprovados para publicação; segue proibida a publicação de exports operacionais completos sem sanitização.
- [ ] Documentação coerente.
- [ ] Workflows demo revisados.
- [ ] Relatório de sanitização atualizado.
- [ ] Diff final revisado.

### Decisão

```text
[ ] BLOQUEADO
[ ] APROVADO PARA REPOSITÓRIO PRIVADO
[ ] APROVADO PARA GITHUB PÚBLICO
```

Responsável pela revisão:

```text
Vinícius Fernandes Maciel
```

Data:

```text
AAAA-MM-DD
```

Observações finais:

```text
Preencher antes da publicação.
```
