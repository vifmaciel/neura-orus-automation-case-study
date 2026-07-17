import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { buildCommercialKey } from '../src/build-commercial-key.js';

function loadFixture(name) {
  return JSON.parse(
    readFileSync(new URL(`../fixtures/${name}`, import.meta.url), 'utf8')
  );
}

test('chave construída corresponde ao registro comercial candidato', () => {
  const fixture = loadFixture('commercial-existing.json');
  const key = buildCommercialKey(fixture.input.external_id);

  assert.equal(key, fixture.candidate_record.commercial_key);
  assert.equal(key, 'lead_demo_009|commercial|v1');
});

test('registro existente é detectável pela chave determinística', () => {
  const fixture = loadFixture('commercial-existing.json');
  const key = buildCommercialKey(fixture.input.external_id);

  const matches = fixture.context.existing_records.filter(
    (record) => record.commercial_key === key
  );

  assert.equal(matches.length, 1);
  assert.equal(fixture.expected.status, 'ignored_existing');
  assert.equal(fixture.expected.should_create, false);
});

test('leads diferentes produzem chaves comerciais diferentes', () => {
  const first = buildCommercialKey('lead_demo_commercial_001');
  const second = buildCommercialKey('lead_demo_commercial_002');

  assert.notEqual(first, second);
});

test('versão faz parte da identidade comercial', () => {
  const v1 = buildCommercialKey('lead_demo_commercial_003', 'v1');
  const v2 = buildCommercialKey('lead_demo_commercial_003', 'v2');

  assert.equal(v1, 'lead_demo_commercial_003|commercial|v1');
  assert.equal(v2, 'lead_demo_commercial_003|commercial|v2');
  assert.notEqual(v1, v2);
});
