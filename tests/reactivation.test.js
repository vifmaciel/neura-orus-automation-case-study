import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import {
  classifyReactivationPriority
} from '../src/classify-reactivation-priority.js';

function loadFixture(name) {
  return JSON.parse(
    readFileSync(new URL(`../fixtures/${name}`, import.meta.url), 'utf8')
  );
}

test('bandas genéricas médias produzem prioridade média', () => {
  const fixture = loadFixture('reactivation-eligible.json');

  const result = classifyReactivationPriority({
    readiness_band: fixture.input.readiness_band,
    inactivity_band: fixture.input.inactivity_band,
    contact_authorized: fixture.context.contact_authorized,
    requires_review: fixture.input.requires_review
  });

  assert.equal(result.eligible, true);
  assert.equal(result.potential, 'medium');
  assert.equal(result.priority, 'medium');
  assert.equal(result.suggested_action, 'manual_contact_review');
});

test('contato não autorizado nunca entra na fila', () => {
  const result = classifyReactivationPriority({
    readiness_band: 'high',
    inactivity_band: 'long_stale',
    contact_authorized: false,
    requires_review: false
  });

  assert.equal(result.eligible, false);
  assert.equal(result.suggested_action, 'do_not_contact');
});

test('registro em revisão exige análise técnica', () => {
  const result = classifyReactivationPriority({
    readiness_band: 'high',
    inactivity_band: 'long_stale',
    contact_authorized: true,
    requires_review: true
  });

  assert.equal(result.eligible, false);
  assert.equal(result.suggested_action, 'technical_review');
});

test('combinação pública alta recebe prioridade alta', () => {
  const result = classifyReactivationPriority({
    readiness_band: 'high',
    inactivity_band: 'stale',
    contact_authorized: true,
    requires_review: false
  });

  assert.equal(result.eligible, true);
  assert.equal(result.potential, 'high');
  assert.equal(result.priority, 'high');
});

test('bandas ausentes não promovem automaticamente', () => {
  const result = classifyReactivationPriority({
    readiness_band: null,
    inactivity_band: null,
    contact_authorized: true,
    requires_review: false
  });

  assert.equal(result.eligible, false);
  assert.equal(result.potential, 'review');
  assert.equal(result.suggested_action, 'request_more_information');
});
