import { createHash } from 'node:crypto';

/**
 * Normaliza um valor textual para uso em uma chave técnica.
 * A função não deve ser usada para exibir dados ao usuário.
 *
 * @param {unknown} value
 * @returns {string}
 */
function normalizeKeyPart(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

/**
 * Cria um hash curto e determinístico.
 *
 * @param {string} value
 * @returns {string}
 */
function shortHash(value) {
  return createHash('sha256').update(value).digest('hex').slice(0, 12);
}

/**
 * Constrói uma chave determinística para um evento demonstrativo.
 *
 * Regras:
 * - preserva uma event_key pública válida já existente;
 * - não usa run_id, pois execução não é identidade de negócio;
 * - deriva a chave a partir de origem, referência, external_id e conteúdo;
 * - sempre retorna o prefixo público raw:demo_.
 *
 * @param {object} input
 * @param {unknown} [input.event_key]
 * @param {unknown} [input.external_id]
 * @param {unknown} [input.source_type]
 * @param {unknown} [input.source_reference]
 * @param {unknown} [input.raw_text_sanitized]
 * @returns {string}
 */
export function buildEventKey(input = {}) {
  const existing = String(input.event_key ?? '').trim();

  if (/^raw:demo_[A-Za-z0-9_-]+$/.test(existing)) {
    return existing;
  }

  const externalId = normalizeKeyPart(input.external_id);
  const sourceType = normalizeKeyPart(input.source_type);
  const sourceReference = normalizeKeyPart(input.source_reference);
  const text = String(input.raw_text_sanitized ?? '').trim();

  if (!externalId) {
    throw new TypeError('external_id is required to build an event key');
  }

  const sourceDescriptor = [
    sourceType || 'unknown_source',
    sourceReference || 'no_reference',
    externalId,
    text
  ].join('|');

  return `raw:demo_${shortHash(sourceDescriptor)}`;
}

export { normalizeKeyPart };
