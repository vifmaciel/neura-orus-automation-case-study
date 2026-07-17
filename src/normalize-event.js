import { buildEventKey } from './build-event-key.js';

const VALID_STATUSES = new Set([
  'pending',
  'processing',
  'processed',
  'review_required',
  'blocked',
  'ignored',
  'error'
]);

/**
 * Converte valores vazios e marcadores inválidos em null.
 *
 * @param {unknown} value
 * @returns {string|null}
 */
function normalizeText(value) {
  if (value === null || value === undefined) {
    return null;
  }

  const normalized = String(value).replace(/\s+/g, ' ').trim();

  if (!normalized) {
    return null;
  }

  if (['null', 'undefined', 'nan', 'none'].includes(normalized.toLowerCase())) {
    return null;
  }

  return normalized;
}

/**
 * Normaliza um booleano sem aceitar conversões ambíguas.
 *
 * @param {unknown} value
 * @param {boolean} fallback
 * @returns {boolean}
 */
function normalizeBoolean(value, fallback = false) {
  if (typeof value === 'boolean') {
    return value;
  }

  if (value === 1 || value === '1' || value === 'true') {
    return true;
  }

  if (value === 0 || value === '0' || value === 'false') {
    return false;
  }

  return fallback;
}

/**
 * Normaliza data ISO.
 *
 * @param {unknown} value
 * @param {string|null} fallback
 * @returns {string|null}
 */
function normalizeDateTime(value, fallback = null) {
  const text = normalizeText(value);

  if (!text) {
    return fallback;
  }

  const date = new Date(text);

  if (Number.isNaN(date.getTime())) {
    return fallback;
  }

  return date.toISOString();
}

/**
 * Normaliza um evento RAW demonstrativo sem alterar uma identidade válida.
 *
 * @param {object} input
 * @param {object} [options]
 * @param {string} [options.now]
 * @returns {object}
 */
export function normalizeEvent(input = {}, options = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new TypeError('input must be an object');
  }

  const externalIdRaw = normalizeText(input.external_id);

  if (!externalIdRaw) {
    throw new TypeError('external_id is required');
  }

  const externalId = externalIdRaw.startsWith('lead_demo_')
    ? externalIdRaw
    : `lead_demo_${externalIdRaw.replace(/[^A-Za-z0-9_-]+/g, '_')}`;

  const sourceType = normalizeText(input.source_type) ?? 'workflow_demo';
  const sourceReference = normalizeText(input.source_reference);
  const rawTextOriginal = normalizeText(input.raw_text_original);
  const rawTextSanitized = normalizeText(input.raw_text_sanitized);
  const requestedStatus = normalizeText(input.processing_status) ?? 'pending';
  const processingStatus = VALID_STATUSES.has(requestedStatus)
    ? requestedStatus
    : 'pending';

  const createdAtFallback = options.now
    ? new Date(options.now).toISOString()
    : new Date().toISOString();

  const normalized = {
    external_id: externalId,
    event_key: null,
    source_type: sourceType,
    source_reference: sourceReference,
    raw_text_original: rawTextOriginal,
    raw_text_sanitized: rawTextSanitized,
    processing_status: processingStatus,
    requires_review: normalizeBoolean(input.requires_review, false),
    processed_at: normalizeDateTime(input.processed_at, null),
    created_at: normalizeDateTime(input.created_at, createdAtFallback)
  };

  normalized.event_key = buildEventKey({
    ...normalized,
    event_key: normalizeText(input.event_key)
  });

  return normalized;
}

export {
  normalizeBoolean,
  normalizeDateTime,
  normalizeText,
  VALID_STATUSES
};
