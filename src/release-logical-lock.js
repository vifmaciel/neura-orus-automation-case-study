/**
 * Libera um lock lógico apenas quando o run_id é o proprietário.
 *
 * @param {object|null} currentLock
 * @param {object} request
 * @param {string} request.run_id
 * @param {string} [request.reason='workflow_success']
 * @param {string} [request.now]
 * @returns {object}
 */
export function releaseLogicalLock(currentLock, request = {}) {
  if (!currentLock || typeof currentLock !== 'object') {
    return {
      released: false,
      reason: 'lock_not_found',
      lock: null
    };
  }

  const runId = String(request.run_id ?? '').trim();
  const allowedReasons = new Set([
    'workflow_success',
    'workflow_failure',
    'expired_recovery',
    'manual_recovery'
  ]);

  if (!/^run_demo_[A-Za-z0-9_-]+$/.test(runId)) {
    throw new TypeError('invalid run_id');
  }

  if (currentLock.run_id !== runId) {
    return {
      released: false,
      reason: 'lock_owned_by_another_run',
      lock: currentLock
    };
  }

  if (currentLock.lock_status === 'released') {
    return {
      released: true,
      reason: 'lock_already_released',
      lock: currentLock
    };
  }

  const releaseReason = String(
    request.reason ?? 'workflow_success'
  ).trim();

  if (!allowedReasons.has(releaseReason)) {
    throw new TypeError('invalid release reason');
  }

  const releasedAt = request.now
    ? new Date(request.now)
    : new Date();

  if (Number.isNaN(releasedAt.getTime())) {
    throw new TypeError('invalid release date');
  }

  return {
    released: true,
    reason: 'lock_released',
    lock: {
      ...currentLock,
      lock_status: 'released',
      released_at: releasedAt.toISOString(),
      release_reason: releaseReason
    }
  };
}
