import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { validateLlmOutput } from '../src/validate-llm-output.js';

function loadFixture(name) {
  return JSON.parse(
    readFileSync(new URL(`../fixtures/${name}`, import.meta.url), 'utf8')
  );
}

test('bloqueia saída de LLM com identidade, enums e tipos inválidos', () => {
  const fixture = loadFixture('invalid-llm-output.json');

  const result = validateLlmOutput(
    fixture.llm_output,
    fixture.input_event
  );

  assert.equal(result.ok, false);
  assert.equal(result.normalizedOutput, null);

  const expectedErrors = [
    'identity_mismatch',
    'event_key_mismatch',
    'invalid_route_enum',
    'invalid_analysis_status_type',
    'invalid_llm_used_type',
    'invalid_requires_human_review_type',
    'invalid_structured_output_type'
  ];

  for (const error of expectedErrors) {
    assert.ok(result.errors.includes(error), `erro ausente: ${error}`);
  }
});

test('aceita resultado estruturado válido e preserva identidade', () => {
  const fixture = loadFixture('approved-analysis.json');
  const analysis = fixture.analysis;

  const originalEvent = {
    external_id: analysis.external_id,
    event_key: analysis.event_key
  };

  const result = validateLlmOutput(analysis, originalEvent);

  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, []);
  assert.equal(result.normalizedOutput.external_id, originalEvent.external_id);
  assert.equal(result.normalizedOutput.event_key, originalEvent.event_key);
});

test('revisão humana exige motivo explícito', () => {
  const originalEvent = {
    external_id: 'lead_demo_llm_review_001',
    event_key: 'raw:demo_llm_review_001'
  };

  const output = {
    external_id: originalEvent.external_id,
    event_key: originalEvent.event_key,
    route: 'human_review',
    analysis_status: 'review_required',
    llm_used: true,
    requires_human_review: true,
    summary: 'Exemplo.',
    structured_output: {},
    review_reason: null
  };

  const result = validateLlmOutput(output, originalEvent);

  assert.equal(result.ok, false);
  assert.ok(result.errors.includes('review_status_requires_reason'));
});

test('bloqueio exige motivo explícito', () => {
  const originalEvent = {
    external_id: 'lead_demo_llm_block_001',
    event_key: 'raw:demo_llm_block_001'
  };

  const output = {
    external_id: originalEvent.external_id,
    event_key: originalEvent.event_key,
    route: 'llm_output_validation',
    analysis_status: 'blocked',
    llm_used: true,
    requires_human_review: false,
    summary: 'Exemplo bloqueado.',
    structured_output: null
  };

  const result = validateLlmOutput(output, originalEvent);

  assert.equal(result.ok, false);
  assert.ok(result.errors.includes('blocked_status_requires_reason'));
});
