import React from 'react';
import { IssueNode } from '@locus/shared-types';

interface Props {
  nodes: IssueNode[];
  selectedId: string;
  onSelect: (node: IssueNode) => void;
}

export function FocusRadarRail({ nodes, selectedId, onSelect }: Props) {
  return (
    <aside className="h-full border-r border-border bg-surface p-3 flex flex-col gap-4 overflow-y-auto">
      <div>
        <h2 className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-2">
          In Your Orbit ({nodes.length})
        </h2>
        <div className="space-y-1.5">
          {nodes.map((node) => (
            <button
              key={node.id}
              onClick={() => onSelect(node)}
              className={`w-full text-left p-2.5 rounded-lg border transition-all ${
                node.id === selectedId
                  ? 'bg-elevated border-volt'
                  : 'bg-canvas/50 border-border hover:border-ink-muted'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                <span className="text-volt font-semibold">{node.issueKey}</span>
                <span className="text-ink-secondary">{node.status}</span>
              </div>
              <p className="text-xs font-medium text-ink-primary line-clamp-2">{node.title}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto p-3 rounded-lg bg-elevated border border-warning/40">
        <div className="text-[11px] font-mono text-warning font-semibold mb-1">SILENT SENTINEL RADAR</div>
        <p className="text-xs text-ink-secondary leading-relaxed">
          LOC-41 PR #88 review pending 18h. Merging unblocks LOC-42 on critical path.
        </p>
      </div>
    </aside>
  );
}
