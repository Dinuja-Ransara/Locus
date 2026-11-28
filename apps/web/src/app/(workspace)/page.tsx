'use client';

import React, { useState } from 'react';
import { IssueNode, WorkspaceViewMode } from '@locus/shared-types';
import { FocusRadarRail } from '@/components/orbit/FocusRadarRail';
import { SpatialCanvas } from '@/components/orbit/SpatialCanvas';
import { ContextDock } from '@/components/orbit/ContextDock';

const INITIAL_NODES: IssueNode[] = [
  {
    id: '1',
    projectId: 'proj-1',
    issueKey: 'LOC-41',
    title: 'Implement OAuth2 + Scoped MCP Token Filter',
    specMarkdown: '## Objective\nEnforce workspace-scoped Bearer tokens for external Cursor & Claude Code MCP clients.',
    status: 'IN_PROGRESS',
    priority: 'CRITICAL',
    estimatePoints: 5,
    canvasX: 160,
    canvasY: 140,
    assigneeType: 'HUMAN',
    gitBranch: 'feat/loc-41-mcp-token-filter',
    artifacts: [
      { id: 'a1', issueId: '1', artifactType: 'PR', title: 'PR #88: Scoped MCP Auth Guard', statusBadge: 'Checks Passing', metadata: {} },
    ],
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    projectId: 'proj-1',
    issueKey: 'LOC-42',
    title: '60fps Spatial Dependency Canvas Edge Router',
    specMarkdown: '## Objective\nRender cubic bezier dependency edges with viewport culling up to 1,000 nodes.',
    status: 'TODO',
    priority: 'HIGH',
    estimatePoints: 8,
    canvasX: 520,
    canvasY: 220,
    assigneeType: 'AI_AGENT',
    gitBranch: 'feat/loc-42-spatial-edge-router',
    artifacts: [],
    updatedAt: new Date().toISOString(),
  },
];

export default function WorkspacePage() {
  const [nodes] = useState<IssueNode[]>(INITIAL_NODES);
  const [selectedNode, setSelectedNode] = useState<IssueNode>(INITIAL_NODES[0]);
  const [viewMode, setViewMode] = useState<WorkspaceViewMode>('SPATIAL_MAP');

  return (
    <div className="h-full w-full grid grid-cols-[280px_1fr_380px]">
      <FocusRadarRail nodes={nodes} selectedId={selectedNode.id} onSelect={setSelectedNode} />

      <section className="relative h-full bg-canvas overflow-hidden flex flex-col">
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10 flex gap-1 p-1 rounded-lg bg-surface/90 backdrop-blur border border-border">
          {(['SPATIAL_MAP', 'KANBAN_FLOW', 'FOCUS_SPEC'] as WorkspaceViewMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                viewMode === mode ? 'bg-volt text-volt-fg font-semibold' : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              {mode.replace('_', ' ')}
            </button>
          ))}
        </div>

        <SpatialCanvas nodes={nodes} selectedId={selectedNode.id} onSelect={setSelectedNode} />
      </section>

      <ContextDock issue={selectedNode} />
    </div>
  );
}
