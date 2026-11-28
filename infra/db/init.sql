-- ==========================================================
-- LOCUS — SPATIAL DEVELOPER HUB DATABASE SCHEMA (PostgreSQL 16)
-- ==========================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";

-- 1. Workspaces (Multi-Tenant Root)
CREATE TABLE workspaces (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(120) NOT NULL,
    slug VARCHAR(80) UNIQUE NOT NULL,
    plan_tier VARCHAR(32) NOT NULL DEFAULT 'PRO',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Projects (Repository-Linked Initiatives)
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    key_prefix VARCHAR(10) NOT NULL DEFAULT 'LOC',
    name VARCHAR(140) NOT NULL,
    repo_url TEXT,
    default_branch VARCHAR(80) NOT NULL DEFAULT 'main',
    stack_metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. IssueNodes (Spatial Tasks + Specs + Embeddings)
CREATE TABLE issue_nodes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    issue_key VARCHAR(24) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    spec_markdown TEXT NOT NULL DEFAULT '',
    status VARCHAR(32) NOT NULL DEFAULT 'TODO',
    priority VARCHAR(24) NOT NULL DEFAULT 'MEDIUM',
    estimate_points INT DEFAULT 2,
    canvas_x DOUBLE PRECISION NOT NULL DEFAULT 0,
    canvas_y DOUBLE PRECISION NOT NULL DEFAULT 0,
    assignee_id VARCHAR(120),
    assignee_type VARCHAR(24) NOT NULL DEFAULT 'HUMAN',
    git_branch VARCHAR(180),
    spec_embedding vector(1536),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_issue_nodes_project ON issue_nodes(project_id);
CREATE INDEX idx_issue_nodes_status ON issue_nodes(status);

-- 4. DependencyEdges (Directed Acyclic Graph Edges)
CREATE TABLE dependency_edges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    source_node_id UUID NOT NULL REFERENCES issue_nodes(id) ON DELETE CASCADE,
    target_node_id UUID NOT NULL REFERENCES issue_nodes(id) ON DELETE CASCADE,
    edge_type VARCHAR(24) NOT NULL DEFAULT 'BLOCKS',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_dependency_edge UNIQUE (source_node_id, target_node_id, edge_type)
);

-- 5. ContextArtifacts (Co-Located PRs, Staging Previews, CI Logs, Stack Traces)
CREATE TABLE context_artifacts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    issue_id UUID NOT NULL REFERENCES issue_nodes(id) ON DELETE CASCADE,
    artifact_type VARCHAR(32) NOT NULL,
    title VARCHAR(180) NOT NULL,
    external_url TEXT,
    status_badge VARCHAR(48),
    metadata_json JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. AgentSessions (MCP External IDE Agent Execution Telemetry)
CREATE TABLE agent_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    issue_id UUID NOT NULL REFERENCES issue_nodes(id) ON DELETE CASCADE,
    agent_client VARCHAR(48) NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
    telemetry_log JSONB NOT NULL DEFAULT '[]'::jsonb,
    started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    completed_at TIMESTAMPTZ
);

-- 7. RiskAlerts (Silent Sentinel Predictive Bottleneck Radar)
CREATE TABLE risk_alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    bottleneck_node_id UUID NOT NULL REFERENCES issue_nodes(id) ON DELETE CASCADE,
    impacted_count INT NOT NULL DEFAULT 1,
    severity VARCHAR(24) NOT NULL DEFAULT 'HIGH',
    summary TEXT NOT NULL,
    resolved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. WebhookDeliveryLog (Idempotent Event Deduplication)
CREATE TABLE webhook_deliveries (
    delivery_id VARCHAR(120) PRIMARY KEY,
    event_type VARCHAR(64) NOT NULL,
    processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
