import test from 'node:test';
import assert from 'node:assert/strict';

import { buildPipelineState } from '../src/build-pipeline-state.js';

test('resultado aprovado libera pipeline para comercial', () => {
  const state = buildPipelineState({
    external_id: 'lead_demo_pipeline_001',
    result_status: 'approved',
    run_id: 'run_demo_pipeline_001',
    reason: 'analysis_approved',
    now: '2026-07-17T12:00:00.000Z'
  });

  assert.equal(state.pipeline_key, 'pipeline:lead_demo_pipeline_001');
  assert.equal(state.current_stage, 'commercial');
  assert.equal(state.pipeline_status, 'active');
  assert.equal(state.commercial_status, 'ready');
  assert.equal(state.analysis_status, 'approved');
  assert.equal(state.analysis_run_id, 'run_demo_pipeline_001');
  assert.equal(state.updated_at, '2026-07-17T12:00:00.000Z');
});

test('resultado em revisão não avança para comercial', () => {
  const state = buildPipelineState({
    external_id: 'lead_demo_pipeline_002',
    result_status: 'review_required',
    run_id: 'run_demo_pipeline_002',
    reason: 'ambiguous_event',
    now: '2026-07-17T12:05:00.000Z'
  });

  assert.equal(state.current_stage, 'analysis');
  assert.equal(state.pipeline_status, 'review_required');
  assert.equal(state.commercial_status, 'review_required');
});

test('resultado bloqueado permanece na análise e bloqueia comercial', () => {
  const state = buildPipelineState({
    external_id: 'lead_demo_pipeline_003',
    result_status: 'blocked',
    run_id: 'run_demo_pipeline_003',
    reason: 'privacy_gate',
    now: '2026-07-17T12:10:00.000Z'
  });

  assert.equal(state.current_stage, 'analysis');
  assert.equal(state.pipeline_status, 'blocked');
  assert.equal(state.commercial_status, 'blocked');
  assert.equal(state.last_error, null);
});

test('erro técnico registra last_error', () => {
  const state = buildPipelineState({
    external_id: 'lead_demo_pipeline_004',
    result_status: 'error',
    run_id: 'run_demo_pipeline_004',
    reason: 'simulated_failure',
    now: '2026-07-17T12:15:00.000Z'
  });

  assert.equal(state.pipeline_status, 'error');
  assert.equal(state.last_error, 'simulated_failure');
});

test('identidades e status inválidos são rejeitados', () => {
  assert.throws(
    () => buildPipelineState({
      external_id: 'cliente_001',
      result_status: 'approved',
      run_id: 'run_demo_001'
    }),
    /invalid external_id/
  );

  assert.throws(
    () => buildPipelineState({
      external_id: 'lead_demo_001',
      result_status: 'invented',
      run_id: 'run_demo_001'
    }),
    /unsupported result_status/
  );
});
