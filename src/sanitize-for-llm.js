const REDACTION_RULES = [
  {
    type: 'BEARER_TOKEN',
    marker: '[TOKEN_REMOVIDO]',
    regex: /\bBearer\s+[A-Za-z0-9._~+/=-]+\b/gi
  },
  {
    type: 'API_KEY',
    marker: '[CHAVE_REMOVIDA]',
    regex: /\b(api[_-]?key|token|secret|password)\s*[:=]\s*["']?[A-Za-z0-9._~+/=-]{8,}["']?/gi
  },
  {
    type: 'EMAIL',
    marker: '[EMAIL_REMOVIDO]',
    regex: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi
  },
  {
    type: 'URL',
    marker: '[URL_REMOVIDA]',
    regex: /\bhttps?:\/\/[^\s<>"']+/gi
  },
  {
    type: 'CPF',
    marker: '[DOCUMENTO_REMOVIDO]',
    regex: /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g
  },
  {
    type: 'CNPJ',
    marker: '[DOCUMENTO_REMOVIDO]',
    regex: /\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/g
  },
  {
    type: 'PHONE',
    marker: '[TELEFONE_REMOVIDO]',
    regex: /(?<!\d)(?:\+?55[\s.-]?)?(?:\(?\d{2}\)?[\s.-]?)?(?:9?\d{4})[\s.-]?\d{4}(?!\d)/g
  },
  {
    type: 'NAME_LABEL',
    marker: 'Nome: [NOME_REMOVIDO]',
    regex: /\bNome\s*:\s*[A-ZÀ-ÖØ-Ý][A-Za-zÀ-ÖØ-öø-ÿ' -]{2,80}(?=[.,;\n]|$)/g
  }
];

/**
 * Sanitiza texto antes de uma chamada simulada de LLM.
 *
 * A função é deliberadamente conservadora. Ela não substitui uma solução
 * completa de DLP ou classificação jurídica de dados.
 *
 * @param {unknown} text
 * @returns {{
 *   sanitizedText: string,
 *   redactions: Array<{type: string, count: number}>,
 *   containsSensitiveData: boolean,
 *   safeForLlm: boolean
 * }}
 */
export function sanitizeForLlm(text) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }

  let sanitizedText = text;
  const redactions = [];

  for (const rule of REDACTION_RULES) {
    let count = 0;

    sanitizedText = sanitizedText.replace(rule.regex, () => {
      count += 1;
      return rule.marker;
    });

    if (count > 0) {
      redactions.push({
        type: rule.type,
        count
      });
    }
  }

  sanitizedText = sanitizedText
    .replace(/\s+/g, ' ')
    .trim();

  const containsSensitiveData = redactions.length > 0;

  return {
    sanitizedText,
    redactions,
    containsSensitiveData,
    safeForLlm: sanitizedText.length > 0
  };
}

export { REDACTION_RULES };
