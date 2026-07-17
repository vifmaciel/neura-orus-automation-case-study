import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { buildEventKey } from '../src/build-event-key.js';
import { buildCommercialKey } from '../src/build-commercial-key.js';
import { decideAnalysisRoute } from '../src/decide-analysis-route.js';

function loadFixture(name) {
  return JSON.parse(
    readFileSync(new URL(`../fixtures/${name}`, import.meta.url), 'utf8')
  );
}

test('preserva event_key pública válida recebida', () => {
  const key = buildEventKey({
    external_id: 'lead_demo_001',
    event_key: 'raw:demo_existing_001'
  });

  assert.equal(key, 'raw:demo_existing_001');
});

test('event_key não depende de run_id', () => {
  const base = {
    external_id: 'lead_demo_idempotency_001',
    source_type: 'workflow_demo',
    source_reference: 'source_001',
    raw_text_sanitized: 'Mesmo evento sintético.'
  };

  const first = buildEventKey({
    ...base,
    run_id: 'run_demo_001'
  });

  const second = buildEventKey({
    ...base,
    run_id: 'run_demo_999'
  });

  assert.equal(first, second);
});

test('evento já processado segue para rota de idempotência sem persistência', () => {
  const fixture = loadFixture('duplicate-event.json');

  const result = decideAnalysisRoute(
    fixture.input,
    fixture.context
  );

  assert.equal(result.status, 'ignored');
  assert.equal(result.route, 'idempotency');
  assert.equal(result.reason, 'event_already_processed');
  assert.equal(result.should_call_llm, false);
  assert.equal(result.should_persist, false);
});

test('chave comercial é determinística e versionada', () => {
  const first = buildCommercialKey('lead_demo_009');
  const second = buildCommercialKey('lead_demo_009', 'v1');

  assert.equal(first, 'lead_demo_009|commercial|v1');
  assert.equal(first, second);
});

test('chaves inválidas falham de forma explícita', () => {
  assert.throws(
    () => buildEventKey({ source_type: 'workflow_demo' }),
    /external_id is required/
  );

  assert.throws(
    () => buildCommercialKey('cliente_real_123'),
    /invalid external_id/
  );

  assert.throws(
    () => buildCommercialKey('lead_demo_001', 'latest'),
    /invalid commercial key version/
  );
});
