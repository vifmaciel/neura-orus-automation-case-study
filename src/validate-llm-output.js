const ROUTES = new Set([
  'deterministic',
  'llm',
  'human_review',
  'privacy_gate',
  'contract_validation',
  'idempotency',
  'llm_output_validation',
  'technical_error'
]);

const ANALYSIS_STATUSES = new Set([
  'approved',
  'review_required',
  'blocked',
  'ignored',
  'error'
]);

/**
 * Valida uma saída simulada de LLM em relação ao evento original.
 *
 * @param {unknown} output
 * @param {object} originalEvent
 * @returns {{ok: boolean, errors: string[], normalizedOutput: object|null}}
 */
export function validateLlmOutput(output, originalEvent) {
  const errors = [];

  if (!output || typeof output !== 'object' || Array.isArray(output)) {
    return {
      ok: false,
      errors: ['llm_output_must_be_object'],
      normalizedOutput: null
    };
  }

  if (!originalEvent || typeof originalEvent !== 'object') {
    throw new TypeError('originalEvent must be an object');
  }

  if (output.external_id !== originalEvent.external_id) {
    errors.push('identity_mismatch');
  }

  if (output.event_key !== originalEvent.event_key) {
    errors.push('event_key_mismatch');
  }

  if (!ROUTES.has(output.route)) {
    errors.push('invalid_route_enum');
  }

  if (
    typeof output.analysis_status !== 'string' ||
    !ANALYSIS_STATUSES.has(output.analysis_status)
  ) {
    errors.push('invalid_analysis_status_type');
  }

  if (typeof output.llm_used !== 'boolean') {
    errors.push('invalid_llm_used_type');
  }

  if (typeof output.requires_human_review !== 'boolean') {
    errors.push('invalid_requires_human_review_type');
  }

  if (
    output.summary !== null &&
    output.summary !== undefined &&
    typeof output.summary !== 'string'
  ) {
    errors.push('invalid_summary_type');
  }

  if (
    output.structured_output !== null &&
    (
      typeof output.structured_output !== 'object' ||
      Array.isArray(output.structured_output)
    )
  ) {
    errors.push('invalid_structured_output_type');
  }

  if (
    output.analysis_status === 'review_required' &&
    output.requires_human_review !== true
  ) {
    errors.push('review_status_requires_human_review');
  }

  if (
    output.analysis_status === 'review_required' &&
    !String(output.review_reason ?? '').trim()
  ) {
    errors.push('review_status_requires_reason');
  }

  if (
    output.analysis_status === 'blocked' &&
    !String(output.block_reason ?? '').trim()
  ) {
    errors.push('blocked_status_requires_reason');
  }

  return {
    ok: errors.length === 0,
    errors,
    normalizedOutput: errors.length === 0
      ? {
          ...output,
          summary: output.summary ?? null,
          structured_output: output.structured_output ?? null,
          review_reason: output.review_reason ?? null,
          block_reason: output.block_reason ?? null
        }
      : null
  };
}

export { ROUTES, ANALYSIS_STATUSES };
