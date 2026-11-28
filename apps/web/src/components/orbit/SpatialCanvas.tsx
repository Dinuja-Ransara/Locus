import React from 'react';
import { IssueNode } from '@locus/shared-types';

interface Props {
  nodes: IssueNode[];
  selectedId: string;
  onSelect: (node: IssueNode) => void;
}

export function SpatialCanvas({ nodes, selectedId, onSelect }: Props) {
  return (
    <div
      className="w-full h-full relative"
      style={{
        backgroundImage: 'radial-gradient(var(--border-subtle) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {nodes.length >= 2 && (
          <path
            d={`M ${nodes[0].canvasX + 240} ${nodes[0].canvasY + 45} C ${nodes[0].canvasX + 340} ${nodes[0].canvasY + 45}, ${nodes[1].canvasX - 100} ${nodes[1].canvasY + 45}, ${nodes[1].canvasX} ${nodes[1].canvasY + 45}`}
            stroke="var(--accent-volt)"
            strokeWidth="2"
            strokeDasharray="5 5"
            fill="none"
          />
        )}
      </svg>

      {nodes.map((node) => (
        <div
          key={node.id}
          onClick={() => onSelect(node)}
          style={{ left: node.canvasX, top: node.canvasY }}
          className={`absolute w-60 p-3.5 rounded-xl bg-surface border cursor-pointer shadow-lg transition-all ${
            node.id === selectedId ? 'border-volt ring-1 ring-volt' : 'border-border hover:border-ink-muted'
          }`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
            <span className="px-1.5 py-0.5 rounded bg-elevated text-volt">{node.issueKey}</span>
            <span className="text-ink-muted">{node.assigneeType === 'AI_AGENT' ? 'MCP Agent' : 'Human'}</span>
          </div>
          <div className="text-xs font-semibold text-ink-primary mb-2">{node.title}</div>
          <div className="text-[11px] font-mono text-ink-secondary truncate">{node.gitBranch}</div>
        </div>
      ))}
    </div>
  );
}
