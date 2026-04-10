CREATE TABLE IF NOT EXISTS error_events (
  id          SERIAL PRIMARY KEY,
  service     VARCHAR(128)  NOT NULL,
  message     TEXT          NOT NULL,
  stack       TEXT,
  occurred_at TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  created_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ai_analyses (
  id            SERIAL PRIMARY KEY,
  error_id      INTEGER       NOT NULL REFERENCES error_events(id) ON DELETE CASCADE,
  root_cause    TEXT,
  suggested_fix TEXT,
  severity      VARCHAR(16)   CHECK (severity IN ('low','medium','high')),
  analyzed_at   TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_error_service     ON error_events (service);
CREATE INDEX IF NOT EXISTS idx_error_created_at  ON error_events (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_analysis_severity ON ai_analyses (severity);
CREATE INDEX IF NOT EXISTS idx_analysis_error_id ON ai_analyses (error_id);