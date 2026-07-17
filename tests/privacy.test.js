import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { sanitizeForLlm } from '../src/sanitize-for-llm.js';
import { decideAnalysisRoute } from '../src/decide-analysis-route.js';

function loadFixture(name) {
  return JSON.parse(
    readFileSync(new URL(`../fixtures/${name}`, import.meta.url), 'utf8')
  );
}

test('remove padrões pessoais sintéticos antes de LLM', () => {
  const fixture = loadFixture('sensitive-data-event.json');
  const result = sanitizeForLlm(fixture.input.raw_text_original);

  assert.equal(result.containsSensitiveData, true);
  assert.equal(result.safeForLlm, true);

  assert.doesNotMatch(result.sanitizedText, /Pessoa Demonstração/);
  assert.doesNotMatch(result.sanitizedText, /pessoa\.demo@example\.invalid/i);
  assert.doesNotMatch(result.sanitizedText, /000\.000\.000-00/);
  assert.doesNotMatch(result.sanitizedText, /90000-0000/);

  assert.match(result.sanitizedText, /\[NOME_REMOVIDO\]/);
  assert.match(result.sanitizedText, /\[EMAIL_REMOVIDO\]/);
  assert.match(result.sanitizedText, /\[DOCUMENTO_REMOVIDO\]/);
  assert.match(result.sanitizedText, /\[TELEFONE_REMOVIDO\]/);

  const types = result.redactions.map((item) => item.type);
  assert.ok(types.includes('NAME_LABEL'));
  assert.ok(types.includes('EMAIL'));
  assert.ok(types.includes('CPF'));
  assert.ok(types.includes('PHONE'));
});

test('privacy gate impede chamada de LLM quando dado ainda exige sanitização', () => {
  const fixture = loadFixture('sensitive-data-event.json');

  const result = decideAnalysisRoute(
    fixture.input,
    fixture.context
  );

  assert.equal(result.status, 'blocked');
  assert.equal(result.route, 'privacy_gate');
  assert.equal(result.requires_human_review, true);
  assert.equal(result.should_call_llm, false);
  assert.equal(result.should_persist, false);
  assert.equal(result.sanitization.containsSensitiveData, true);
});

test('texto público limpo permanece disponível para análise', () => {
  const result = sanitizeForLlm(
    'Evento demonstrativo sem contato, documento ou URL.'
  );

  assert.equal(result.containsSensitiveData, false);
  assert.equal(result.safeForLlm, true);
  assert.deepEqual(result.redactions, []);
});

test('sanitização rejeita entrada não textual', () => {
  assert.throws(
    () => sanitizeForLlm({ text: 'inválido' }),
    /text must be a string/
  );
});
