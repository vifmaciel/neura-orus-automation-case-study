const RAW_EVENT_STATUSES = new Set([
  'pending',
  'processing',
  'processed',
  'review_required',
  'blocked',
  'ignored',
  'error'
]);

const SOURCE_TYPES = new Set([
  'spreadsheet_demo',
  'manual_note_demo',
  'api_demo',
  'workflow_demo'
]);

/**
 * @param {unknown} value
 * @returns {boolean}
 */
function isIsoDateTime(value) {
  if (typeof value !== 'string' || value.trim() === '') {
    return false;
  }

  return !Number.isNaN(new Date(value).getTime());
}

/**
 * Valida o contrato mínimo de um evento RAW público.
 *
 * @param {unknown} input
 * @returns {{ok: boolean, errors: string[], warnings: string[]}}
 */
export function validateInputContract(input) {
  const errors = [];
  const warnings = [];

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {
      ok: false,
      errors: ['input_must_be_object'],
      warnings
    };
  }

  if (
    typeof input.external_id !== 'string' ||
    !/^lead_demo_[A-Za-z0-9_-]+$/.test(input.external_id)
  ) {
    errors.push('invalid_external_id');
  }

  if (
    typeof input.event_key !== 'string' ||
    !/^raw:demo_[A-Za-z0-9_-]+$/.test(input.event_key)
  ) {
    errors.push('invalid_event_key');
  }

  if (!SOURCE_TYPES.has(input.source_type)) {
    errors.push('invalid_source_type');
  }

  if (!RAW_EVENT_STATUSES.has(input.processing_status)) {
    errors.push('invalid_processing_status');
  }

  if (typeof input.requires_review !== 'boolean') {
    errors.push('invalid_requires_review_type');
  }

  if (!isIsoDateTime(input.created_at)) {
    errors.push('invalid_created_at');
  }

  if (
    input.processed_at !== null &&
    input.processed_at !== undefined &&
    !isIsoDateTime(input.processed_at)
  ) {
    errors.push('invalid_processed_at');
  }

  if (
    input.raw_text_original !== null &&
    input.raw_text_original !== undefined &&
    typeof input.raw_text_original !== 'string'
  ) {
    errors.push('invalid_raw_text_original_type');
  }

  if (
    input.raw_text_sanitized !== null &&
    input.raw_text_sanitized !== undefined &&
    typeof input.raw_text_sanitized !== 'string'
  ) {
    errors.push('invalid_raw_text_sanitized_type');
  }

  if (!input.source_reference) {
    warnings.push('missing_source_reference');
  }

  if (!input.raw_text_sanitized && !input.raw_text_original) {
    warnings.push('missing_event_text');
  }

  if (
    input.processing_status === 'processed' &&
    !input.processed_at
  ) {
    errors.push('processed_status_requires_processed_at');
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings
  };
}
