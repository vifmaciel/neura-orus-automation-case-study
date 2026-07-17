const CATEGORY_RULES = [
  {
    category: 'setup',
    patterns: [/setup/i, /fixture/i, /config/i]
  },
  {
    category: 'contract',
    patterns: [/contract/i, /schema/i, /required field/i, /enum/i]
  },
  {
    category: 'identity',
    patterns: [/identity/i, /external_id/i, /event_key mismatch/i]
  },
  {
    category: 'duplication',
    patterns: [/duplicate/i, /duplicidade/i, /already exists/i]
  },
  {
    category: 'privacy',
    patterns: [/privacy/i, /sensitive/i, /cpf/i, /email/i, /phone/i]
  },
  {
    category: 'route',
    patterns: [/wrong route/i, /invalid route/i, /rota/i]
  },
  {
    category: 'llm_output',
    patterns: [/llm/i, /model output/i, /json output/i]
  },
  {
    category: 'data_degradation',
    patterns: [/degradation/i, /lost value/i, /null overwrite/i]
  },
  {
    category: 'persistence',
    patterns: [/persist/i, /database/i, /write/i, /readback/i]
  },
  {
    category: 'lock',
    patterns: [/lock/i, /concurr/i, /ttl/i]
  },
  {
    category: 'timeout',
    patterns: [/timeout/i, /timed out/i]
  }
];

/**
 * Classifica uma falha de teste por código, mensagem e contexto.
 *
 * @param {unknown} error
 * @param {object} [context]
 * @returns {{category: string, reason: string, retryable: boolean}}
 */
export function classifyTestFailure(error, context = {}) {
  const code = String(
    context.code ??
    (error && typeof error === 'object' ? error.code : '') ??
    ''
  );

  const message = String(
    context.message ??
    (error && typeof error === 'object' ? error.message : error) ??
    'unknown failure'
  );

  const haystack = `${code} ${message}`.trim();

  for (const rule of CATEGORY_RULES) {
    if (rule.patterns.some((pattern) => pattern.test(haystack))) {
      return {
        category: rule.category,
        reason: message,
        retryable: ['timeout', 'lock'].includes(rule.category)
      };
    }
  }

  return {
    category: 'unknown',
    reason: message,
    retryable: false
  };
}

export { CATEGORY_RULES };
