import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import {
  normalizeEvent,
  normalizeText,
  normalizeBoolean
} from '../src/normalize-event.js';
import { validateInputContract } from '../src/validate-input-contract.js';

function loadFixture(name) {
  return JSON.parse(
    readFileSync(new URL(`../fixtures/${name}`, import.meta.url), 'utf8')
  );
}

test('normaliza evento válido preservando identidades públicas', () => {
  const fixture = loadFixture('valid-raw-event.json');

  const normalized = normalizeEvent(fixture.input, {
    now: '2026-07-17T12:00:00.000Z'
  });

  assert.equal(normalized.external_id, fixture.input.external_id);
  assert.equal(normalized.event_key, fixture.input.event_key);
  assert.equal(normalized.processing_status, 'pending');
  assert.equal(normalized.requires_review, false);
  assert.equal(normalized.processed_at, null);
  assert.equal(
    normalized.raw_text_sanitized,
    fixture.input.raw_text_sanitized
  );

  const validation = validateInputContract(normalized);
  assert.equal(validation.ok, true);
  assert.deepEqual(validation.errors, []);
});

test('gera a mesma event_key para a mesma entrada sem chave prévia', () => {
  const input = {
    external_id: 'lead_demo_derived_001',
    source_type: 'workflow_demo',
    source_reference: 'source_demo_001',
    raw_text_sanitized: 'Evento sintético estável.',
    processing_status: 'pending',
    requires_review: false,
    created_at: '2026-07-17T12:00:00.000Z'
  };

  const first = normalizeEvent(input);
  const second = normalizeEvent(input);

  assert.match(first.event_key, /^raw:demo_[a-f0-9]{12}$/);
  assert.equal(first.event_key, second.event_key);
});

test('normaliza textos e booleanos sem conversões silenciosas perigosas', () => {
  assert.equal(normalizeText('   texto   com   espaços  '), 'texto com espaços');
  assert.equal(normalizeText('undefined'), null);
  assert.equal(normalizeText(''), null);

  assert.equal(normalizeBoolean(true), true);
  assert.equal(normalizeBoolean('true'), true);
  assert.equal(normalizeBoolean('false'), false);
  assert.equal(normalizeBoolean('talvez', false), false);
});

test('bloqueia entrada que não é objeto ou não possui external_id', () => {
  assert.throws(
    () => normalizeEvent(null),
    /input must be an object/
  );

  assert.throws(
    () => normalizeEvent({ source_type: 'workflow_demo' }),
    /external_id is required/
  );
});

test('contrato rejeita status processado sem processed_at', () => {
  const fixture = loadFixture('valid-raw-event.json');
  const invalid = {
    ...fixture.input,
    processing_status: 'processed',
    processed_at: null
  };

  const validation = validateInputContract(invalid);

  assert.equal(validation.ok, false);
  assert.ok(validation.errors.includes('processed_status_requires_processed_at'));
});
