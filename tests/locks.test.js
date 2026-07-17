import test from 'node:test';
import assert from 'node:assert/strict';

import { acquireLogicalLock } from '../src/acquire-logical-lock.js';
import { releaseLogicalLock } from '../src/release-logical-lock.js';

const baseRequest = {
  lock_key: 'WF_00_RAW_DEMO',
  workflow_name: '01_ORCHESTRATOR_DEMO',
  run_id: 'run_demo_lock_001',
  now: '2026-07-17T12:00:00.000Z',
  ttl_minutes: 30
};

test('adquire lock quando não existe lock ativo', () => {
  const result = acquireLogicalLock(null, baseRequest);

  assert.equal(result.acquired, true);
  assert.equal(result.reason, 'lock_acquired');
  assert.equal(result.lock.lock_status, 'acquired');
  assert.equal(result.lock.run_id, baseRequest.run_id);
  assert.equal(result.lock.expires_at, '2026-07-17T12:30:00.000Z');
});

test('bloqueia execução concorrente quando lock ainda está ativo', () => {
  const current = acquireLogicalLock(null, baseRequest).lock;

  const result = acquireLogicalLock(current, {
    ...baseRequest,
    run_id: 'run_demo_lock_002',
    now: '2026-07-17T12:10:00.000Z'
  });

  assert.equal(result.acquired, false);
  assert.equal(result.reason, 'active_lock_exists');
  assert.equal(result.lock.lock_status, 'blocked');
});

test('mesma execução pode reconhecer o lock que já possui', () => {
  const current = acquireLogicalLock(null, baseRequest).lock;

  const result = acquireLogicalLock(current, {
    ...baseRequest,
    now: '2026-07-17T12:05:00.000Z'
  });

  assert.equal(result.acquired, true);
  assert.equal(result.reason, 'lock_already_owned');
  assert.equal(result.lock, current);
});

test('recupera lock expirado para uma nova execução', () => {
  const expired = acquireLogicalLock(null, {
    ...baseRequest,
    now: '2026-07-17T10:00:00.000Z',
    ttl_minutes: 30
  }).lock;

  const result = acquireLogicalLock(expired, {
    ...baseRequest,
    run_id: 'run_demo_lock_recovery_001',
    now: '2026-07-17T12:00:00.000Z'
  });

  assert.equal(result.acquired, true);
  assert.equal(result.reason, 'expired_lock_recovered');
  assert.equal(result.lock.run_id, 'run_demo_lock_recovery_001');
});

test('somente o proprietário pode liberar o lock', () => {
  const current = acquireLogicalLock(null, baseRequest).lock;

  const denied = releaseLogicalLock(current, {
    run_id: 'run_demo_lock_other_001',
    reason: 'workflow_success',
    now: '2026-07-17T12:15:00.000Z'
  });

  assert.equal(denied.released, false);
  assert.equal(denied.reason, 'lock_owned_by_another_run');

  const released = releaseLogicalLock(current, {
    run_id: baseRequest.run_id,
    reason: 'workflow_success',
    now: '2026-07-17T12:15:00.000Z'
  });

  assert.equal(released.released, true);
  assert.equal(released.reason, 'lock_released');
  assert.equal(released.lock.lock_status, 'released');
  assert.equal(released.lock.released_at, '2026-07-17T12:15:00.000Z');
  assert.equal(released.lock.release_reason, 'workflow_success');
});

test('liberação repetida é idempotente', () => {
  const current = acquireLogicalLock(null, baseRequest).lock;
  const first = releaseLogicalLock(current, {
    run_id: baseRequest.run_id,
    reason: 'workflow_success',
    now: '2026-07-17T12:15:00.000Z'
  });

  const second = releaseLogicalLock(first.lock, {
    run_id: baseRequest.run_id,
    reason: 'workflow_success',
    now: '2026-07-17T12:20:00.000Z'
  });

  assert.equal(second.released, true);
  assert.equal(second.reason, 'lock_already_released');
  assert.equal(second.lock.released_at, first.lock.released_at);
});
