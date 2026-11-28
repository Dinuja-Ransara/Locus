# Locus — Spatial Developer Hub

> **Everything Nearby. Zero Context-Switching. Native AI Agent Orchestration.**

Locus is an AI-native project management and execution workspace engineered for software teams. Instead of scattering tasks, technical specs, Git diffs, live staging previews, and CI logs across half a dozen browser tabs, Locus co-locates every artifact in a unified **3-Zone Context Orbit** and connects directly to IDE coding agents (Cursor, Claude Code, Windsurf) via the **Model Context Protocol (MCP)**.

---

## Monorepo Architecture

```text
locus/
├── apps/
│   ├── web/          # Next.js 15 + React 19 + TypeScript + Tailwind CSS (Spatial HUD)
│   ├── api/          # Spring Boot 3.4 (Java 21) REST, WebSocket & Webhook Engine
│   └── mcp-server/   # Model Context Protocol (MCP) JSON-RPC 2.0 Server
├── packages/
│   └── shared-types/ # Shared TypeScript domain contracts, events & DTOs
├── infra/
│   ├── db/           # PostgreSQL 16 + pgvector schema & Row-Level Security (RLS)
│   └── docker/       # Local infrastructure stack (Postgres + Redis)
└── docs/             # Architecture & developer onboarding guides
```

## Quick Start

1. **Configure Environment**
   ```bash
   cp .env.example .env
   ```
2. **Start PostgreSQL (`pgvector`) & Redis**
   ```bash
   npm run infra:up
   ```
3. **Install Dependencies & Build Shared Types**
   ```bash
   npm install
   npm --workspace=packages/shared-types run build
   ```
4. **Run Services**
   - **Frontend Spatial HUD:** `npm run dev:web` (`http://localhost:3000`)
   - **Core Spring Boot API:** `npm run dev:api` (`http://localhost:8080`)
   - **MCP Agent Server:** `npm run dev:mcp` (`http://localhost:3100`)
