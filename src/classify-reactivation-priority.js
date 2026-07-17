const READINESS_BANDS = new Set(['high', 'medium', 'low']);
const INACTIVITY_BANDS = new Set(['recent', 'stale', 'long_stale']);

/**
 * Classifica uma fila manual usando somente bandas genéricas já calculadas.
 *
 * A edição pública não contém fórmulas, pesos, scores ou limites temporais.
 * Essas decisões pertencem ao sistema privado.
 *
 * @param {object} input
 * @param {'high'|'medium'|'low'} [input.readiness_band]
 * @param {'recent'|'stale'|'long_stale'} [input.inactivity_band]
 * @param {boolean} [input.contact_authorized]
 * @param {boolean} [input.requires_review]
 * @returns {object}
 */
export function classifyReactivationPriority(input = {}) {
  if (input.contact_authorized !== true) {
    return {
      eligible: false,
      potential: 'review',
      priority: 'low',
      suggested_action: 'do_not_contact',
      reason: 'contact_not_authorized'
    };
  }

  if (input.requires_review === true) {
    return {
      eligible: false,
      potential: 'review',
      priority: 'low',
      suggested_action: 'technical_review',
      reason: 'record_requires_review'
    };
  }

  const readiness = String(input.readiness_band ?? '');
  const inactivity = String(input.inactivity_band ?? '');

  if (
    !READINESS_BANDS.has(readiness) ||
    !INACTIVITY_BANDS.has(inactivity)
  ) {
    return {
      eligible: false,
      potential: 'review',
      priority: 'low',
      suggested_action: 'request_more_information',
      reason: 'missing_or_invalid_public_bands'
    };
  }

  if (readiness === 'high' && inactivity !== 'recent') {
    return {
      eligible: true,
      potential: 'high',
      priority: 'high',
      suggested_action: 'manual_contact_review',
      reason: 'generic_high_priority_combination'
    };
  }

  if (readiness === 'medium' && inactivity === 'long_stale') {
    return {
      eligible: true,
      potential: 'medium',
      priority: 'medium',
      suggested_action: 'manual_contact_review',
      reason: 'generic_medium_priority_combination'
    };
  }

  if (readiness === 'low' && inactivity === 'long_stale') {
    return {
      eligible: true,
      potential: 'low',
      priority: 'low',
      suggested_action: 'manual_contact_review',
      reason: 'generic_low_priority_combination'
    };
  }

  return {
    eligible: false,
    potential: 'review',
    priority: 'low',
    suggested_action: 'request_more_information',
    reason: 'public_demo_combination_not_eligible'
  };
}

export { READINESS_BANDS, INACTIVITY_BANDS };
