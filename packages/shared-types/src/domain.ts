export type IssueStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';
export type IssuePriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type AssigneeType = 'HUMAN' | 'AI_AGENT';
export type EdgeType = 'BLOCKS' | 'RELATES_TO';
export type ArtifactType = 'PR' | 'COMMIT' | 'PREVIEW_URL' | 'CI_LOG' | 'STACK_TRACE';
export type WorkspaceViewMode = 'SPATIAL_MAP' | 'KANBAN_FLOW' | 'FOCUS_SPEC';
export type ThemeMode = 'dark' | 'light';

export interface IssueNode {
  id: string;
  projectId: string;
  issueKey: string; // e.g., LOC-42
  title: string;
  specMarkdown: string;
  status: IssueStatus;
  priority: IssuePriority;
  estimatePoints: number;
  canvasX: number;
  canvasY: number;
  assigneeId?: string;
  assigneeType: AssigneeType;
  gitBranch: string;
  artifacts: ContextArtifact[];
  updatedAt: string;
}

export interface DependencyEdge {
  id: string;
  projectId: string;
  sourceNodeId: string;
  targetNodeId: string;
  edgeType: EdgeType;
}

export interface ContextArtifact {
  id: string;
  issueId: string;
  artifactType: ArtifactType;
  title: string;
  externalUrl?: string;
  statusBadge?: string;
  metadata: Record<string, unknown>;
}

export interface RiskAlert {
  id: string;
  projectId: string;
  bottleneckNodeId: string;
  bottleneckIssueKey: string;
  impactedCount: number;
  severity: 'MEDIUM' | 'HIGH' | 'CRITICAL';
  summary: string;
  createdAt: string;
}

export interface ChaosToPlanResponse {
  epicTitle: string;
  nodes: Omit<IssueNode, 'id' | 'projectId' | 'updatedAt'>[];
  edges: { sourceKey: string; targetKey: string; edgeType: EdgeType }[];
}
