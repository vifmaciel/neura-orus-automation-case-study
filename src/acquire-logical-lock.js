/**
 * @param {unknown} value
 * @returns {Date}
 */
function toValidDate(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new TypeError('invalid date');
  }

  return date;
}

/**
 * Tenta adquirir um lock lógico em memória.
 *
 * Este helper demonstra a regra. Ele não oferece garantia transacional de banco.
 *
 * @param {object|null} currentLock
 * @param {object} request
 * @param {string} request.lock_key
 * @param {string} request.workflow_name
 * @param {string} request.run_id
 * @param {string} request.now
 * @param {number} [request.ttl_minutes=30]
 * @returns {object}
 */
export function acquireLogicalLock(currentLock, request = {}) {
  const lockKey = String(request.lock_key ?? '').trim();
  const workflowName = String(request.workflow_name ?? '').trim();
  const runId = String(request.run_id ?? '').trim();
  const now = toValidDate(request.now ?? new Date().toISOString());
  const ttlMinutes = Number.isFinite(request.ttl_minutes)
    ? request.ttl_minutes
    : 30;

  if (!lockKey || !workflowName) {
    throw new TypeError('lock_key and workflow_name are required');
  }

  if (!/^run_demo_[A-Za-z0-9_-]+$/.test(runId)) {
    throw new TypeError('invalid run_id');
  }

  if (ttlMinutes <= 0 || ttlMinutes > 1440) {
    throw new RangeError('ttl_minutes must be between 1 and 1440');
  }

  if (currentLock && currentLock.lock_key !== lockKey) {
    throw new TypeError('currentLock belongs to another lock_key');
  }

  if (currentLock) {
    const expiresAt = toValidDate(currentLock.expires_at);
    const isActive =
      currentLock.lock_status === 'acquired' &&
      expiresAt.getTime() > now.getTime();

    if (isActive && currentLock.run_id !== runId) {
      return {
        acquired: false,
        reason: 'active_lock_exists',
        lock: {
          ...currentLock,
          lock_status: 'blocked'
        }
      };
    }

    if (isActive && currentLock.run_id === runId) {
      return {
        acquired: true,
        reason: 'lock_already_owned',
        lock: currentLock
      };
    }
  }

  const expiresAt = new Date(
    now.getTime() + ttlMinutes * 60 * 1000
  );

  return {
    acquired: true,
    reason: currentLock ? 'expired_lock_recovered' : 'lock_acquired',
    lock: {
      lock_key: lockKey,
      workflow_name: workflowName,
      run_id: runId,
      lock_status: 'acquired',
      acquired_at: now.toISOString(),
      expires_at: expiresAt.toISOString(),
      released_at: null,
      release_reason: null
    }
  };
}

export { toValidDate };
