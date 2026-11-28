import React, { useState } from 'react';
import { IssueNode } from '@locus/shared-types';

const DOCK_TABS = ['Spec', 'Git Diff', 'Preview', 'CI Logs', 'Thread'] as const;

export function ContextDock({ issue }: { issue: IssueNode }) {
  const [activeTab, setActiveTab] = useState<(typeof DOCK_TABS)[number]>('Spec');

  return (
    <aside className="h-full border-l border-border bg-surface flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-mono text-volt font-semibold">{issue.issueKey}</span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-elevated text-ink-secondary">
            {issue.priority}
          </span>
        </div>
        <h3 className="text-sm font-semibold text-ink-primary">{issue.title}</h3>
      </div>

      <div className="flex border-b border-border px-2 bg-canvas/40">
        {DOCK_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-2.5 py-2 text-xs font-medium border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-volt text-ink-primary'
                : 'border-transparent text-ink-muted hover:text-ink-secondary'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-4 flex-1 overflow-y-auto text-xs space-y-4">
        {activeTab === 'Spec' && (
          <pre className="whitespace-pre-wrap font-sans text-ink-secondary leading-relaxed">
            {issue.specMarkdown}
          </pre>
        )}
        {activeTab !== 'Spec' && (
          <div className="p-3 rounded-lg bg-elevated border border-border font-mono text-ink-secondary">
            Co-located {activeTab} stream ready for branch: {issue.gitBranch}
          </div>
        )}
      </div>
    </aside>
  );
}
