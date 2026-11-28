# Locus System Architecture & Engineering Standards

## 1. Core Architectural Pillars
- **3-Zone Context Orbit (`apps/web`):** Left Smart Focus Radar + Center Fluid Canvas (Spatial DAG / 3-Column Kanban / Focus Spec Doc) + Right Unified Context Dock.
- **Event-Driven Git Sync (`apps/api`):** Idempotent GitHub HMAC-SHA256 webhooks transition issue states automatically (`push` -> `IN_PROGRESS`, `pull_request` -> `PR_OPEN`, `merge` -> `DONE`).
- **Native MCP Server (`apps/mcp-server`):** JSON-RPC 2.0 server exposing `locus.get_assigned_task`, `locus.fetch_spec_context`, and `locus.update_task_status` to external AI coding agents.
- **Dual-Theme Design System:** Full CSS custom property tokens supporting **Obsidian HUD** (`#0B0C0E` + `#E2FF00` Electric Volt) and **Daylight Studio** (`#F8F9FA` + `#B8D400` Precision Volt).
