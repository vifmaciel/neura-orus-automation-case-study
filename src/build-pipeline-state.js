const STAGE_BY_RESULT = {
  approved: 'commercial',
  distributed: 'finalization',
  review_required: 'analysis',
  blocked: 'analysis',
  ignored: 'closed',
  error: 'analysis'
};

/**
 * Monta um estado reduzido de pipeline.
 *
 * @param {object} input
 * @param {string} input.external_id
 * @param {string} input.result_status
 * @param {string} input.run_id
 * @param {string} [input.reason]
 * @param {string} [input.now]
 * @returns {object}
 */
export function buildPipelineState(input = {}) {
  const externalId = String(input.external_id ?? '').trim();
  const resultStatus = String(input.result_status ?? '').trim();
  const runId = String(input.run_id ?? '').trim();

  if (!/^lead_demo_[A-Za-z0-9_-]+$/.test(externalId)) {
    throw new TypeError('invalid external_id');
  }

  if (!/^run_demo_[A-Za-z0-9_-]+$/.test(runId)) {
    throw new TypeError('invalid run_id');
  }

  if (!Object.hasOwn(STAGE_BY_RESULT, resultStatus)) {
    throw new TypeError('unsupported result_status');
  }

  const currentStage = STAGE_BY_RESULT[resultStatus];
  const now = input.now
    ? new Date(input.now).toISOString()
    : new Date().toISOString();

  const pipelineStatus = {
    approved: 'active',
    distributed: 'active',
    review_required: 'review_required',
    blocked: 'blocked',
    ignored: 'finalized',
    error: 'error'
  }[resultStatus];

  const commercialStatus = {
    approved: 'ready',
    distributed: 'waiting',
    review_required: 'review_required',
    blocked: 'blocked',
    ignored: 'ignored_existing',
    error: 'blocked'
  }[resultStatus];

  return {
    pipeline_key: `pipeline:${externalId}`,
    external_id: externalId,
    current_stage: currentStage,
    pipeline_status: pipelineStatus,
    commercial_status: commercialStatus,
    analysis_status: resultStatus,
    status_reason: input.reason ? String(input.reason) : null,
    last_error: resultStatus === 'error'
      ? String(input.reason ?? 'unknown_error')
      : null,
    import_run_id: null,
    analysis_run_id: runId,
    commercial_run_id: null,
    updated_at: now
  };
}

export { STAGE_BY_RESULT };
