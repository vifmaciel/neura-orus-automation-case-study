/**
 * Verifica se um valor é um objeto simples.
 *
 * @param {unknown} value
 * @returns {boolean}
 */
function isPlainObject(value) {
  return Boolean(
    value &&
    typeof value === 'object' &&
    !Array.isArray(value)
  );
}

/**
 * Compara snapshots recursivamente.
 *
 * @param {unknown} before
 * @param {unknown} after
 * @param {string} [path='$']
 * @returns {Array<object>}
 */
function diffValues(before, after, path = '$') {
  if (Object.is(before, after)) {
    return [];
  }

  if (Array.isArray(before) && Array.isArray(after)) {
    const changes = [];
    const maxLength = Math.max(before.length, after.length);

    for (let index = 0; index < maxLength; index += 1) {
      const itemPath = `${path}[${index}]`;

      if (index >= before.length) {
        changes.push({
          type: 'added',
          path: itemPath,
          before: undefined,
          after: after[index]
        });
      } else if (index >= after.length) {
        changes.push({
          type: 'removed',
          path: itemPath,
          before: before[index],
          after: undefined
        });
      } else {
        changes.push(...diffValues(before[index], after[index], itemPath));
      }
    }

    return changes;
  }

  if (isPlainObject(before) && isPlainObject(after)) {
    const changes = [];
    const keys = new Set([
      ...Object.keys(before),
      ...Object.keys(after)
    ]);

    for (const key of [...keys].sort()) {
      const keyPath = `${path}.${key}`;

      if (!Object.hasOwn(before, key)) {
        changes.push({
          type: 'added',
          path: keyPath,
          before: undefined,
          after: after[key]
        });
      } else if (!Object.hasOwn(after, key)) {
        changes.push({
          type: 'removed',
          path: keyPath,
          before: before[key],
          after: undefined
        });
      } else {
        changes.push(...diffValues(before[key], after[key], keyPath));
      }
    }

    return changes;
  }

  return [{
    type: 'changed',
    path,
    before,
    after
  }];
}

/**
 * Retorna resumo determinístico de comparação.
 *
 * @param {unknown} before
 * @param {unknown} after
 * @returns {{
 *   equal: boolean,
 *   changes: Array<object>,
 *   summary: {added: number, removed: number, changed: number, total: number}
 * }}
 */
export function compareSnapshots(before, after) {
  const changes = diffValues(before, after);
  const summary = {
    added: changes.filter((item) => item.type === 'added').length,
    removed: changes.filter((item) => item.type === 'removed').length,
    changed: changes.filter((item) => item.type === 'changed').length,
    total: changes.length
  };

  return {
    equal: changes.length === 0,
    changes,
    summary
  };
}

export { diffValues, isPlainObject };
