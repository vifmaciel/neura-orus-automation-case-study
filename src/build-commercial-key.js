/**
 * Monta uma chave comercial determinística.
 *
 * @param {unknown} externalId
 * @param {string} [version='v1']
 * @returns {string}
 */
export function buildCommercialKey(externalId, version = 'v1') {
  const normalizedExternalId = String(externalId ?? '').trim();
  const normalizedVersion = String(version ?? '').trim();

  if (!/^lead_demo_[A-Za-z0-9_-]+$/.test(normalizedExternalId)) {
    throw new TypeError('invalid external_id');
  }

  if (!/^v[1-9][0-9]*$/.test(normalizedVersion)) {
    throw new TypeError('invalid commercial key version');
  }

  return `${normalizedExternalId}|commercial|${normalizedVersion}`;
}
