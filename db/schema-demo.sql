-- NEURA/ORUS — MODELO PÚBLICO REDUZIDO
-- Não contém campos, fórmulas ou regras comerciais do sistema privado.

CREATE TABLE raw_events (
    id INTEGER PRIMARY KEY,
    event_key TEXT NOT NULL UNIQUE,
    external_id TEXT NOT NULL,
    source_type TEXT NOT NULL,
    raw_text_sanitized TEXT,
    processing_status TEXT NOT NULL DEFAULT 'pending',
    requires_review INTEGER NOT NULL DEFAULT 0,
    processed_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE semantic_analyses (
    id INTEGER PRIMARY KEY,
    analysis_key TEXT NOT NULL UNIQUE,
    event_key TEXT NOT NULL,
    external_id TEXT NOT NULL,
    route TEXT NOT NULL,
    analysis_status TEXT NOT NULL,
    generic_output_json TEXT,
    llm_used INTEGER NOT NULL DEFAULT 0,
    requires_human_review INTEGER NOT NULL DEFAULT 0,
    review_reason TEXT,
    run_id TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_key) REFERENCES raw_events(event_key)
);

CREATE TABLE operational_states (
    id INTEGER PRIMARY KEY,
    operational_key TEXT NOT NULL UNIQUE,
    external_id TEXT NOT NULL,
    current_state TEXT NOT NULL,
    priority_band TEXT,
    action_code TEXT,
    requires_review INTEGER NOT NULL DEFAULT 0,
    source_event_key TEXT NOT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pipeline_states (
    id INTEGER PRIMARY KEY,
    pipeline_key TEXT NOT NULL UNIQUE,
    external_id TEXT NOT NULL UNIQUE,
    current_stage TEXT NOT NULL,
    pipeline_status TEXT NOT NULL,
    downstream_status TEXT,
    status_reason TEXT,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE commercial_records (
    id INTEGER PRIMARY KEY,
    commercial_key TEXT NOT NULL UNIQUE,
    external_id TEXT NOT NULL,
    commercial_status TEXT NOT NULL,
    decision_band TEXT NOT NULL,
    action_code TEXT NOT NULL,
    context_summary TEXT,
    requires_review INTEGER NOT NULL DEFAULT 0,
    source_event_key TEXT NOT NULL,
    run_id TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE manual_action_queue (
    id INTEGER PRIMARY KEY,
    queue_key TEXT NOT NULL UNIQUE,
    external_id TEXT NOT NULL,
    commercial_key TEXT,
    potential_band TEXT NOT NULL,
    priority_band TEXT NOT NULL,
    suggested_action TEXT NOT NULL,
    contact_mode TEXT NOT NULL DEFAULT 'manual',
    queue_status TEXT NOT NULL DEFAULT 'not_started',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE execution_logs (
    id INTEGER PRIMARY KEY,
    run_id TEXT NOT NULL,
    workflow_name TEXT NOT NULL,
    external_id TEXT,
    event_key TEXT,
    route TEXT,
    final_status TEXT NOT NULL,
    failure_category TEXT,
    failure_reason TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE execution_locks (
    id INTEGER PRIMARY KEY,
    lock_key TEXT NOT NULL UNIQUE,
    workflow_name TEXT NOT NULL,
    run_id TEXT NOT NULL,
    lock_status TEXT NOT NULL,
    acquired_at TIMESTAMP NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    released_at TIMESTAMP,
    release_reason TEXT
);

CREATE TABLE test_scenarios (
    id INTEGER PRIMARY KEY,
    scenario_id TEXT NOT NULL UNIQUE,
    target_workflow TEXT NOT NULL,
    expected_status TEXT NOT NULL,
    fixture_reference TEXT NOT NULL
);

CREATE TABLE test_snapshots (
    id INTEGER PRIMARY KEY,
    snapshot_key TEXT NOT NULL UNIQUE,
    scenario_id TEXT NOT NULL,
    run_id TEXT NOT NULL,
    snapshot_type TEXT NOT NULL,
    snapshot_json TEXT NOT NULL
);

CREATE TABLE test_results (
    id INTEGER PRIMARY KEY,
    result_key TEXT NOT NULL UNIQUE,
    scenario_id TEXT NOT NULL,
    run_id TEXT NOT NULL,
    test_status TEXT NOT NULL,
    failure_category TEXT,
    failure_reason TEXT
);
