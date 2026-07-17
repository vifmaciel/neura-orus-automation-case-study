import test from 'node:test';
import assert from 'node:assert/strict';

import { compareSnapshots } from '../src/compare-snapshots.js';
import { classifyTestFailure } from '../src/classify-test-failure.js';

test('snapshots idênticos não produzem alterações', () => {
  const before = {
    status: 'pending',
    people: [{ age: 34 }]
  };

  const result = compareSnapshots(before, structuredClone(before));

  assert.equal(result.equal, true);
  assert.equal(result.summary.total, 0);
  assert.deepEqual(result.changes, []);
});

test('detecta campos adicionados, removidos e alterados', () => {
  const before = {
    status: 'pending',
    keep: 'value',
    removed: true,
    people: [{ age: 34 }]
  };

  const after = {
    status: 'approved',
    keep: 'value',
    added: true,
    people: [{ age: 35 }]
  };

  const result = compareSnapshots(before, after);

  assert.equal(result.equal, false);
  assert.equal(result.summary.added, 1);
  assert.equal(result.summary.removed, 1);
  assert.equal(result.summary.changed, 2);
  assert.equal(result.summary.total, 4);

  const paths = result.changes.map((change) => change.path);
  assert.ok(paths.includes('$.added'));
  assert.ok(paths.includes('$.removed'));
  assert.ok(paths.includes('$.status'));
  assert.ok(paths.includes('$.people[0].age'));
});

test('expõe degradação quando valor válido vira null', () => {
  const result = compareSnapshots(
    { objective: 'Cotação demonstrativa' },
    { objective: null }
  );

  assert.equal(result.equal, false);
  assert.deepEqual(result.changes[0], {
    type: 'changed',
    path: '$.objective',
    before: 'Cotação demonstrativa',
    after: null
  });
});

test('classifica falhas comuns do Test Runner', () => {
  const duplication = classifyTestFailure(
    new Error('duplicate commercial record')
  );
  const privacy = classifyTestFailure(
    new Error('sensitive email detected')
  );
  const lock = classifyTestFailure(
    new Error('active lock conflict')
  );
  const unknown = classifyTestFailure(
    new Error('something unexpected')
  );

  assert.equal(duplication.category, 'duplication');
  assert.equal(privacy.category, 'privacy');
  assert.equal(lock.category, 'lock');
  assert.equal(lock.retryable, true);
  assert.equal(unknown.category, 'unknown');
});
