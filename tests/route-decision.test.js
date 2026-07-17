import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { decideAnalysisRoute } from '../src/decide-analysis-route.js';

function loadFixture(name) {
  return JSON.parse(
    readFileSync(new URL(`../fixtures/${name}`, import.meta.url), 'utf8')
  );
}

test('sinal genérico objetivo segue pela rota determinística', () => {
  const fixture = loadFixture('valid-raw-event.json');
  const result = decideAnalysisRoute(fixture.input, fixture.context);

  assert.equal(result.status, 'approved');
  assert.equal(result.route, 'deterministic');
  assert.equal(result.should_call_llm, false);
  assert.equal(result.should_persist, true);
});

test('evento marcado para revisão não chama LLM nem persiste', () => {
  const fixture = loadFixture('ambiguous-event.json');
  const result = decideAnalysisRoute(fixture.input, fixture.context);

  assert.equal(result.status, 'review_required');
  assert.equal(result.route, 'human_review');
  assert.equal(result.requires_human_review, true);
  assert.equal(result.should_call_llm, false);
  assert.equal(result.should_persist, false);
});

test('evento genérico sem regra suficiente usa LLM quando disponível', () => {
  const event = {
    external_id: 'lead_demo_llm_route_001',
    event_key: 'raw:demo_llm_route_001',
    source_type: 'workflow_demo',
    source_reference: 'source_demo_llm_route_001',
    raw_text_sanitized: 'Conteúdo sintético neutro para interpretação.',
    processing_status: 'pending',
    requires_review: false,
    processed_at: null,
    created_at: '2026-07-17T12:00:00.000Z'
  };

  const result = decideAnalysisRoute(event, {
    existing_event_keys: [],
    llm_available: true,
    allow_sensitive_data_to_llm: false
  });

  assert.equal(result.status, 'pending_llm');
  assert.equal(result.route, 'llm');
  assert.equal(result.should_call_llm, true);
  assert.equal(result.should_persist, false);
});

test('sem regra e sem LLM, encaminha para revisão humana', () => {
  const event = {
    external_id: 'lead_demo_no_llm_001',
    event_key: 'raw:demo_no_llm_001',
    source_type: 'workflow_demo',
    source_reference: 'source_demo_no_llm_001',
    raw_text_sanitized: 'Conteúdo sintético neutro.',
    processing_status: 'pending',
    requires_review: false,
    processed_at: null,
    created_at: '2026-07-17T12:00:00.000Z'
  };

  const result = decideAnalysisRoute(event, {
    existing_event_keys: [],
    llm_available: false
  });

  assert.equal(result.status, 'review_required');
  assert.equal(result.route, 'human_review');
  assert.equal(
    result.reason,
    'llm_unavailable_and_generic_rule_insufficient'
  );
});

test('contrato inválido falha fechado', () => {
  const result = decideAnalysisRoute({
    external_id: 'id_fora_do_padrao',
    event_key: 'evento_invalido'
  });

  assert.equal(result.status, 'blocked');
  assert.equal(result.route, 'contract_validation');
  assert.equal(result.should_persist, false);
  assert.ok(result.errors.length > 0);
});
