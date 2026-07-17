import { validateInputContract } from './validate-input-contract.js';
import { sanitizeForLlm } from './sanitize-for-llm.js';

const AMBIGUOUS_PATTERNS = [
  /\bambiguous\b/i,
  /\buncertain\b/i,
  /\bconflicting\b/i,
  /\bmanual review\b/i,
  /\bamb[ií]gu/i,
  /\bincert/i,
  /\bconflit/i,
  /\brevis[aã]o manual\b/i
];

const DETERMINISTIC_PATTERNS = [
  /\bstructured signal\b/i,
  /\bconfirmed event\b/i,
  /\bobjective signal\b/i,
  /\bsinal objetivo\b/i,
  /\bevento confirmado\b/i
];

/**
 * Decide uma rota arquitetural demonstrativa.
 *
 * Esta implementação pública usa somente marcadores genéricos.
 * Ela não contém regras comerciais, pesos, scores, limites ou prompts privados.
 *
 * @param {object} event
 * @param {object} [context]
 * @param {string[]} [context.existing_event_keys]
 * @param {boolean} [context.llm_available]
 * @param {boolean} [context.allow_sensitive_data_to_llm]
 * @returns {object}
 */
export function decideAnalysisRoute(event, context = {}) {
  const validation = validateInputContract(event);

  if (!validation.ok) {
    return {
      status: 'blocked',
      route: 'contract_validation',
      reason: 'invalid_input_contract',
      requires_human_review: false,
      should_call_llm: false,
      should_persist: false,
      errors: validation.errors
    };
  }

  const existingKeys = Array.isArray(context.existing_event_keys)
    ? context.existing_event_keys
    : [];

  if (existingKeys.includes(event.event_key)) {
    return {
      status: 'ignored',
      route: 'idempotency',
      reason: 'event_already_processed',
      requires_human_review: false,
      should_call_llm: false,
      should_persist: false
    };
  }

  const sourceText = event.raw_text_sanitized ?? event.raw_text_original ?? '';
  const sanitized = sanitizeForLlm(sourceText);

  if (
    sanitized.containsSensitiveData &&
    context.allow_sensitive_data_to_llm !== true
  ) {
    return {
      status: 'blocked',
      route: 'privacy_gate',
      reason: 'sensitive_data_requires_sanitization',
      requires_human_review: true,
      should_call_llm: false,
      should_persist: false,
      sanitization: sanitized
    };
  }

  if (event.requires_review === true) {
    return {
      status: 'review_required',
      route: 'human_review',
      reason: 'event_marked_for_review',
      requires_human_review: true,
      should_call_llm: false,
      should_persist: false
    };
  }

  if (AMBIGUOUS_PATTERNS.some((pattern) => pattern.test(sanitized.sanitizedText))) {
    return {
      status: 'review_required',
      route: 'human_review',
      reason: 'ambiguous_or_conflicting_information',
      requires_human_review: true,
      should_call_llm: false,
      should_persist: false
    };
  }

  if (DETERMINISTIC_PATTERNS.some((pattern) => pattern.test(sanitized.sanitizedText))) {
    return {
      status: 'approved',
      route: 'deterministic',
      reason: 'generic_objective_signal_is_sufficient',
      requires_human_review: false,
      should_call_llm: false,
      should_persist: true
    };
  }

  if (context.llm_available === true) {
    return {
      status: 'pending_llm',
      route: 'llm',
      reason: 'generic_semantic_interpretation_required',
      requires_human_review: false,
      should_call_llm: true,
      should_persist: false,
      llm_input: sanitized.sanitizedText
    };
  }

  return {
    status: 'review_required',
    route: 'human_review',
    reason: 'llm_unavailable_and_generic_rule_insufficient',
    requires_human_review: true,
    should_call_llm: false,
    should_persist: false
  };
}
